import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource/marcellus/400.css'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/700.css'
import './index.css'
import { BASE, normalizePath } from './components/links'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={BASE || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (root.dataset.path === normalizePath(location.pathname.slice(BASE.length))) hydrateRoot(root, app)
else createRoot(root).render(app)
