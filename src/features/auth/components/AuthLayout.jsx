import { Goal } from 'lucide-react'
import { Link } from 'react-router-dom'

function AuthLayout({ title, description, children }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-10 text-foreground">
      <section className="w-full max-w-md">
        <Link className="mb-8 flex items-center justify-center gap-3 font-bold" to="/"><span className="grid size-10 place-items-center rounded-xl bg-primary text-white"><Goal size={20} /></span>TarkamPro</Link>
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-xl sm:p-8">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          {children}
        </div>
      </section>
    </main>
  )
}

export { AuthLayout }
