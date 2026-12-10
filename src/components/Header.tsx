import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { SITE, whatsappLink } from '../config'
import type { Area } from '../content/pages'
import { asset, contactPath, normalizePath } from './links'
import { AREAS, COMMON } from './menu'
import { useHydrated } from './useHydrated'
import { useTheme } from './useTheme'
import './Header.css'

const LOGO_NAMES = { clinica: 'Clínica Respira Conmigo', medicaer: 'MedicAer', comun: 'Clínica Respira Conmigo y MedicAer' }
const SWITCH = ['medicaer', 'clinica'] as const

export function Header({ area: routeArea }: { area: Area }) {
  const { pathname, search, key } = useLocation()
  const hydrated = useHydrated()
  const path = normalizePath(pathname)

  const asked = hydrated && path === '/contacto' ? new URLSearchParams(search).get('area') : null
  const area: Area = asked === 'medicaer' || asked === 'clinica' ? asked : routeArea
  const current = area === 'comun' ? null : AREAS[area]
  const { theme, toggle: toggleTheme } = useTheme()

  useEffect(() => {
    const color = theme === 'dark' ? (area === 'medicaer' ? '#16313f' : '#2a2035') : area === 'medicaer' ? '#d3eaf6' : '#e4d6ef'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [area, theme])

  const [trail, setTrail] = useState<{ area: Area; leaving: Area | null }>({ area, leaving: null })
  if (trail.area !== area) setTrail({ area, leaving: trail.area })

  const action = current?.action ?? 'Contacto'
  const [label, setLabel] = useState(action)
  useEffect(() => {
    if (label === action) return
    const timer = setTimeout(() => setLabel(action), 180)
    return () => clearTimeout(timer)
  }, [label, action])

  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === key
  const toggle = useRef<HTMLButtonElement>(null)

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
      <header
        className="nav-header"
        data-area={area}
        data-open={open || undefined}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !open) return
          setOpenAt(null)
          toggle.current?.focus()
        }}
      >
        <div className="nav-wrap nav-bar">
          <Link className="nav-logos" to="/" aria-label={`${LOGO_NAMES[area]}, inicio`}>
            {area !== 'medicaer' && (
              <img className="nav-logo-rc" src={asset('/img/logo-respira-conmigo.png')} alt="Clínica Respira Conmigo" width="640" height="315" />
            )}
            {area !== 'clinica' && (
              <img className="nav-logo-ma" src={asset('/img/logo-medicaer.png')} alt="MedicAer" width="640" height="187" />
            )}
          </Link>

          <button
            ref={toggle}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls={current ? 'nav-general nav-sections' : 'nav-general'}
            onClick={() => setOpenAt(open ? null : key)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d={open ? 'M5 5l10 10M15 5L5 15' : 'M3 6h14M3 10h14M3 14h14'} />
            </svg>
            Menú
          </button>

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

          <nav id="nav-general" className="nav-general" aria-label="General">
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

          <div className="nav-end">
            {cta}
            <button type="button" className="nav-theme" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}>
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d={theme === 'dark' ? 'M10 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4' : 'M16.5 12.2A6.5 6.5 0 0 1 7.8 3.5a6.5 6.5 0 1 0 8.7 8.7Z'} />
              </svg>
            </button>
          </div>
        </div>

        {current && (
          <nav key={area} id="nav-sections" className="nav-sections" aria-label={`Secciones de ${current.name}`}>
            <ul className="nav-wrap">
              {current.pages.map((page) => (
                <li key={page.to}>
                  <NavLink to={page.to} end={page.to !== '/medicaer/catalogo'}>{page.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}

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
