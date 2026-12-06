import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button.jsx'

function Dialog({ open, onClose, title, description, children, footer, className = '' }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleCancel(event) {
    event.preventDefault()
    onClose?.()
  }

  function handleBackdrop(event) {
    if (event.target === dialogRef.current) onClose?.()
  }

  return (
    <dialog aria-describedby={description ? 'dialog-description' : undefined} aria-labelledby="dialog-title" className={`fixed left-1/2 top-1/2 m-0 w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/70 ${className}`} onCancel={handleCancel} onClick={handleBackdrop} ref={dialogRef}>
      <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
        <div><h2 className="text-lg font-semibold" id="dialog-title">{title}</h2>{description && <p className="mt-1 text-sm text-muted" id="dialog-description">{description}</p>}</div>
        <Button aria-label="Tutup dialog" className="shrink-0" onClick={onClose} size="sm" variant="ghost"><X aria-hidden="true" size={16} /></Button>
      </div>
      <div className="p-5">{children}</div>
      {footer && <div className="border-t border-border px-5 py-4">{footer}</div>}
    </dialog>
  )
}

export { Dialog }
