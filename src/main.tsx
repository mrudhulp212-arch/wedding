import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

window.history.scrollRestoration = 'manual'
if (
  performance.getEntriesByType('navigation')[0] &&
  (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming).type === 'reload' &&
  window.location.hash
) {
  window.history.replaceState(
    window.history.state,
    '',
    window.location.pathname + window.location.search,
  )
}
window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
