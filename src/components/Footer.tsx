import { Link, useLocation } from 'react-router'
import type { Area } from '../content/pages'
import { SITE, whatsappLink } from '../config'
import { Address, Hours } from './Nap'
import { normalizePath } from './links'
import { useHydrated } from './useHydrated'

export function Footer({ area }: { area: Area }) {
  const { pathname, search } = useLocation()
  const hydrated = useHydrated()
  const path = normalizePath(pathname)
  const isHome = path === '/'
  const asked = hydrated && path === '/contacto' ? new URLSearchParams(search).get('area') : null
  return (
    <footer data-area={asked ?? area} className="on-dark bg-(--footer) pt-[clamp(3rem,6vw,4.5rem)] pb-10 text-[0.95rem] max-lg:pb-28 [&_h2]:text-[1.2rem] [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center [&_li]:wrap-anywhere">
      <div className="wrap">
        {!isHome && (
          <p className="mb-10 max-w-[32ch] text-balance font-display text-[clamp(1.7rem,3.6vw,2.7rem)] leading-[1.2]">
            Respirar bien lo cambia todo, Respira Conmigo.
          </p>
        )}
        <div className="grid grid-cols-[1.2fr_1.4fr_1fr] gap-8 [&>div]:min-w-0 max-md:grid-cols-[minmax(0,1fr)]">
          <div>
            <h2>Dónde estamos</h2>
            <Address />
            <p><a href={SITE.mapsUrl}>Cómo llegar</a></p>
            <Hours />
          </div>
          <div>
            <h2>Contacto</h2>
            <ul role="list">
              <li><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><a href={whatsappLink()}>WhatsApp</a></li>
              <li><a href={`mailto:${SITE.emailClinic}`}>{SITE.emailClinic}</a></li>
              <li><a href={`mailto:${SITE.emailMedicaer}`}>{SITE.emailMedicaer}</a></li>
            </ul>
          </div>
          <div>
            <h2>Más información</h2>
            <ul role="list">
              <li><Link to="/preguntas-frecuentes">Preguntas frecuentes</Link></li>
              <li><Link to="/medicaer/catalogo">Catálogo MedicAer</Link></li>
              <li><Link to="/aviso-legal">Aviso legal</Link></li>
              <li><Link to="/privacidad">Privacidad</Link></li>
              <li><Link to="/cookies">Cookies</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-8 mb-0 max-w-none border-t border-white/20 pt-5">{SITE.company}</p>
      </div>
    </footer>
  )
}
