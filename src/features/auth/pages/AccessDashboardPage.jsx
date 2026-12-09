import { Link, useOutletContext } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

function AccessDashboardPage({ role }) {
  const { profile, signOut } = useAuth()
  const outletContext = useOutletContext()
  const context = role === 'organizer' ? outletContext : null
  const label = role === 'super_admin' ? 'Super Admin' : 'Organizer'
  async function handleSignOut() {
    try { await signOut() } catch { /* The auth listener clears local identity when Supabase confirms logout. */ }
  }
  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground sm:px-8">
      <header className="mx-auto flex max-w-4xl items-center justify-between border-b border-border pb-5">
        <div><p className="text-sm text-green-300">TarkamPro · {label}</p><h1 className="mt-1 text-2xl font-bold">Dashboard akses</h1></div>
        <button className="min-h-10 rounded-md border border-border px-4 text-sm" onClick={handleSignOut} type="button">Keluar</button>
      </header>
      <section className="mx-auto mt-8 max-w-4xl rounded-xl border border-border bg-surface p-6">
        <p className="text-sm text-muted">Masuk sebagai</p>
        <p className="mt-1 font-medium">{profile?.full_name || 'Pengguna TarkamPro'}</p>
        {context?.organizer && <p className="mt-4 text-sm text-muted">Organizer aktif: <span className="text-foreground">{context.organizer.name}</span></p>}
        {role === 'super_admin' && <Link className="mt-6 inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-white" to="/super-admin/organizers/new">Undang organizer</Link>}
      </section>
    </main>
  )
}

export { AccessDashboardPage }
