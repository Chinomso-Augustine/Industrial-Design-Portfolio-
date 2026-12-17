import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'
import { about, findPage, home } from './pages'

// Forward existing bookmarks to the corresponding static page. Leave anchors alone.
function followLegacyLink() {
  const route = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '')
  if (!route) return false
  const page = route === 'work' ? home : route === 'contact' ? about : findPage(home.path + route)
  if (!page) return false
  window.location.replace(page.path + window.location.search)
  return true
}

window.addEventListener('hashchange', followLegacyLink)
if (!followLegacyLink()) {
  const root = document.getElementById('root')
  const page = findPage(window.location.pathname)
  const app = <StrictMode><App page={page} /></StrictMode>
  if (root.hasChildNodes()) {
    hydrateRoot(root, app)
  } else {
    // Vite's development server serves the unrendered template.
    document.title = page?.title ?? 'Page not found'
    createRoot(root).render(app)
  }
}
