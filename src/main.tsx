import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App'
import { ProgressProvider } from './lib/progress'
import { LangProvider } from './i18n'
import { startMemory } from './lib/memory'
import { loadBline } from './lib/blineLookup'

startMemory()

void loadBline().then(() => createRoot(document.getElementById('root')!).render(
  <StrictMode><LangProvider><ProgressProvider><App /></ProgressProvider></LangProvider></StrictMode>,
))

// On phones, .stack tables show each cell with its column heading.
new MutationObserver(() => {
  for (const c of document.querySelectorAll<HTMLTableCellElement>('.stack td:not([data-l])')) {
    let i = 0, p: Element | null = c
    while ((p = p.previousElementSibling)) i += (p as HTMLTableCellElement).colSpan
    c.dataset.l = c.closest('table')?.rows[0].cells[i]?.textContent || ''
  }
}).observe(document, { childList: true, subtree: true })
