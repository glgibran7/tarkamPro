import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AdminPageState } from '../components/AdminPageState.jsx'
import { AdminTable } from '../components/AdminTable.jsx'
import { ReasonInput } from '../components/ReasonInput.jsx'
import { useAdminLoad } from '../hooks/useAdminLoad.js'
import { loadOrganizerDetail, setMembershipStatus, setOrganizerStatus, updateOrganizer } from '../services/super-admin.service.js'

const date = (value) => value ? new Date(value).toLocaleDateString('id-ID') : '—'

function OrganizerDetailPage() {
  const { organizerId } = useParams()
  const { data, error, loading, refresh } = useAdminLoad(loadOrganizerDetail, organizerId)
  const [reason, setReason] = useState('')
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const organizer = data?.organizer
  async function handleEdit(event) {
    event.preventDefault(); const form = new FormData(event.currentTarget); setBusy(true); setFeedback('')
    try { await updateOrganizer({ id: organizerId, name: form.get('name'), contactName: form.get('contactName'), phone: form.get('phone'), address: form.get('address'), reason }); setFeedback('Informasi Organizer diperbarui.'); setReason(''); await refresh() }
    catch { setFeedback('Perubahan gagal disimpan. Periksa nama dan alasan administratif.') } finally { setBusy(false) }
  }
  async function handleStatus() {
    if (!reason.trim()) { setFeedback('Isi alasan sebelum mengubah status.'); return }
    setBusy(true); setFeedback('')
    try { await setOrganizerStatus(organizerId, organizer.status === 'active' ? 'suspended' : 'active', reason); setFeedback('Status Organizer berhasil diperbarui.'); setReason(''); await refresh() }
    catch { setFeedback('Status belum dapat diperbarui. Periksa hak akses dan alasan.') } finally { setBusy(false) }
  }
  async function handleMembership(item) {
    if (!reason.trim()) { setFeedback('Isi alasan sebelum mengubah akses akun.'); return }
    setBusy(true); setFeedback('')
    try { await setMembershipStatus(item.id, !item.is_active, reason); setFeedback('Akses akun Organizer diperbarui.'); setReason(''); await refresh() }
    catch { setFeedback('Akses akun belum dapat diperbarui.') } finally { setBusy(false) }
  }
  return <><Link className="text-sm text-green-300 hover:underline" to="/super-admin/organizers">← Kembali ke Organizer</Link><h1 className="mt-3 text-2xl font-bold">Detail Organizer</h1>
    <AdminPageState error={error} loading={loading}>{organizer ? <>
      <section className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-5"><div><h2 className="text-xl font-semibold">{organizer.name}</h2><p className="mt-1 text-sm text-muted">{organizer.email || 'Email belum dicatat'} · {organizer.slug} · {organizer.status}</p></div><Link className="rounded-md border border-border px-4 py-2 text-sm" to="/super-admin/subscriptions">Kelola masa sewa</Link></section>
      <form className="mt-5 grid gap-4 rounded-lg border border-border bg-surface p-5 sm:grid-cols-2" onSubmit={handleEdit}><h2 className="text-lg font-semibold sm:col-span-2">Informasi Organizer</h2>{[['name','Nama',organizer.name],['contactName','Nama pengelola',organizer.contact_name],['phone','Telepon',organizer.phone],['address','Alamat',organizer.address]].map(([name,label,value]) => <label className="grid gap-2 text-sm" key={name}>{label}<input className="min-h-10 rounded-md border border-border bg-background px-3" name={name} defaultValue={value ?? ''} required={name==='name'} /></label>)}<div className="sm:col-span-2"><ReasonInput onChange={setReason} value={reason} /></div>{feedback && <p className="text-sm text-muted sm:col-span-2" role="status">{feedback}</p>}<button className="min-h-10 rounded-md bg-primary px-4 text-sm font-semibold sm:col-span-2" disabled={busy || reason.trim().length < 3}>Simpan perubahan</button></form>
      <section className="mt-5 rounded-lg border border-border bg-surface p-5"><h2 className="mb-3 text-lg font-semibold">Status akun</h2><ReasonInput onChange={setReason} value={reason} /><button className="mt-3 min-h-10 rounded-md border border-border px-4 text-sm" disabled={busy || reason.trim().length < 3} onClick={handleStatus} type="button">{organizer.status === 'active' ? 'Tangguhkan Organizer' : 'Aktifkan kembali'}</button></section>
      <section className="mt-6"><h2 className="mb-3 text-lg font-semibold">Akun pengelola</h2><AdminTable columns={[{label:'Nama',render:(item)=>item.profiles?.full_name ?? 'Pengguna Organizer'},{label:'Peran',key:'role'},{label:'Akses tenant',render:(item)=>item.is_active ? 'Aktif' : 'Ditangguhkan'},{label:'Aksi',render:(item)=><button className="rounded border border-border px-3 py-1.5 text-sm" disabled={busy || reason.trim().length<3} onClick={()=>handleMembership(item)} type="button">{item.is_active ? 'Tangguhkan akses' : 'Aktifkan akses'}</button>}]} rows={data.memberships} /></section>
      <section className="mt-7"><h2 className="mb-3 text-lg font-semibold">Riwayat subscription</h2><AdminTable columns={[{label:'Status',key:'status'},{label:'Mulai',render:(item)=>date(item.start_at)},{label:'Berakhir',render:(item)=>date(item.expires_at)},{label:'Biaya',render:(item)=>item.amount == null ? '—' : `Rp ${Number(item.amount).toLocaleString('id-ID')}`}]} rows={data.subscriptions} /></section>
      <section className="mt-7"><h2 className="mb-3 text-lg font-semibold">Turnamen</h2><AdminTable columns={[{label:'Nama',key:'name'},{label:'Status',key:'status'},{label:'Publikasi',key:'public_status'},{label:'Tanggal',render:(item)=>`${date(item.start_date)} – ${date(item.end_date)}`}]} rows={data.tournaments} /></section>
      <section className="mt-7"><h2 className="mb-3 text-lg font-semibold">Aktivitas Organizer</h2><AdminTable columns={[{label:'Aksi',key:'action'},{label:'Alasan',key:'reason'},{label:'Waktu',render:(item)=>date(item.created_at)}]} rows={data.activity} /></section>
    </> : <p className="mt-4 text-muted">Organizer tidak ditemukan.</p>}</AdminPageState>
  </>
}

export { OrganizerDetailPage }
