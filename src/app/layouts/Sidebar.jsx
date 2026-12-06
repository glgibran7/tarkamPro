import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, CircleHelp, Goal, LayoutDashboard, Settings2, Shield, Users, X } from 'lucide-react'

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Turnamen', icon: Goal },
  { label: 'Tim', icon: Shield },
  { label: 'Pemain', icon: Users },
  { label: 'Kompetisi', icon: CalendarDays },
  { label: 'Pertandingan', icon: Goal },
]

function Sidebar({ open = false, onClose }) {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const handleChange = (event) => setIsMobile(event.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!open || !isMobile) return undefined
    const firstLink = document.querySelector('[data-sidebar-link="true"]')
    firstLink?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose?.()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = [...document.querySelectorAll('[data-sidebar-focusable="true"]')]
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMobile, onClose, open])

  const hiddenOnMobile = isMobile && !open

  return (
    <>
      {open && <button aria-label="Tutup menu navigasi" className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={onClose} type="button" />}
      <aside aria-hidden={hiddenOnMobile} aria-label="Navigasi utama" className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface transition-transform md:sticky md:top-0 md:z-auto md:h-screen md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`} inert={hiddenOnMobile}>
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Link className="flex items-center gap-3 font-bold tracking-tight" data-sidebar-focusable="true" data-sidebar-link="true" onClick={onClose} to="/dev/ui-preview"><span className="grid size-9 place-items-center rounded-lg bg-primary text-white"><Goal aria-hidden="true" size={19} /></span><span>Tarkam<span className="text-accent">Pro</span></span></Link>
          <button aria-label="Tutup navigasi" className="rounded-md p-2 text-muted hover:bg-surface-raised md:hidden" data-sidebar-focusable="true" onClick={onClose} type="button"><X size={18} /></button>
        </div>
        <div className="px-3 py-5">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Workspace preview</p>
          <nav className="space-y-1">
            {navigation.map(({ label, icon: Icon, active }) => active ? <Link aria-current="page" className="flex min-h-10 items-center gap-3 rounded-md border-l-2 border-green-400 bg-green-500/10 px-3 text-sm font-semibold text-green-300" data-sidebar-focusable="true" key={label} onClick={onClose} to="/dev/ui-preview"><Icon aria-hidden="true" size={17} />{label}</Link> : <span aria-disabled="true" className="flex min-h-10 cursor-default items-center gap-3 rounded-md px-3 text-sm text-muted" key={label}><Icon aria-hidden="true" size={17} />{label}<span className="ml-auto text-[10px]">Segera</span></span>)}
          </nav>
        </div>
        <div className="mt-auto space-y-1 border-t border-border p-3"><span className="flex min-h-10 items-center gap-3 rounded-md px-3 text-sm text-muted"><Settings2 aria-hidden="true" size={17} />Pengaturan</span><span className="flex min-h-10 items-center gap-3 rounded-md px-3 text-sm text-muted"><CircleHelp aria-hidden="true" size={17} />Bantuan</span></div>
      </aside>
    </>
  )
}

export { Sidebar }
