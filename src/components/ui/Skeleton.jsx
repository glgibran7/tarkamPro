function Skeleton({ className = '', ...props }) {
  return <span aria-hidden="true" className={`block animate-pulse rounded-md bg-surface-raised ${className}`} {...props} />
}

export { Skeleton }
