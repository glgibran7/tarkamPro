import { useState } from 'react'

const sizes = { sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-14 text-lg' }

function Avatar({ src, alt = '', name = '', size = 'md', className = '' }) {
  const [hasError, setHasError] = useState(false)
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '?'

  return (
    <span aria-label={alt || name || 'Avatar'} className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-raised font-semibold text-slate-200 ring-1 ring-border ${sizes[size] ?? sizes.md} ${className}`} role="img">
      {src && !hasError ? <img alt="" className="size-full object-cover" onError={() => setHasError(true)} src={src} /> : initials}
    </span>
  )
}

export { Avatar }
