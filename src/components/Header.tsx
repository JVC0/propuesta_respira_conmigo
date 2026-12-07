import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { SITE, whatsappLink } from '../config'
import type { Area } from '../content/pages'
import { contactPath, normalizePath } from './links'
import { AREAS, COMMON } from './menu'
import { useHydrated } from './useHydrated'
import './Header.css'

const LOGO_NAMES = { clinica: 'Clínica Respira Conmigo', medicaer: 'MedicAer', comun: 'Clínica Respira Conmigo y MedicAer' }
const SWITCH = ['medicaer', 'clinica'] as const

export function Header({ area: routeArea }: { area: Area }) {
  const { pathname, search } = useLocation()
  const hydrated = useHydrated()
  const path = normalizePath(pathname)

  // Contacto es común: conserva el área desde la que se llega (?area=). El HTML pregenerado no la conoce.
  const asked = hydrated && path === '/contacto' ? new URLSearchParams(search).get('area') : null
  const area: Area = asked === 'medicaer' || asked === 'clinica' ? asked : routeArea
  const current = area === 'comun' ? null : AREAS[area]

  // El botón del área que se abandona retira su pintura.
  const [trail, setTrail] = useState<{ area: Area; leaving: Area | null }>({ area, leaving: null })
  if (trail.area !== area) setTrail({ area, leaving: trail.area })

  // El texto del botón cambia con un fundido: primero se apaga y después se sustituye.
  const action = current?.action ?? 'Contacto'
  const [label, setLabel] = useState(action)
  useEffect(() => {
    if (label === action) return
    const timer = setTimeout(() => setLabel(action), 180)
    return () => clearTimeout(timer)
  }, [label, action])

  // En móvil, la sección activa queda a la vista en la fila desplazable.
  const sections = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const showActive = () => {
      const list = sections.current
      if (!list) return
      const active = list.querySelector('[aria-current]')
      list.scrollLeft = 0
      if (active) list.scrollLeft = active.getBoundingClientRect().left - list.getBoundingClientRect().left - 20
    }
    showActive()
    // Las fuentes cambian el ancho de los textos al cargar.
    document.fonts?.ready.then(showActive)
  }, [path, area])

  const contact = area === 'comun' ? '/contacto' : contactPath(area)
  const whatsapp = whatsappLink()
  const cta = (
    <Link
      className={`nav-cta ${label === action ? '' : 'nav-cta--swap'}`}
      to={contact}
      aria-current={path === '/contacto' ? 'page' : undefined}
    >
      {label}
    </Link>
  )

  return (
    <>
      <header className="nav-header" data-area={area}>
        <div className="nav-wrap nav-bar">
          <Link className="nav-logos" to="/" aria-label={`${LOGO_NAMES[area]}, inicio`}>
            {area !== 'medicaer' && (
              <img className="nav-logo-rc" src="/img/logo-respira-conmigo.png" alt="Clínica Respira Conmigo" width="640" height="315" />
            )}
            {area !== 'clinica' && (
              <img className="nav-logo-ma" src="/img/logo-medicaer.png" alt="MedicAer" width="640" height="187" />
            )}
          </Link>

          <nav className="nav-switch" aria-label="Área">
            {SWITCH.map((key) => (
              <Link
                key={key}
                className={trail.leaving === key && area !== key ? 'nav-leaving' : undefined}
                data-own={key}
                to={AREAS[key].to}
                aria-current={area === key ? 'true' : undefined}
              >
                {AREAS[key].name}
              </Link>
            ))}
          </nav>

          <nav className="nav-general" aria-label="General">
            <ul>
              {COMMON.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end>{item.label}</NavLink>
                </li>
              ))}
            </ul>
            <div className="nav-phone">
              <a href={SITE.phoneHref}>{SITE.phone}</a>
              <a href={whatsapp}>WhatsApp</a>
            </div>
          </nav>

          <div className="nav-end">{cta}</div>
        </div>

        {current && (
          // La clave por área repite la entrada solo al cambiar de área.
          <nav key={area} className="nav-sections" aria-label={`Secciones de ${current.name}`}>
            <ul ref={sections} className="nav-wrap">
              {current.pages.map((page) => (
                <li key={page.to}>
                  {/* Las fichas de producto cuelgan del Catálogo y también lo marcan. */}
                  <NavLink to={page.to} end={page.to !== '/medicaer/catalogo'}>{page.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* El degradado queda fijo; lo que se mueve es la onda que lo deja ver. */}
        <svg className="nav-breath" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="nav-aire" gradientUnits="userSpaceOnUse" x1="0" x2="1200">
              <stop className="nav-wave-a" offset=".35" />
              <stop className="nav-wave-b" offset=".65" />
            </linearGradient>
            <mask id="nav-onda" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="80">
              <g className="nav-flow">
                <path className="nav-inhale" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M0 56C50 56 70 10 120 10S210 56 300 56 370 10 420 10 510 56 600 56 670 10 720 10 810 56 900 56 970 10 1020 10 1110 56 1200 56 1270 10 1320 10 1410 56 1500 56" />
              </g>
            </mask>
          </defs>
          <rect width="1200" height="80" fill="url(#nav-aire)" mask="url(#nav-onda)" />
        </svg>
      </header>

      {/* En móvil y tableta las acciones quedan abajo. En Contacto sobran y podrían tapar el formulario. */}
      {path !== '/contacto' && (
        <nav className="nav-quick" data-area={area} aria-label="Contacto rápido">
          <a href={SITE.phoneHref} aria-label={`Llamar al ${SITE.phone}`}>Llamar</a>
          <a href={whatsapp}>WhatsApp</a>
          {cta}
        </nav>
      )}
    </>
  )
}
