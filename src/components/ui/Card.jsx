function Card({ className = '', children, ...props }) {
  return <section className={`rounded-lg border border-border bg-surface ${className}`} {...props}>{children}</section>
}

function CardHeader({ className = '', children, ...props }) {
  return <header className={`flex flex-col gap-1 border-b border-border px-5 py-4 ${className}`} {...props}>{children}</header>
}

function CardTitle({ className = '', children, ...props }) {
  return <h2 className={`text-base font-semibold text-foreground ${className}`} {...props}>{children}</h2>
}

function CardContent({ className = '', children, ...props }) {
  return <div className={`p-5 ${className}`} {...props}>{children}</div>
}

function CardFooter({ className = '', children, ...props }) {
  return <footer className={`flex items-center gap-3 border-t border-border px-5 py-4 ${className}`} {...props}>{children}</footer>
}

export { Card, CardHeader, CardTitle, CardContent, CardFooter }
