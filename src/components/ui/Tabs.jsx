import { useId, useRef, useState } from 'react'

function Tabs({ items, defaultValue }) {
  const generatedId = useId()
  const [activeTab, setActiveTab] = useState(defaultValue ?? items[0]?.value)
  const tabRefs = useRef([])
  const activeItem = items.find((item) => item.value === activeTab)

  function handleKeyDown(event, index) {
    let nextIndex
    switch (event.key) {
      case 'ArrowRight': nextIndex = (index + 1) % items.length; break
      case 'ArrowLeft': nextIndex = (index - 1 + items.length) % items.length; break
      case 'Home': nextIndex = 0; break
      case 'End': nextIndex = items.length - 1; break
      default: return
    }
    event.preventDefault()
    setActiveTab(items[nextIndex].value)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div>
      <div aria-label="Tab content" className="flex gap-1 border-b border-border" role="tablist">
        {items.map((item, index) => <button aria-controls={`${generatedId}-${item.value}`} aria-selected={activeTab === item.value} className={`min-h-10 border-b-2 px-3 text-sm font-medium ${activeTab === item.value ? 'border-green-500 text-foreground' : 'border-transparent text-muted hover:text-foreground'}`} id={`${generatedId}-tab-${item.value}`} key={item.value} onClick={() => setActiveTab(item.value)} onKeyDown={(event) => handleKeyDown(event, index)} ref={(element) => { tabRefs.current[index] = element }} role="tab" tabIndex={activeTab === item.value ? 0 : -1} type="button">{item.label}</button>)}
      </div>
      <div aria-labelledby={`${generatedId}-tab-${activeTab}`} className="py-4 text-sm text-slate-300" id={`${generatedId}-${activeTab}`} role="tabpanel" tabIndex={0}>{activeItem?.content}</div>
    </div>
  )
}

export { Tabs }
