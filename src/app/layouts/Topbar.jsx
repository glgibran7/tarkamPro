import { Bell, Menu, Search } from 'lucide-react'
import { Avatar } from '../../components/ui/Avatar.jsx'

function Topbar({ menuButtonRef, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3"><button aria-label="Buka menu navigasi" className="rounded-md p-2 text-muted hover:bg-surface-raised md:hidden" onClick={onMenuClick} ref={menuButtonRef} type="button"><Menu size={19} /></button><div className="hidden items-center gap-2 text-sm text-muted sm:flex"><span>Workspace</span><span aria-hidden="true">/</span><span className="truncate text-foreground">UI Preview</span></div><span className="truncate text-sm font-medium sm:hidden">UI Preview</span></div>
      <div className="flex items-center gap-2 sm:gap-3"><button aria-label="Pencarian (demo)" className="rounded-md p-2 text-muted hover:bg-surface-raised" type="button"><Search size={18} /></button><button aria-label="Notifikasi (demo)" className="relative rounded-md p-2 text-muted hover:bg-surface-raised" type="button"><Bell size={18} /><span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-green-400" /></button><span aria-hidden="true" className="mx-1 hidden h-7 w-px bg-border sm:block" /><Avatar name="Demo Admin" size="sm" /><span className="hidden text-sm font-medium text-slate-200 sm:inline">Admin demo</span></div>
    </header>
  )
}

export { Topbar }
