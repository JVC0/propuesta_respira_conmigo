import { Link } from 'react-router'
import { SITE, whatsappLink } from '../config'
import { Address, Hours } from './Nap'

export function Footer() {
  return (
    <footer className="bg-[#f4f1f7] py-12 max-lg:pb-28 text-[0.93rem] [&_h2]:text-[1.15rem] [&_li]:py-[0.15rem] [&_li]:wrap-anywhere">
      <div className="wrap grid grid-cols-[1.2fr_1.2fr_1.3fr_1fr] gap-8 [&>div]:min-w-0 max-lg:grid-cols-[1fr_1fr] max-sm:grid-cols-[minmax(0,1fr)]">
        <div>
          <p className="font-display text-[1.5rem] leading-[1.3] text-purple-deep">Respirar bien lo cambia todo, Respira Conmigo.</p>
          <p>{SITE.company}</p>
        </div>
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
    </footer>
  )
}
