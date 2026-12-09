import { useAdminLoad } from '../hooks/useAdminLoad.js'
import { loadOrganizers, loadTournaments } from '../services/super-admin.service.js'
import { AdminPageState } from '../components/AdminPageState.jsx'
import { AdminTable } from '../components/AdminTable.jsx'

function TournamentsPage() {
  const { data, error, loading } = useAdminLoad(loadTournaments)
  const orgs = useAdminLoad(loadOrganizers)
  const nameById = new Map((orgs.data ?? []).map((item) => [item.id, item.name]))
  return <><h1 className="text-2xl font-bold">Pemantauan turnamen</h1><p className="mt-1 text-sm text-muted">Daftar turnamen lintas tenant dalam mode pengawasan.</p><div className="mt-5"><AdminPageState error={error || orgs.error} loading={loading || orgs.loading} empty={!data?.length}><AdminTable columns={[{label:'Turnamen',key:'name'},{label:'Organizer',render:(item)=>nameById.get(item.organizer_id) ?? '—'},{label:'Status',key:'status'},{label:'Publikasi',key:'public_status'},{label:'Format',key:'competition_format'},{label:'Tanggal',render:(item)=>`${item.start_date ?? '—'} – ${item.end_date ?? '—'}`}]} rows={data ?? []} /></AdminPageState></div></>
}

export { TournamentsPage }
