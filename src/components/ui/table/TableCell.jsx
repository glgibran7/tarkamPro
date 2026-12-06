function TableCell({ as: Element = 'td', className = '', children, ...props }) {
  return <Element className={`px-4 py-3 text-slate-200 ${className}`} {...props}>{children}</Element>
}

export { TableCell }
