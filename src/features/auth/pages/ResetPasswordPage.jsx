import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout.jsx'
import { updatePassword } from '../services/auth.service.js'

function ResetPasswordPage() {
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    const form = new FormData(event.currentTarget)
    const password = String(form.get('password') ?? '')
    if (password.length < 10 || password !== form.get('confirmPassword')) {
      setError('Password harus minimal 10 karakter dan kedua input harus sama.')
      return
    }
    setBusy(true)
    try {
      await updatePassword(password)
      setDone(true)
    } catch {
      setError('Tautan reset tidak valid atau sudah kedaluwarsa. Minta tautan baru.')
    } finally {
      setBusy(false)
    }
  }
  return <AuthLayout title="Buat password baru" description="Gunakan password minimal 10 karakter.">
    {done ? <p className="mt-6 text-sm text-green-200" role="status">Password berhasil diperbarui. Silakan masuk kembali.</p> : <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <label className="block text-sm font-medium" htmlFor="password">Password baru<input autoComplete="new-password" className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3" id="password" name="password" required type="password" /></label>
      <label className="block text-sm font-medium" htmlFor="confirmPassword">Ulangi password<input autoComplete="new-password" className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3" id="confirmPassword" name="confirmPassword" required type="password" /></label>
      {error && <p className="text-sm text-red-300" role="alert">{error}</p>}
      <button className="min-h-11 w-full rounded-md bg-primary px-4 text-sm font-semibold text-white" disabled={busy} type="submit">{busy ? 'Menyimpan…' : 'Simpan password'}</button>
    </form>}
    <Link className="mt-5 inline-flex text-sm text-green-300 hover:underline" to="/login">Ke login</Link>
  </AuthLayout>
}

export { ResetPasswordPage }
