import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminPageState } from '../components/AdminPageState.jsx'
import { AdminTable } from '../components/AdminTable.jsx'
import { useAdminLoad } from '../hooks/useAdminLoad.js'
import { loadOrganizers } from '../services/super-admin.service.js'

function OrganizersPage() {
  const { data, error, loading } = useAdminLoad(loadOrganizers)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [subscription, setSubscription] = useState('all')
  const [page, setPage] = useState(0)
  const filtered = useMemo(() => (data ?? []).filter((item) => `${item.name} ${item.slug} ${item.email ?? ''}`.toLowerCase().includes(query.toLowerCase()) && (status === 'all' || item.status === status) && (subscription === 'all' || item.subscription_status === subscription)), [data, query, status, subscription])
  const rows = filtered.slice(page * 20, (page + 1) * 20)
  return <><div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-2xl font-bold">Organizer</h1><p className="mt-1 text-sm text-muted">Daftar tenant dan status akun mereka.</p></div><Link className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white" to="/super-admin/organizers/new">Tambah Organizer</Link></div>
    <div className="my-5 flex flex-wrap gap-3"><input aria-label="Cari Organizer" className="min-h-10 rounded-md border border-border bg-surface px-3" onChange={(event) => { setQuery(event.target.value); setPage(0) }} placeholder="Cari nama, slug, email" value={query} /><select aria-label="Filter status akun" className="min-h-10 rounded-md border border-border bg-surface px-3" onChange={(event) => { setStatus(event.target.value); setPage(0) }} value={status}><option value="all">Semua status akun</option><option value="active">Aktif</option><option value="suspended">Ditangguhkan</option></select><select aria-label="Filter subscription" className="min-h-10 rounded-md border border-border bg-surface px-3" onChange={(event) => { setSubscription(event.target.value); setPage(0) }} value={subscription}><option value="all">Semua subscription</option>{['active','pending','expired','suspended','cancelled','none'].map((item)=><option key={item} value={item}>{item}</option>)}</select></div>
    <AdminPageState empty={!rows.length} error={error} loading={loading}><AdminTable columns={[{ label: 'Organizer', render: (item) => <Link className="font-medium text-green-300 hover:underline" to={`/super-admin/organizers/${item.id}`}>{item.name}</Link> }, { label: 'Email', key: 'email' }, { label: 'Status akun', key: 'status' }, {label:'Subscription',key:'subscription_status'},{label:'Berakhir',render:(item)=>item.expires_at ? new Date(item.expires_at).toLocaleDateString('id-ID') : '—'},{label:'Turnamen',key:'tournament_count'}, { label: 'Slug', key: 'slug' }]} rows={rows} /></AdminPageState>
    <div className="mt-4 flex items-center justify-between text-sm text-muted"><span>{filtered.length} Organizer · halaman {page + 1}</span><div className="flex gap-2"><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={page===0} onClick={()=>setPage((current)=>current-1)} type="button">Sebelumnya</button><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={(page+1)*20>=filtered.length} onClick={()=>setPage((current)=>current+1)} type="button">Berikutnya</button></div></div>
  </>
}

export { OrganizersPage }
