import { forwardRef } from 'react'

const Input = forwardRef(function Input({ id, label, error, prefix, suffix, className = '', ...props }, ref) {
  const inputId = id ?? props.name
  const errorId = error && inputId ? `${inputId}-error` : undefined

  return (
    <div className="w-full">
      {label && <label className="mb-1.5 block text-sm font-medium text-slate-200" htmlFor={inputId}>{label}</label>}
      <div className={`flex min-h-10 items-center gap-2 rounded-md border bg-background px-3 text-sm transition-colors focus-within:border-green-500 ${error ? 'border-red-500' : 'border-border'} ${props.disabled ? 'opacity-55' : ''}`}>
        {prefix && <span className="shrink-0 text-muted">{prefix}</span>}
        <input ref={ref} id={inputId} aria-invalid={Boolean(error)} aria-describedby={errorId} className={`min-w-0 flex-1 bg-transparent py-2 text-foreground outline-none placeholder:text-slate-500 disabled:cursor-not-allowed ${className}`} {...props} />
        {suffix && <span className="shrink-0 text-muted">{suffix}</span>}
      </div>
      {error && <p className="mt-1 text-xs text-red-400" id={errorId} role="alert">{error}</p>}
    </div>
  )
})

export { Input }
