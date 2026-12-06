function Table({ className = '', children, ...props }) {
  return <div className="w-full overflow-x-auto"><table className={`w-full border-collapse text-left text-sm ${className}`} {...props}>{children}</table></div>
}

export { Table }
