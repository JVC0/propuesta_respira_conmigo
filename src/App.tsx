import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { SITE } from './config'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { findRoute } from './routes'

function App() {
  const { pathname } = useLocation()
  const route = findRoute(pathname)

  useEffect(() => {
    document.title = route.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE.url + route.path)
  }, [route])

  // Al cambiar de página, el foco va al título para que teclado y lector de pantalla empiecen ahí.
  const previous = useRef(pathname)
  useEffect(() => {
    window.scrollTo(0, 0)
    if (previous.current === pathname) return
    previous.current = pathname
    const heading = document.querySelector<HTMLElement>('main h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div data-area={route.area}>
      <a className="absolute left-[-999px] focus:left-4 focus:top-4 focus:z-40 focus:bg-white focus:px-4 focus:py-2" href="#contenido">Saltar al contenido</a>
      <Header area={route.area} />
      <main id="contenido">{route.element}</main>
      <Footer />
    </div>
  )
}

export default App
