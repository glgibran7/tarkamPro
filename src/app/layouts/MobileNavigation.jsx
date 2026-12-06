import { Home, Layers3, LogIn } from 'lucide-react'
import { Link } from 'react-router-dom'

function MobileNavigation() {
  function scrollToComponents() {
    document.getElementById('buttons')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav aria-label="Navigasi cepat" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-border bg-surface px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
      <Link className="flex min-h-11 flex-col items-center justify-center gap-1 text-[11px] font-medium text-green-300" to="/dev/ui-preview"><Home aria-hidden="true" size={17} />Preview</Link>
      <button className="flex min-h-11 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted" onClick={scrollToComponents} type="button"><Layers3 aria-hidden="true" size={17} />Komponen</button>
      <Link className="flex min-h-11 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted" to="/"><LogIn aria-hidden="true" size={17} />Beranda</Link>
    </nav>
  )
}

export { MobileNavigation }
