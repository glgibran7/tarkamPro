import { useAdminLoad } from '../hooks/useAdminLoad.js'
import { loadActivity, loadOrganizers } from '../services/super-admin.service.js'
import { AdminPageState } from '../components/AdminPageState.jsx'
import { AdminTable } from '../components/AdminTable.jsx'

function ActivityPage() {
  const { data, error, loading } = useAdminLoad(loadActivity)
  const orgs = useAdminLoad(loadOrganizers)
  const nameById = new Map((orgs.data ?? []).map((item) => [item.id, item.name]))
  return <><h1 className="text-2xl font-bold">Aktivitas platform</h1><p className="mt-1 text-sm text-muted">Riwayat administratif yang bersumber dari audit log.</p><div className="mt-5"><AdminPageState error={error || orgs.error} loading={loading || orgs.loading} empty={!data?.length}><AdminTable columns={[{label:'Aksi',key:'action'},{label:'Entitas',key:'entity_type'},{label:'Organizer',render:(item)=>nameById.get(item.organizer_id) ?? '—'},{label:'Alasan',key:'reason'},{label:'Waktu',render:(item)=>new Date(item.created_at).toLocaleString('id-ID')}]} rows={data ?? []} /></AdminPageState></div></>
}

export { ActivityPage }
