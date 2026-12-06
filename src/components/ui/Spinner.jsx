function Spinner({ size = 'md', label = 'Memuat', className = '' }) {
  const sizes = { sm: 'size-4 border-2', md: 'size-6 border-[3px]', lg: 'size-9 border-4' }
  return <span aria-label={label} className={`inline-block animate-spin rounded-full border-current border-r-transparent text-green-400 ${sizes[size] ?? sizes.md} ${className}`} role="status" />
}

export { Spinner }
