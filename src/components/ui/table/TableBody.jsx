function TableBody({ className = '', children, ...props }) {
  return <tbody className={`divide-y divide-border ${className}`} {...props}>{children}</tbody>
}

export { TableBody }
