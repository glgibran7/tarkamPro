function Checkbox({ id, label, description, className = '', ...props }) {
  const inputId = id ?? props.name

  return (
    <label className={`inline-flex cursor-pointer items-start gap-3 text-sm text-slate-200 ${props.disabled ? 'cursor-not-allowed opacity-55' : ''} ${className}`} htmlFor={inputId}>
      <input id={inputId} type="checkbox" className="mt-0.5 size-4 accent-green-500" {...props} />
      <span><span className="block font-medium">{label}</span>{description && <span className="mt-0.5 block text-xs text-muted">{description}</span>}</span>
    </label>
  )
}

export { Checkbox }
