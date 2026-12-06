import { useCallback, useMemo, useState } from 'react'
import { Toast } from '../../components/ui/Toast.jsx'
import { ToastContext } from './ToastContext.js'

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const dismissToast = useCallback((id) => setToasts((current) => current.filter((toast) => toast.id !== id)), [])
  const showToast = useCallback((message, variant = 'info', options = {}) => {
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
    setToasts((current) => [...current, { id, message, variant, ...options }])
    return id
  }, [])
  const value = useMemo(() => ({ showToast, dismissToast }), [dismissToast, showToast])

  return <ToastContext.Provider value={value}>{children}<div aria-label="Notifikasi" className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col gap-2" aria-live="polite">{toasts.map((toast) => <Toast key={toast.id} onDismiss={dismissToast} toast={toast} />)}</div></ToastContext.Provider>
}

export { ToastProvider }
