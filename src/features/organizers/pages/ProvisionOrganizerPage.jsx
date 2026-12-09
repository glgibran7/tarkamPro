import { useState } from 'react'
import { Link } from 'react-router-dom'
import { provisionOrganizer } from '../services/provision-organizer.service.js'

function ProvisionOrganizerPage() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  async function handleSubmit(event) {
    event.preventDefault()
    const formElement = event.currentTarget
    setBusy(true)
    setError('')
    const form = new FormData(event.currentTarget)
    const input = Object.fromEntries(['name', 'slug', 'contactName', 'email', 'phone', 'address', 'subscriptionStartAt', 'subscriptionExpiresAt'].map((name) => [name, String(form.get(name) ?? '').trim()]))
    const amount = String(form.get('amount') ?? '').trim()
    input.amount = amount ? Number(amount) : null
    try {
      await provisionOrganizer(input)
      setSuccess(true)
      formElement.reset()
    } catch (cause) {
      setError(cause?.message?.includes('already exists') ? 'Email atau slug sudah digunakan.' : 'Organizer belum dapat dibuat. Pastikan akun memiliki akses Super Admin dan coba kembali.')
    } finally {
      setBusy(false)
    }
  }
  return <main className="min-h-screen bg-background px-5 py-8 text-foreground sm:px-8">
    <div className="mx-auto max-w-2xl">
      <Link className="text-sm text-green-300 hover:underline" to="/super-admin">← Kembali ke dashboard</Link>
      <h1 className="mt-5 text-2xl font-bold">Undang organizer</h1>
      <p className="mt-2 text-sm text-muted">Akun akan menerima undangan melalui Supabase Auth. Masa subscription wajib ditentukan.</p>
      <form className="mt-6 grid gap-4 rounded-xl border border-border bg-surface p-6 sm:grid-cols-2" onSubmit={handleSubmit}>
        {[['name', 'Nama organizer', 'text'], ['slug', 'Slug', 'text'], ['contactName', 'Nama pengelola', 'text'], ['email', 'Email akun', 'email'], ['phone', 'Telepon', 'tel'], ['address', 'Alamat', 'text']].map(([name, label, type]) => <label className="text-sm font-medium" htmlFor={name} key={name}>{label}<input autoComplete={name === 'email' ? 'email' : 'off'} className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3" id={name} name={name} required={name !== 'phone' && name !== 'address'} type={type} /></label>)}
        <label className="text-sm font-medium" htmlFor="subscriptionStartAt">Subscription mulai<input className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3" id="subscriptionStartAt" name="subscriptionStartAt" required type="date" /></label>
        <label className="text-sm font-medium" htmlFor="subscriptionExpiresAt">Subscription berakhir<input className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3" id="subscriptionExpiresAt" name="subscriptionExpiresAt" required type="date" /></label>
        <label className="text-sm font-medium" htmlFor="amount">Biaya (opsional)<input className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3" id="amount" min="0" name="amount" step="0.01" type="number" /></label>
        {error && <p className="text-sm text-red-300 sm:col-span-2" role="alert">{error}</p>}
        {success && <p className="text-sm text-green-200 sm:col-span-2" role="status">Undangan organizer berhasil dibuat.</p>}
        <button className="min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-white disabled:opacity-60 sm:col-span-2" disabled={busy} type="submit">{busy ? 'Membuat undangan…' : 'Buat dan kirim undangan'}</button>
      </form>
    </div>
  </main>
}

export { ProvisionOrganizerPage }
