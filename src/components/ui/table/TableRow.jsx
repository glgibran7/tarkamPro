function TableRow({ className = '', children, ...props }) {
  return <tr className={`transition-colors hover:bg-surface-raised/60 ${className}`} {...props}>{children}</tr>
}

export { TableRow }
