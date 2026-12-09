function getRoleHome(profile, memberships = []) {
  if (profile?.system_role === 'super_admin') return '/super-admin'
  if (memberships.some(({ role, is_active, accessStatus, organizer }) => role === 'organizer' && is_active && (accessStatus ? accessStatus !== 'unauthorized' : organizer?.status === 'active'))) return '/organizer'
  return null
}

function getOrganizerAccessState(membership, now = Date.now()) {
  if (membership?.accessStatus) return membership.accessStatus
  if (!membership?.is_active || !membership.organizer) return 'unauthorized'
  if (membership.organizer.status !== 'active') return 'suspended'
  const current = membership.subscriptions?.some((subscription) => (
    subscription.status === 'active'
    && new Date(subscription.start_at).getTime() <= now
    && new Date(subscription.expires_at).getTime() > now
  ))
  return current ? 'active' : 'expired'
}

function getInternalRedirect(path) {
  return path?.startsWith('/') && !path.startsWith('//') && !path.startsWith('/login') ? path : null
}

export { getInternalRedirect, getOrganizerAccessState, getRoleHome }
