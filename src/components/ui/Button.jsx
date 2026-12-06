const variants = {
  primary: 'border-transparent bg-primary text-white hover:bg-green-500',
  secondary: 'border-border bg-surface-raised text-foreground hover:bg-slate-700',
  outline: 'border-border bg-transparent text-foreground hover:bg-surface-raised',
  ghost: 'border-transparent bg-transparent text-muted hover:bg-surface-raised hover:text-foreground',
  danger: 'border-transparent bg-danger text-white hover:bg-red-500',
}

const sizes = {
  sm: 'min-h-8 px-3 text-xs',
  md: 'min-h-10 px-4 text-sm',
  lg: 'min-h-12 px-5 text-base',
}

function Button({ variant = 'primary', size = 'md', loading = false, fullWidth = false, icon, children, className = '', disabled, type = 'button', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md border font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 disabled:pointer-events-none disabled:opacity-50 ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" /> : icon}
      {children}
    </button>
  )
}

export { Button }
