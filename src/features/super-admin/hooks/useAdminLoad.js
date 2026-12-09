import { useCallback, useEffect, useState } from 'react'

function useAdminLoad(loader, dependency = '') {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try { setData(await loader(dependency)) } catch { setError('Data belum dapat dimuat. Periksa koneksi dan hak akses Super Admin.') } finally { setLoading(false) }
  }, [loader, dependency])
  useEffect(() => { const task = Promise.resolve().then(refresh); return () => { void task } }, [refresh])
  return { data, error, loading, refresh }
}

export { useAdminLoad }
