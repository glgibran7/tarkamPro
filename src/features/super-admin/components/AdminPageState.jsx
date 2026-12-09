function AdminPageState({ error, loading, empty, children }) {
  if (loading) return <p className="py-12 text-center text-muted" role="status">Memuat data…</p>
  if (error) return <p className="rounded-lg border border-red-900 bg-red-950/40 p-4 text-red-200" role="alert">{error}</p>
  if (empty) return <p className="rounded-lg border border-border bg-surface p-6 text-center text-muted">Belum ada data.</p>
  return children
}

export { AdminPageState }
