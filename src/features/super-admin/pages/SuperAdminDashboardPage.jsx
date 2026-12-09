import { Link } from 'react-router-dom'
import { AdminPageState } from '../components/AdminPageState.jsx'
import { AdminTable } from '../components/AdminTable.jsx'
import { useAdminLoad } from '../hooks/useAdminLoad.js'
import { loadOverview } from '../services/super-admin.service.js'

const date = (value) => value ? new Date(value).toLocaleDateString('id-ID') : '—'

function SuperAdminDashboardPage() {
  const { data, error, loading } = useAdminLoad(loadOverview)
  const summary = data?.summary ?? {}
  const activities = data?.activity ?? []
  const expiring = summary.expiring_soon ?? []
  const metrics = [
    ['Total Organizer', summary.total_organizers ?? 0], ['Organizer aktif', summary.active_organizers ?? 0],
    ['Ditangguhkan', summary.suspended_organizers ?? 0], ['Subscription aktif', summary.active_subscriptions ?? 0],
    ['Akan berakhir (30 hari)', expiring.length], ['Subscription pending', summary.pending_subscriptions ?? 0],
    ['Subscription kedaluwarsa', summary.expired_subscriptions ?? 0], ['Total turnamen', summary.total_tournaments ?? 0],
    ['Turnamen berjalan', summary.active_tournaments ?? 0],
  ]
  return <><h1 className="text-2xl font-bold">Ringkasan platform</h1><p className="mt-1 text-sm text-muted">Ikhtisar Organizer, masa sewa, turnamen, dan aktivitas administratif.</p>
    <AdminPageState error={error} loading={loading}>
      <section aria-label="Statistik platform" className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(([label, value]) => <article className="rounded-lg border border-border bg-surface p-4" key={label}><p className="text-sm text-muted">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></article>)}</section>
      <section className="mt-8"><div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-semibold">Segera berakhir</h2><Link className="text-sm text-green-300" to="/super-admin/subscriptions">Kelola subscription →</Link></div><AdminTable columns={[{ label: 'Organizer', key: 'organizer_name' }, { label: 'Status', key: 'status' }, { label: 'Berakhir', render: (item) => date(item.expires_at) }]} rows={expiring} /></section>
      <section className="mt-8"><div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-semibold">Aktivitas terbaru</h2><Link className="text-sm text-green-300" to="/super-admin/activity">Semua aktivitas →</Link></div><AdminTable columns={[{ label: 'Aksi', key: 'action' }, { label: 'Entitas', key: 'entity_type' }, { label: 'Waktu', render: (item) => date(item.created_at) }]} rows={activities} /></section>
    </AdminPageState>
  </>
}

export { SuperAdminDashboardPage }
