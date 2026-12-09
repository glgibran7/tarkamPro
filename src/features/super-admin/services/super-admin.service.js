import { getSupabaseClient } from '../../../lib/supabase/client.js'

const supabase = () => getSupabaseClient()

async function loadOverview() {
  const client = supabase()
  const [summary, organizers, activity] = await Promise.all([
    client.rpc('admin_dashboard_summary'),
    client.from('organizers').select('id,name,status,created_at').order('created_at', { ascending: false }),
    client.from('audit_logs').select('id,organizer_id,entity_type,entity_id,action,reason,created_at').order('created_at', { ascending: false }).limit(8),
  ])
  for (const result of [summary, organizers, activity]) if (result.error) throw result.error
  return { summary: summary.data, organizers: organizers.data ?? [], activity: activity.data ?? [] }
}

async function loadOrganizers() {
  const { data, error } = await supabase().rpc('admin_organizer_list')
  if (error) throw error
  return data ?? []
}

async function loadOrganizerDetail(id) {
  const client = supabase()
  const [organizer, subscriptions, tournaments, activity, memberships] = await Promise.all([
    client.from('organizers').select('id,name,slug,contact_name,email,phone,address,status,created_at').eq('id', id).maybeSingle(),
    client.from('organizer_subscriptions').select('id,start_at,expires_at,status,amount,created_at').eq('organizer_id', id).order('created_at', { ascending: false }),
    client.from('tournaments').select('id,name,status,public_status,start_date,end_date').eq('organizer_id', id).order('created_at', { ascending: false }),
    client.from('audit_logs').select('id,entity_type,entity_id,action,reason,created_at').eq('organizer_id', id).order('created_at', { ascending: false }).limit(20),
    client.from('organizer_members').select('id,user_id,is_active,role,created_at,profiles(full_name)').eq('organizer_id', id).order('created_at'),
  ])
  for (const result of [organizer, subscriptions, tournaments, activity, memberships]) if (result.error) throw result.error
  return { organizer: organizer.data, subscriptions: subscriptions.data ?? [], tournaments: tournaments.data ?? [], activity: activity.data ?? [], memberships: memberships.data ?? [] }
}

async function loadSubscriptions() {
  const { data, error } = await supabase().from('organizer_subscriptions')
    .select('id,organizer_id,start_at,expires_at,status,amount,created_at').order('expires_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

async function loadTournaments() {
  const { data, error } = await supabase().from('tournaments')
    .select('id,name,organizer_id,status,public_status,competition_format,start_date,end_date').order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

async function loadActivity() {
  const { data, error } = await supabase().from('audit_logs')
    .select('id,organizer_id,tournament_id,entity_type,entity_id,action,old_data,new_data,reason,created_at')
    .order('created_at', { ascending: false }).limit(100)
  if (error) throw error
  return data ?? []
}

async function runAdminAction(name, args) {
  const { data, error } = await supabase().rpc(name, args)
  if (error) throw error
  return data
}

const updateOrganizer = (form) => runAdminAction('admin_update_organizer', {
  target_id: form.id, organizer_name: form.name, contact_name: form.contactName,
  phone_number: form.phone, postal_address: form.address, reason_text: form.reason,
})
const setOrganizerStatus = (id, status, reason) => runAdminAction('admin_set_organizer_status', { target_id: id, next_status: status, reason_text: reason })
const setMembershipStatus = (id, active, reason) => runAdminAction('admin_set_membership_status', { target_membership_id: id, active_value: active, reason_text: reason })
function createSubscription(form) {
  const start = Date.parse(`${form.startAt}T00:00:00+08:00`)
  const expires = Date.parse(`${form.expiresAt}T00:00:00+08:00`) + 86400000
  return runAdminAction('admin_create_subscription', {
    target_id: form.organizerId, start_time: new Date(start).toISOString(), expiry_time: new Date(expires).toISOString(),
    amount_value: form.amount === '' ? null : Number(form.amount), note_text: form.notes, reason_text: form.reason,
  })
}
const setSubscriptionStatus = (id, status, reason) => runAdminAction('admin_set_subscription_status', { target_subscription_id: id, next_status: status, reason_text: reason })

export { createSubscription, loadActivity, loadOrganizerDetail, loadOrganizers, loadOverview, loadSubscriptions, loadTournaments, setMembershipStatus, setOrganizerStatus, setSubscriptionStatus, updateOrganizer }
