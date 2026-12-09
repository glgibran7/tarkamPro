import { getSupabaseClient } from '../../../lib/supabase/client.js'

async function loadIdentity(user) {
  const supabase = getSupabaseClient()
  const [{ data: profile, error: profileError }, { data: memberships, error: membershipError }] = await Promise.all([
    supabase.from('profiles').select('id, full_name, avatar_url, system_role').eq('id', user.id).maybeSingle(),
    supabase.from('organizer_members').select('organizer_id, role, is_active').eq('user_id', user.id),
  ])
  if (profileError) throw profileError
  if (membershipError) throw membershipError
  if (!profile) throw new Error('Profil akun tidak tersedia. Hubungi administrator TarkamPro.')

  const activeMemberships = (memberships ?? []).filter((membership) => membership.is_active)
  const organizerIds = activeMemberships.map(({ organizer_id }) => organizer_id)
  if (!organizerIds.length) return { profile, memberships: [] }

  const { data: organizers, error: organizerError } = await supabase
    .from('organizers').select('id, name, status').in('id', organizerIds)
  if (organizerError) throw organizerError

  const organizerById = new Map((organizers ?? []).map((organizer) => [organizer.id, organizer]))
  const withAccess = await Promise.all(activeMemberships.map(async (membership) => {
    const { data: canManage, error: accessError } = await supabase.rpc('can_manage_organizer', {
      target_organizer_id: membership.organizer_id,
    })
    if (accessError) throw accessError
    const organizer = organizerById.get(membership.organizer_id) ?? null
    return {
      ...membership,
      organizer,
      accessStatus: !organizer ? 'blocked' : canManage ? 'active' : 'blocked',
    }
  }))

  return {
    profile,
    memberships: withAccess,
  }
}

async function signIn(email, password) {
  const { data, error } = await getSupabaseClient().auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

async function signOut() {
  const { error } = await getSupabaseClient().auth.signOut()
  if (error) throw error
}

async function sendPasswordReset(email) {
  const { error } = await getSupabaseClient().auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  if (error) throw error
}

async function updatePassword(password) {
  const { error } = await getSupabaseClient().auth.updateUser({ password })
  if (error) throw error
}

export { loadIdentity, sendPasswordReset, signIn, signOut, updatePassword }
