import { Outlet } from 'react-router-dom'
import { useAuth } from '../../features/auth/hooks/useAuth.js'
import { getOrganizerAccessState } from '../../features/auth/utils/authorization.js'
import { AccessMessage } from './AccessMessage.jsx'

function RequireRole({ allowedRoles }) {
  const { profile, memberships } = useAuth()
  const role = profile?.system_role === 'super_admin'
    ? 'super_admin'
    : memberships.some((item) => item.role === 'organizer' && item.is_active) ? 'organizer' : 'user'
  if (!allowedRoles.includes(role)) return <AccessMessage title="Akses tidak diizinkan">Akun ini tidak memiliki hak untuk membuka halaman tersebut.</AccessMessage>
  if (role === 'organizer') {
    const active = memberships.find((item) => item.role === 'organizer' && getOrganizerAccessState(item) === 'active')
    if (active) return <Outlet context={{ organizer: active.organizer, membership: active }} />
    return <AccessMessage title="Akses organizer dibatasi" to="/login">Status organizer atau subscription tidak mengizinkan operasi saat ini. Akun tetap dapat login; hubungi Super Admin untuk bantuan.</AccessMessage>
  }
  return <Outlet />
}

export { RequireRole }
