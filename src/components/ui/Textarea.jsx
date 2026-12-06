function Textarea({ id, label, error, className = '', rows = 4, ...props }) {
  const textareaId = id ?? props.name
  const errorId = error && textareaId ? `${textareaId}-error` : undefined

  return (
    <div className="w-full">
      {label && <label className="mb-1.5 block text-sm font-medium text-slate-200" htmlFor={textareaId}>{label}</label>}
      <textarea id={textareaId} rows={rows} aria-invalid={Boolean(error)} aria-describedby={errorId} className={`w-full resize-y rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-slate-500 focus:border-green-500 ${error ? 'border-red-500' : 'border-border'} ${className}`} {...props} />
      {error && <p className="mt-1 text-xs text-red-400" id={errorId} role="alert">{error}</p>}
    </div>
  )
}

export { Textarea }
