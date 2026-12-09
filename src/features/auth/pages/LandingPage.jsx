import { ArrowRight, Goal, LogIn } from 'lucide-react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.12),transparent_68%)]" />
      <div className="relative flex max-w-3xl flex-col items-center">
      <span className="mb-7 grid size-14 place-items-center rounded-2xl border border-green-400/20 bg-green-500/10 text-green-300"><Goal aria-hidden="true" size={26} /></span>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-300">TarkamPro</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Platform turnamen sepak bola komunitas
      </h1>
      <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
        Fondasi aplikasi siap dikembangkan.
      </p>
      <Link className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-5 text-sm font-semibold transition-colors hover:bg-surface-raised" to="/login">Masuk<LogIn aria-hidden="true" size={16} /></Link>
      {import.meta.env.DEV && <Link className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-green-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300" to="/dev/ui-preview">Lihat UI preview<ArrowRight aria-hidden="true" size={16} /></Link>}
      </div>
    </main>
  )
}

export { LandingPage }
