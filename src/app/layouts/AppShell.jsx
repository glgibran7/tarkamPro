import { useCallback, useRef, useState } from 'react'
import { MobileNavigation } from './MobileNavigation.jsx'
import { Sidebar } from './Sidebar.jsx'
import { Topbar } from './Topbar.jsx'

function AppShell({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground md:flex">
      <Sidebar onClose={closeMobileMenu} open={mobileMenuOpen} />
      <div className="min-w-0 flex-1">
        <Topbar menuButtonRef={menuButtonRef} onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="pb-24 md:pb-8">{children}</main>
      </div>
      <MobileNavigation />
    </div>
  )
}

export { AppShell }
