import { useState } from 'react'
import { AdminPageState } from '../components/AdminPageState.jsx'
import { AdminTable } from '../components/AdminTable.jsx'
import { ReasonInput } from '../components/ReasonInput.jsx'
import { useAdminLoad } from '../hooks/useAdminLoad.js'
import { createSubscription, loadOrganizers, loadSubscriptions, setSubscriptionStatus } from '../services/super-admin.service.js'

const date = (value) => value ? new Date(value).toLocaleDateString('id-ID') : '—'

function SubscriptionsPage() {
  const organizers = useAdminLoad(loadOrganizers)
  const { data: rows, error, loading, refresh } = useAdminLoad(loadSubscriptions)
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  async function handleCreate(event) {
    event.preventDefault(); const formElement = event.currentTarget; const form = new FormData(formElement); setBusy(true); setMessage('')
    try { await createSubscription({ organizerId: form.get('organizerId'), startAt: form.get('startAt'), expiresAt: form.get('expiresAt'), amount: form.get('amount'), notes: form.get('notes'), reason }); setMessage('Masa sewa berhasil dicatat.'); formElement.reset(); setReason(''); await refresh() }
    catch { setMessage('Masa sewa gagal disimpan. Pastikan rentang tanggal dan alasan valid.') } finally { setBusy(false) }
  }
  async function handleStatus(row, status) {
    if (reason.trim().length < 3) { setMessage('Isi alasan administratif sebelum mengubah status.'); return }
    setBusy(true); setMessage('')
    try { await setSubscriptionStatus(row.id, status, reason); setReason(''); setMessage('Status subscription diperbarui.'); await refresh() }
    catch { setMessage('Status tidak dapat diperbarui. Subscription mungkin sudah kedaluwarsa.') } finally { setBusy(false) }
  }
  const organizerName = (id) => organizers.data?.find((item) => item.id === id)?.name ?? id
  return <><h1 className="text-2xl font-bold">Subscription</h1><p className="mt-1 text-sm text-muted">Catat masa sewa, perpanjangan, penangguhan, dan pembatalan.</p>
    <AdminPageState error={organizers.error} loading={organizers.loading}><form className="mt-5 grid gap-4 rounded-lg border border-border bg-surface p-5 sm:grid-cols-2" onSubmit={handleCreate}><h2 className="text-lg font-semibold sm:col-span-2">Buat atau perpanjang masa sewa</h2><label className="grid gap-2 text-sm">Organizer<select className="min-h-10 rounded-md border border-border bg-background px-3" name="organizerId" required>{organizers.data?.map((item)=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label className="grid gap-2 text-sm">Biaya opsional<input className="min-h-10 rounded-md border border-border bg-background px-3" min="0" name="amount" step="0.01" type="number" /></label><label className="grid gap-2 text-sm">Mulai<input className="min-h-10 rounded-md border border-border bg-background px-3" name="startAt" required type="date" /></label><label className="grid gap-2 text-sm">Berakhir (inklusif)<input className="min-h-10 rounded-md border border-border bg-background px-3" name="expiresAt" required type="date" /></label><label className="grid gap-2 text-sm sm:col-span-2">Catatan internal<input className="min-h-10 rounded-md border border-border bg-background px-3" maxLength={500} name="notes" /></label><div className="sm:col-span-2"><ReasonInput onChange={setReason} value={reason} /></div>{message && <p className="text-sm text-muted sm:col-span-2" role="status">{message}</p>}<button className="min-h-10 rounded-md bg-primary px-4 text-sm font-semibold sm:col-span-2" disabled={busy || !organizers.data?.length || reason.trim().length < 3}>Simpan subscription</button></form></AdminPageState>
    <section className="mt-8"><h2 className="mb-3 text-lg font-semibold">Riwayat masa sewa</h2><ReasonInput onChange={setReason} value={reason} /><AdminPageState error={error} loading={loading} empty={!rows?.length}><div className="mt-4"><AdminTable columns={[{label:'Organizer',render:(row)=>organizerName(row.organizer_id)},{label:'Status',key:'status'},{label:'Mulai',render:(row)=>date(row.start_at)},{label:'Berakhir',render:(row)=>date(row.expires_at)},{label:'Biaya',render:(row)=>row.amount == null ? '—' : `Rp ${Number(row.amount).toLocaleString('id-ID')}`},{label:'Aksi',render:(row)=> <div className="flex gap-2">{row.status==='active' && <button className="rounded border border-border px-2 py-1" disabled={busy || reason.trim().length<3} onClick={()=>handleStatus(row,'suspended')} type="button">Tangguhkan</button>}{row.status==='suspended' && <button className="rounded border border-border px-2 py-1" disabled={busy || reason.trim().length<3} onClick={()=>handleStatus(row,'active')} type="button">Aktifkan</button>}{!['cancelled','expired'].includes(row.status) && <button className="rounded border border-red-900 px-2 py-1 text-red-200" disabled={busy || reason.trim().length<3} onClick={()=>handleStatus(row,'cancelled')} type="button">Batalkan</button>}</div>}]} rows={rows ?? []} /></div></AdminPageState></section>
  </>
}

export { SubscriptionsPage }
