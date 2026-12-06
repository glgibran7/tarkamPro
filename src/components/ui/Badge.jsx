const styles = {
  default: 'bg-slate-500/15 text-slate-300',
  success: 'bg-green-500/15 text-green-300',
  warning: 'bg-amber-500/15 text-amber-300',
  danger: 'bg-red-500/15 text-red-300',
  info: 'bg-blue-500/15 text-blue-300',
}

function Badge({ variant = 'default', children, className = '', ...props }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[variant] ?? styles.default} ${className}`} {...props}>{children}</span>
}

export { Badge }
