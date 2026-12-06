function Label({ htmlFor, required = false, children, className = '', ...props }) {
  return (
    <label className={`mb-1.5 inline-flex items-center gap-1 text-sm font-medium text-slate-200 ${className}`} htmlFor={htmlFor} {...props}>
      {children}
      {required && <span aria-label="wajib diisi" className="text-red-400">*</span>}
    </label>
  )
}

export { Label }
