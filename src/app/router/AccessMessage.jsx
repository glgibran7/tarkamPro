import { Link } from 'react-router-dom'

function AccessMessage({ title, children, to = '/login', action = 'Ke halaman login' }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-foreground">
      <section className="w-full max-w-md rounded-2xl border border-border bg-surface p-7 text-center">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted">{children}</p>
        <Link className="mt-6 inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-white" to={to}>{action}</Link>
      </section>
    </main>
  )
}

export { AccessMessage }
