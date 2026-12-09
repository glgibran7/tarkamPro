import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout.jsx'
import { sendPasswordReset } from '../services/auth.service.js'

function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Masukkan alamat email yang valid.')
      return
    }
    setBusy(true)
    try {
      await sendPasswordReset(email)
      setSent(true)
    } catch {
      setError('Permintaan reset belum dapat dikirim. Coba kembali beberapa saat lagi.')
    } finally {
      setBusy(false)
    }
  }
  return <AuthLayout title="Reset password" description="Kami akan mengirim instruksi reset ke email yang terdaftar.">
    {sent ? <p className="mt-6 text-sm text-green-200" role="status">Jika email tersebut terdaftar, instruksi reset password akan dikirim.</p> : <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <label className="block text-sm font-medium" htmlFor="email">Email<input autoComplete="email" className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3" id="email" name="email" required type="email" /></label>
      {error && <p className="text-sm text-red-300" role="alert">{error}</p>}
      <button className="min-h-11 w-full rounded-md bg-primary px-4 text-sm font-semibold text-white" disabled={busy} type="submit">{busy ? 'Mengirim…' : 'Kirim instruksi'}</button>
    </form>}
    <Link className="mt-5 inline-flex text-sm text-green-300 hover:underline" to="/login">Kembali ke login</Link>
  </AuthLayout>
}

export { ForgotPasswordPage }
