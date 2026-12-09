import test from 'node:test'
import assert from 'node:assert/strict'
import { getInternalRedirect, getOrganizerAccessState, getRoleHome } from './authorization.js'

test('role home is derived from the protected profile and active membership', () => {
  assert.equal(getRoleHome({ system_role: 'super_admin' }), '/super-admin')
  assert.equal(getRoleHome({ system_role: 'user' }, [{ role: 'organizer', is_active: true, organizer: { status: 'active' } }]), '/organizer')
  assert.equal(getRoleHome({ system_role: 'super_admin' }), '/super-admin')
  assert.equal(getRoleHome({ system_role: 'user' }, [{ role: 'organizer', is_active: false, organizer: { status: 'active' } }]), null)
  assert.equal(getRoleHome({ system_role: 'user' }, []), null)
})

test('organizer access checks membership, organizer status, and current subscription', () => {
  const now = Date.parse('2026-12-08T00:00:00Z')
  const base = { is_active: true, organizer: { status: 'active' }, subscriptions: [{ status: 'active', start_at: '2026-12-01T00:00:00Z', expires_at: '2027-01-01T00:00:00Z' }] }
  assert.equal(getOrganizerAccessState(base, now), 'active')
  assert.equal(getOrganizerAccessState({ ...base, organizer: { status: 'suspended' } }, now), 'suspended')
  assert.equal(getOrganizerAccessState({ ...base, subscriptions: [] }, now), 'expired')
  assert.equal(getOrganizerAccessState({ ...base, is_active: false }, now), 'unauthorized')
  assert.equal(getOrganizerAccessState({ accessStatus: 'blocked' }, now), 'blocked')
})

test('post-login redirect rejects external and login redirects', () => {
  assert.equal(getInternalRedirect('/super-admin/organizers/new'), '/super-admin/organizers/new')
  assert.equal(getInternalRedirect('//attacker.example'), null)
  assert.equal(getInternalRedirect('/login?next=/super-admin'), null)
})
