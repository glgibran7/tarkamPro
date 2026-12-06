function TableHeader({ className = '', children, ...props }) {
  return <thead className={`bg-surface-raised text-xs uppercase tracking-wide text-muted ${className}`} {...props}>{children}</thead>
}

export { TableHeader }
