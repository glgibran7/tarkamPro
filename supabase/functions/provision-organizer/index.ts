import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

function parseDate(value: unknown, inclusiveEnd = false) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const date = new Date(`${value}T00:00:00.000Z`)
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null
  if (inclusiveEnd) date.setUTCDate(date.getUTCDate() + 1)
  return date.toISOString()
}

function cleanText(value: unknown, maximum: number) {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maximum)
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (request.method !== 'POST') return json(405, { error: 'Method not allowed.' })

  const authorization = request.headers.get('Authorization')
  if (!authorization?.startsWith('Bearer ')) return json(401, { error: 'Authentication required.' })

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY')
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  const appSiteUrl = Deno.env.get('APP_SITE_URL')
  if (!supabaseUrl || !anonKey || !serviceRoleKey || !appSiteUrl) return json(500, { error: 'Organizer provisioning is not configured.' })
  let inviteRedirect: string
  try {
    const site = new URL(appSiteUrl)
    if (!['http:', 'https:'].includes(site.protocol) || site.username || site.password || site.search || site.hash) throw new Error('Invalid site URL')
    inviteRedirect = `${site.origin}/reset-password`
  } catch {
    return json(500, { error: 'Organizer invitation redirect is not configured.' })
  }

  const callerClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  })
  const { data: callerData, error: callerError } = await callerClient.auth.getUser()
  if (callerError || !callerData.user) return json(401, { error: 'Authentication required.' })
  const { data: callerProfile, error: roleError } = await callerClient
    .from('profiles').select('system_role').eq('id', callerData.user.id).maybeSingle()
  if (roleError) return json(403, { error: 'Unable to verify administrative access.' })
  if (callerProfile?.system_role !== 'super_admin') return json(403, { error: 'Super Admin access required.' })

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return json(400, { error: 'Invalid request body.' })
  }
  const name = cleanText(body.name, 120)
  const slug = cleanText(body.slug, 80).toLowerCase()
  const contactName = cleanText(body.contactName, 120)
  const email = cleanText(body.email, 254).toLowerCase()
  const phone = cleanText(body.phone, 40)
  const address = cleanText(body.address, 240)
  const startAt = parseDate(body.subscriptionStartAt)
  const expiresAt = parseDate(body.subscriptionExpiresAt, true)
  const amount = body.amount === null || body.amount === '' ? null : Number(body.amount)

  if (!name || !contactName || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !startAt || !expiresAt || new Date(expiresAt) <= new Date(startAt)
    || (amount !== null && (!Number.isFinite(amount) || amount < 0))) {
    return json(400, { error: 'Organizer details or subscription period are invalid.' })
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } })
  const { data: inviteData, error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, {
    data: { full_name: contactName },
    redirectTo: inviteRedirect,
  })
  if (inviteError || !inviteData.user) return json(400, { error: 'Unable to create an invitation for this email.' })

  let organizerId: string | null = null
  try {
    const { data: organizer, error: organizerError } = await admin.from('organizers').insert({
      name, slug, contact_name: contactName, email, phone: phone || null,
      address: address || null, status: 'active', created_by: callerData.user.id,
    }).select('id').single()
    if (organizerError) throw organizerError
    organizerId = organizer.id

    const { error: memberError } = await admin.from('organizer_members').insert({
      organizer_id: organizerId, user_id: inviteData.user.id, role: 'organizer', is_active: true,
    })
    if (memberError) throw memberError

    const { error: subscriptionError } = await admin.from('organizer_subscriptions').insert({
      organizer_id: organizerId, start_at: startAt, expires_at: expiresAt,
      status: 'active', amount, created_by: callerData.user.id,
    })
    if (subscriptionError) throw subscriptionError

    const { error: auditError } = await admin.from('audit_logs').insert({
      organizer_id: organizerId,
      actor_id: callerData.user.id,
      entity_type: 'organizer',
      entity_id: organizerId,
      action: 'organizer.invited',
      new_data: { organizer_name: name, organizer_slug: slug, invited_user_id: inviteData.user.id },
    })
    if (auditError) throw auditError
  } catch (error) {
    if (organizerId) {
      await admin.from('audit_logs').delete().eq('organizer_id', organizerId)
      await admin.from('organizer_subscriptions').delete().eq('organizer_id', organizerId)
      await admin.from('organizer_members').delete().eq('organizer_id', organizerId)
      await admin.from('organizers').delete().eq('id', organizerId)
    }
    await admin.auth.admin.deleteUser(inviteData.user.id)
    console.error('Provision organizer failed', error)
    return json(400, { error: 'Organizer setup failed and the created records were rolled back.' })
  }

  return json(201, { success: true, organizerId })
})
