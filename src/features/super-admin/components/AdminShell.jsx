import { Link, NavLink, Outlet } from 'react-router-dom'
import { Activity, Building2, CalendarDays, LayoutDashboard, LogOut, ReceiptText } from 'lucide-react'
import { useAuth } from '../../auth/hooks/useAuth.js'

const links = [
  ['/super-admin', 'Ringkasan', LayoutDashboard, true],
  ['/super-admin/organizers', 'Organizer', Building2],
  ['/super-admin/subscriptions', 'Subscription', ReceiptText],
  ['/super-admin/tournaments', 'Turnamen', CalendarDays],
  ['/super-admin/activity', 'Aktivitas', Activity],
]

function AdminShell() {
  const { signOut } = useAuth()
  return <div className="min-h-screen bg-background text-foreground md:flex">
    <aside className="border-b border-border bg-surface p-4 md:min-h-screen md:w-60 md:border-b-0 md:border-r md:p-5">
      <Link className="text-lg font-bold" to="/super-admin">TarkamPro <span className="text-green-300">Admin</span></Link>
      <nav aria-label="Navigasi admin" className="mt-5 flex gap-2 overflow-x-auto md:flex-col">
        {links.map(([to, label, Icon, end]) => <NavLink end={end} key={to} to={to} className={({ isActive }) => `flex min-h-10 shrink-0 items-center gap-2 rounded-md px-3 text-sm ${isActive ? 'bg-primary text-white' : 'text-muted hover:bg-background hover:text-foreground'}`}><Icon size={17} />{label}</NavLink>)}
      </nav>
      <button className="mt-5 flex min-h-10 items-center gap-2 px-3 text-sm text-muted hover:text-foreground" onClick={() => signOut()} type="button"><LogOut size={17} />Keluar</button>
    </aside>
    <main className="min-w-0 flex-1 p-5 sm:p-8"><Outlet /></main>
  </div>
}

export { AdminShell }
