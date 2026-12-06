function Select({ id, label, error, options = [], placeholder = 'Pilih opsi', className = '', ...props }) {
  const selectId = id ?? props.name
  const errorId = error && selectId ? `${selectId}-error` : undefined

  return (
    <div className="w-full">
      {label && <label className="mb-1.5 block text-sm font-medium text-slate-200" htmlFor={selectId}>{label}</label>}
      <select id={selectId} aria-invalid={Boolean(error)} aria-describedby={errorId} className={`min-h-10 w-full rounded-md border bg-background px-3 text-sm text-foreground focus:border-green-500 ${error ? 'border-red-500' : 'border-border'} ${className}`} {...props}>
        <option value="">{placeholder}</option>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      {error && <p className="mt-1 text-xs text-red-400" id={errorId} role="alert">{error}</p>}
    </div>
  )
}

export { Select }
