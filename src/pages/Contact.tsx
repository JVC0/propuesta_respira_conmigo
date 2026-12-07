import { useState, type SubmitEvent } from 'react'
import { Link, useSearchParams } from 'react-router'
import { SITE, whatsappLink } from '../config'
import { Address, Hours } from '../components/Nap'
import { PageHead } from '../components/PageHead'
import { useHydrated } from '../components/useHydrated'

const AREAS = { clinica: 'Fisioterapia respiratoria (clínica)', medicaer: 'MedicAer (sueño y CPAP)' }
type AreaKey = keyof typeof AREAS

export function Contact() {
  const [params] = useSearchParams()
  const hydrated = useHydrated()
  const [chosen, setChosen] = useState<AreaKey>()
  const [sent, setSent] = useState(false)
  const [showMap, setShowMap] = useState(false)

  const area: AreaKey = chosen ?? (hydrated && params.get('area') === 'medicaer' ? 'medicaer' : 'clinica')
  const topic = hydrated ? params.get('tema') : null

  // Sin servidor de formularios todavía: se prepara un correo en el programa del visitante.
  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const to = area === 'medicaer' ? SITE.emailMedicaer : SITE.emailClinic
    const subject = `Solicitud web: ${topic ?? AREAS[area]}`
    const body = [
      `Nombre: ${data.get('nombre')}`,
      `Teléfono o correo: ${data.get('contacto')}`,
      `Área: ${AREAS[area]}`,
      topic && `Consulta sobre: ${topic}`,
      'He aceptado la política de privacidad.',
    ]
      .filter(Boolean)
      .join('\n')
    window.location.assign(`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
    setSent(true)
  }

  return (
    <>
      <PageHead
        title="¿Cómo podemos ayudarte?"
        lead="Si necesitas fisioterapia respiratoria, solicita una valoración. Si buscas un equipo, recambio o asesoramiento sobre CPAP, contacta con MedicAer. Te orientaremos sobre el siguiente paso."
      />
      <div className="wrap section-y grid grid-cols-[1fr_1fr] items-start gap-[clamp(2rem,6vw,5rem)] [&_h2]:mt-6 [&_h2]:text-[1.35rem] [&_h2:first-child]:mt-0 max-md:grid-cols-[minmax(0,1fr)]">
        <form className="grid gap-[1.1rem] rounded-[24px] bg-mist p-[clamp(1.25rem,3vw,2rem)] [&_p]:m-0" data-area={area} onSubmit={submit}>
          {topic && <p>Consulta sobre: <strong>{topic}</strong></p>}
          <p className="text-[0.88rem] text-muted">Todos los campos son obligatorios. No incluyas datos de salud. Los comentaremos en persona o por teléfono.</p>
          <label className="grid gap-[0.35rem] font-bold">
            Nombre
            <input name="nombre" required autoComplete="name" />
          </label>
          <label className="grid gap-[0.35rem] font-bold">
            Teléfono o correo electrónico
            <input name="contacto" required />
          </label>
          <label className="grid gap-[0.35rem] font-bold">
            Área de interés
            <select value={area} onChange={(e) => setChosen(e.target.value as AreaKey)}>
              {Object.entries(AREAS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          <label className="flex items-start gap-[0.7rem]">
            <input className="mt-[0.15rem] size-[22px] min-h-0 flex-none accent-accent" type="checkbox" required />
            <span>He leído y acepto la <Link to="/privacidad">política de privacidad</Link>.</span>
          </label>
          <button className="button" type="submit">
            {area === 'medicaer' ? 'Contactar con MedicAer' : 'Pedir cita'}
          </button>
          {/* La zona de aviso existe desde el principio para que el lector de pantalla anuncie el cambio. */}
          <p role="status" className={sent ? 'rounded-[10px] bg-white px-4 py-[0.8rem]' : 'sr-only'}>
            {sent && (
              <>
                Se ha preparado un correo en tu programa de email. Envíalo para que nos llegue. Si no se ha abierto,
                llámanos al <a href={SITE.phoneHref}>{SITE.phone}</a>.
              </>
            )}
          </p>
        </form>

        <div>
          <h2>Teléfono y WhatsApp</h2>
          <p className="mb-[0.2rem] font-display text-[2rem]"><a href={SITE.phoneHref}>{SITE.phone}</a></p>
          <p><a href={whatsappLink(topic ? `Hola, tengo una consulta sobre: ${topic}` : undefined)}>Escribir por WhatsApp</a></p>
          <h2>Dirección y horario</h2>
          <Address />
          <Hours />
          {showMap ? (
            <iframe ref={(frame) => frame?.focus()} className="mt-4 h-[280px] w-full rounded-[16px]" src={SITE.mapsEmbed} title="Mapa de la clínica" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <div className="mt-4 h-[280px] w-full rounded-[16px] flex flex-col items-center justify-center gap-2 bg-mist p-4 text-center">
              <button type="button" className="button button--ghost" onClick={() => setShowMap(true)}>Cargar el mapa de Google</button>
              <p className="m-0 text-[0.88rem] text-muted">Al cargarlo, Google puede usar cookies.</p>
              <a href={SITE.mapsUrl}>Abrir en Google Maps</a>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
