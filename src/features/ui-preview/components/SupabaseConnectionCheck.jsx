import { useState } from 'react'
import { Badge } from '../../../components/ui/Badge.jsx'
import { Button } from '../../../components/ui/Button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/Card.jsx'
import { testSupabaseConnection } from '../../../services/index.js'

function SupabaseConnectionCheck() {
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState(null)

  async function handleCheck() {
    setIsChecking(true)
    try {
      setResult(await testSupabaseConnection())
    } finally {
      setIsChecking(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle>Koneksi Supabase</CardTitle>
            <p className="mt-1 text-sm text-muted">Pemeriksaan endpoint API tanpa membaca atau mengubah data.</p>
          </div>
          <Badge variant={result?.success ? 'success' : result ? 'danger' : 'default'}>{result?.success ? 'Terjangkau' : result ? 'Gagal' : 'Belum diuji'}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="max-w-xl text-sm text-muted" role="status">{result?.success ? `Endpoint merespons dengan status ${result.data.status}. Ini belum menguji akses tabel atau kebijakan RLS.` : result?.error?.message ?? 'Jalankan setelah .env.local diisi dengan URL project dan public key.'}</p>
          <Button disabled={isChecking} loading={isChecking} onClick={handleCheck} variant="outline">{isChecking ? 'Memeriksa…' : 'Uji koneksi'}</Button>
        </div>
      </CardContent>
    </Card>
  )
}

export { SupabaseConnectionCheck }
