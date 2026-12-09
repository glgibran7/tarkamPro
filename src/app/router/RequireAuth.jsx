import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../features/auth/hooks/useAuth.js'
import { AccessMessage } from './AccessMessage.jsx'

function RequireAuth() {
  const { isAuthenticated, isLoading, error } = useAuth()
  const location = useLocation()
  if (isLoading) return <main aria-busy="true" className="grid min-h-screen place-items-center bg-background text-foreground"><p role="status">Memeriksa sesi…</p></main>
  if (error) return <AccessMessage title="Profil tidak dapat dimuat" to="/login" action="Kembali ke login">Periksa koneksi, lalu masuk kembali. Jika masalah berlanjut, hubungi administrator.</AccessMessage>
  if (!isAuthenticated) return <Navigate replace state={{ from: location.pathname }} to="/login" />
  return <Outlet />
}

export { RequireAuth }
