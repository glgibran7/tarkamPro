import { useEffect } from 'react'
import { CheckCircle2, Info, TriangleAlert, X, XCircle } from 'lucide-react'

const variants = {
  success: { Icon: CheckCircle2, style: 'border-green-500/40 text-green-200', role: 'status' },
  error: { Icon: XCircle, style: 'border-red-500/40 text-red-200', role: 'alert' },
  warning: { Icon: TriangleAlert, style: 'border-amber-500/40 text-amber-200', role: 'status' },
  info: { Icon: Info, style: 'border-blue-500/40 text-blue-200', role: 'status' },
}

function Toast({ toast, onDismiss }) {
  const { Icon, style, role } = variants[toast.variant] ?? variants.info

  useEffect(() => {
    const timeout = window.setTimeout(() => onDismiss(toast.id), toast.duration ?? 4000)
    return () => window.clearTimeout(timeout)
  }, [onDismiss, toast.duration, toast.id])

  return <div className={`flex min-w-64 items-start gap-3 rounded-lg border bg-surface px-4 py-3 shadow-xl ${style}`} role={role}><Icon aria-hidden="true" className="mt-0.5 shrink-0" size={18} /><p className="flex-1 text-sm">{toast.message}</p><button aria-label="Tutup notifikasi" className="rounded p-1 text-muted hover:text-foreground" onClick={() => onDismiss(toast.id)} type="button"><X size={15} /></button></div>
}

export { Toast }
