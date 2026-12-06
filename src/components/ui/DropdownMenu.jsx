import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from './Button.jsx'

function DropdownMenu({ label = 'Menu', items = [] }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const firstItemRef = useRef(null)

  useEffect(() => {
    if (open) firstItemRef.current?.focus()
  }, [open])

  useEffect(() => {
    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setOpen(false)
      triggerRef.current?.focus()
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const menuItems = [...rootRef.current.querySelectorAll('[role="menuitem"]')]
      const currentIndex = menuItems.indexOf(document.activeElement)
      menuItems[(currentIndex + 1) % menuItems.length]?.focus()
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const menuItems = [...rootRef.current.querySelectorAll('[role="menuitem"]')]
      const currentIndex = menuItems.indexOf(document.activeElement)
      menuItems[(currentIndex - 1 + menuItems.length) % menuItems.length]?.focus()
    }
  }

  return (
    <div className="relative inline-block" onKeyDown={handleKeyDown} ref={rootRef}>
      <Button aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((value) => !value)} ref={triggerRef} variant="outline">{label}<ChevronDown aria-hidden="true" size={15} /></Button>
      {open && <div className="absolute right-0 z-20 mt-2 min-w-44 rounded-md border border-border bg-surface p-1 shadow-xl" role="menu">{items.map((item, index) => <button className="block w-full rounded px-3 py-2 text-left text-sm text-slate-200 hover:bg-surface-raised focus:bg-surface-raised focus:outline-none" key={item.label} onClick={() => { item.onSelect?.(); setOpen(false); triggerRef.current?.focus() }} ref={index === 0 ? firstItemRef : undefined} role="menuitem" type="button">{item.label}</button>)}</div>}
    </div>
  )
}

export { DropdownMenu }
