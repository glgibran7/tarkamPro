import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { getInternalRedirect, getRoleHome } from '../utils/authorization.js'
import { AuthLayout } from '../components/AuthLayout.jsx'

function LoginPage() {
  const { isAuthenticated, isLoading, signIn, profile, memberships } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  if (isLoading) return <main aria-busy="true" className="grid min-h-screen place-items-center bg-background text-foreground"><p role="status">Memeriksa sesi…</p></main>
  if (isAuthenticated) return <Navigate replace to={getRoleHome(profile, memberships) ?? '/'} />

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
      setError('Masukkan email dan password yang valid.')
      return
    }
    setBusy(true)
    try {
      await signIn(email, password)
      navigate(getInternalRedirect(location.state?.from) ?? '/', { replace: true })
    } catch {
      setError('Login gagal. Periksa email, password, dan koneksi Anda.')
    } finally {
      setBusy(false)
    }
  }

  return <AuthLayout title="Masuk ke TarkamPro" description="Gunakan akun yang diundang oleh Super Admin.">
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <label className="block text-sm font-medium" htmlFor="email">Email<input autoComplete="email" className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3 text-foreground" id="email" name="email" required type="email" /></label>
      <label className="block text-sm font-medium" htmlFor="password">Password<input autoComplete="current-password" className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3 text-foreground" id="password" name="password" required type="password" /></label>
      {error && <p className="text-sm text-red-300" role="alert">{error}</p>}
      <button className="min-h-11 w-full rounded-md bg-primary px-4 text-sm font-semibold text-white disabled:opacity-60" disabled={busy} type="submit">{busy ? 'Memproses…' : 'Masuk'}</button>
    </form>
    <Link className="mt-5 inline-flex text-sm text-green-300 hover:underline" to="/forgot-password">Lupa password?</Link>
  </AuthLayout>
}

export { LoginPage }
