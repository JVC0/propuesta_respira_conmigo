import { useState, type SubmitEvent } from 'react'
import { Link, useSearchParams } from 'react-router'
import { SITE, whatsappLink } from '../config'
import { Address, Hours } from '../components/Nap'
import { PageHead } from '../components/PageHead'
import { useHydrated } from '../components/useHydrated'
import { tapLink } from '../components/styles'

const AREAS = { clinica: 'Clínica (fisioterapia)', medicaer: 'MedicAer (sueño y CPAP)' }
type AreaKey = keyof typeof AREAS

export function Contact() {
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const [sent, setSent] = useState(false)
  const [showMap, setShowMap] = useState(false)

  const area: AreaKey = hydrated && params.get('area') === 'medicaer' ? 'medicaer' : 'clinica'
  const topic = hydrated ? params.get('tema') : null

  const choose = (next: string) => {
    const query = new URLSearchParams(params)
    query.set('area', next)
    setParams(query, { replace: true })
  }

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
    <div data-area={area}>
      <PageHead
        title="¿Cómo podemos ayudarte?"
        lead="Si necesitas fisioterapia respiratoria, solicita una valoración. Si buscas un equipo, recambio o asesoramiento sobre CPAP, contacta con MedicAer. Te orientaremos sobre el siguiente paso."
      />
      <div className="wrap section-y grid grid-cols-[1.1fr_1fr] items-start gap-[clamp(2rem,6vw,5rem)] [&_h2]:mt-8 [&_h2]:text-[1.4rem] [&_h2:first-child]:mt-0 max-md:grid-cols-[minmax(0,1fr)]">
        <form className="grid gap-[1.1rem] wing bg-mist p-[clamp(1.25rem,3.5vw,2.75rem)] [&_p]:m-0" onSubmit={submit}>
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
            <select value={area} onChange={(e) => choose(e.target.value)}>
              {Object.entries(AREAS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          <label className="flex min-h-[44px] items-start gap-[0.7rem] py-[0.6rem]">
            <input className="mt-[0.15rem] size-[22px] min-h-0 flex-none accent-accent" type="checkbox" required />
            <span>He leído y acepto la <Link to="/privacidad">política de privacidad</Link>.</span>
          </label>
          <p id="aviso-correo" className="text-[0.88rem] text-muted">Al pulsar el botón se abrirá tu programa de correo con la solicitud preparada. Para que nos llegue, tienes que enviarla.</p>
          <button className="button" type="submit" aria-describedby="aviso-correo">
            {area === 'medicaer' ? 'Contactar con MedicAer' : 'Pedir cita'}
          </button>
          <p role="status" className={sent ? 'rounded-[10px] bg-surface px-4 py-[0.8rem]' : 'sr-only'}>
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
          <p className="mb-[0.2rem] font-display text-[clamp(2.2rem,4vw,3rem)]"><a href={SITE.phoneHref}>{SITE.phone}</a></p>
          <p><a className={tapLink} href={whatsappLink(topic ? `Hola, tengo una consulta sobre: ${topic}` : undefined)}>Escribir por WhatsApp</a></p>
          <h2>Dirección y horario</h2>
          <Address />
          <Hours />
          {showMap ? (
            <iframe ref={(frame) => frame?.focus()} className="mt-4 h-[280px] w-full rounded-[28px_6px]" src={SITE.mapsEmbed} title="Mapa de la clínica" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <div className="mt-4 h-[280px] w-full rounded-[28px_6px] flex flex-col items-center justify-center gap-2 bg-mist p-4 text-center">
              <button type="button" className="button button--ghost" onClick={() => setShowMap(true)}>Cargar el mapa de Google</button>
              <p className="m-0 text-[0.88rem] text-muted">Al cargarlo, Google puede usar cookies.</p>
              <a className={tapLink} href={SITE.mapsUrl}>Abrir en Google Maps</a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
