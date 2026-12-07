import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource/marcellus/400.css'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/700.css'
import './index.css'
import { normalizePath } from './components/links'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// En producción cada ruta llega pregenerada; en desarrollo el contenedor está vacío.
// Solo se hidrata si el HTML recibido es el de esta ruta.
if (root.dataset.path === normalizePath(location.pathname)) hydrateRoot(root, app)
else createRoot(root).render(app)
