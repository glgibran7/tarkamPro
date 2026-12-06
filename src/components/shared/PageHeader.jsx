import { ChevronRight } from 'lucide-react'

function PageHeader({ title, description, breadcrumbs = [], actions }) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
      <div className="min-w-0">
        {breadcrumbs.length > 0 && <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1 text-xs text-muted">{breadcrumbs.map((item, index) => <span className="inline-flex items-center gap-1" key={`${item}-${index}`}>{index > 0 && <ChevronRight aria-hidden="true" size={13} />}{item}</span>)}</nav>}
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export { PageHeader }
