import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ProductGrid, ProductStage, Rows, Tiles } from '../components/blocks'
import { contactPath } from '../components/links'
import { Steps } from '../components/Steps'
import { split } from '../components/styles'
import { BreathLine, Ctas, Photo } from '../components/ui'
import { GROUPS, PRODUCTS } from '../content/catalog'
import { CLINIC_AREAS } from '../content/pages'

const FEATURED = [
  'power-breathe-medic-plus',
  'shaker-medic-plus',
  'pari-lc-sprint-sinus-year-pack',
  'mascarilla-dreamwear-nasal',
]
const TOPICS = [
  'Pediatría',
  'Vía aérea superior',
  'Bronquiectasias',
  'Musculatura respiratoria y ejercicio',
  'Cirugía',
  'Sueño y apnea',
]
const MEDICAER_LINKS = [
  { to: '/medicaer/sueno-cpap', label: 'Sueño y CPAP', text: 'Adaptación, ajuste de mascarilla, fugas y confort.' },
  { to: '/medicaer/mascarillas-recambios', label: 'Mascarillas y recambios', text: 'Talla, ajuste y compatibilidad antes de elegir.' },
  { to: '/medicaer/dispositivos', label: 'Dispositivos', text: 'Entrenamiento respiratorio, OPEP y nebulización.' },
  { to: '/medicaer/alquiler-autocpap', label: 'Alquiler AutoCPAP', text: 'Una solución temporal para tu terapia.' },
  { to: '/medicaer/servicios', label: 'Servicios', text: 'Asesoramiento, seguimiento y poligrafía.' },
  { to: '/medicaer/catalogo', label: 'Catálogo', text: 'Consulta productos y disponibilidad.' },
]
const METHOD = ['Valoramos', 'Tratamos', 'Entrenamos', 'Reevaluamos']
const MONITORED = ['Saturación', 'Frecuencia cardiaca', 'Disnea', 'Fatiga', 'Tolerancia al esfuerzo']
const ROOMS = [
  { photo: 'recepcion', label: 'Recepción', alt: 'Recepción con una orquídea y un mensaje de ánimo en la pared', cell: 'row-span-2 max-md:row-span-1 max-md:col-span-2' },
  { photo: 'consulta-respira', label: 'Valoración', alt: 'Consulta con la palabra Respira en la pared', cell: '' },
  { photo: 'sala-tratamiento', label: 'Tratamiento y tecnología', alt: 'Sala de tratamiento con camilla y equipos', cell: '' },
  { photo: 'sala-ejercicio', label: 'Readaptación', alt: 'Sala de ejercicio con bicicleta y pelotas terapéuticas', cell: '' },
  { photo: 'consulta-pediatrica', label: 'Pediatría', alt: 'Consulta pediátrica con libélulas pintadas en la pared', cell: '' },
]

function Door({ area, media, name, text, action, more }: {
  area: 'clinica' | 'medicaer'
  media: ReactNode
  name: string
  text: string
  action: { to: string; label: string }
  more: { to: string; label: string }
}) {
  return (
    <div className="wing flex min-w-0 flex-col overflow-hidden bg-accent-deep max-md:rounded-[24px_4px]" data-area={area}>
      <div className="h-[clamp(80px,calc(100vh-540px),300px)] max-md:hidden">{media}</div>
      <div className="on-dark flex flex-1 flex-col p-[clamp(1.1rem,min(2.6vw,3vh),2.25rem)] max-md:p-3">
        <h2 className="mb-2 text-[clamp(1.4rem,2.6vw,2.2rem)] max-md:[@media(max-height:680px)]:mb-1 max-md:[@media(max-height:680px)]:text-[1.2rem]">{name}</h2>
        <p className="flex-1 max-md:mb-3 max-md:text-[0.9rem] max-md:leading-[1.4]">{text}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 max-md:gap-y-0">
          <Link className="button max-md:min-h-[44px] max-md:w-full" to={action.to}>{action.label}</Link>
          <Link className="max-md:flex max-md:min-h-[44px] max-md:w-full max-md:items-center max-md:justify-center max-md:text-[0.9rem]" to={more.to}>{more.label}</Link>
        </div>
      </div>
    </div>
  )
}

export function Home() {
  const featured = PRODUCTS.filter((p) => FEATURED.includes(p.slug))

  return (
    <>
      <section className="pt-[clamp(0.75rem,2vh,1.75rem)] pb-[clamp(3rem,6vw,5rem)]">
        <div className="wrap">
          <h1 className="mb-[clamp(0.75rem,2.2vh,1.75rem)] text-[clamp(2.2rem,min(4.8vw,8vh),4.1rem)] max-md:text-[clamp(1.45rem,7vw,2rem)]">
            Respirar bien lo cambia todo
          </h1>
          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-5 max-md:grid-cols-[minmax(0,1fr)] max-md:gap-3 max-md:[@media(max-height:680px)]:gap-2">
            <Door
              area="clinica"
              media={<img className="size-full object-cover object-[50%_35%]" src="/img/consulta-pediatrica.webp" alt="Consulta de la clínica con libélulas y la palabra Respira en la pared" />}
              name="Clínica Respira Conmigo"
              text="Fisioterapia respiratoria en Tenerife para bebés, niños y adultos. Más de 20 años de experiencia profesional."
              action={{ to: contactPath('clinica'), label: 'Pedir cita' }}
              more={{ to: '/respira-conmigo', label: 'Ver la clínica y sus áreas' }}
            />
            <Door
              area="medicaer"
              media={<ProductStage className="size-full !rounded-none !p-2 [&_img]:scale-100" slugs={['mascarilla-dreamwear-nasal', 'dreamstation-2-autocpap', 'pari-lc-sprint-sinus-year-pack']} />}
              name="MedicAer Canarias"
              text="Sueño, CPAP, dispositivos y soluciones respiratorias con asesoramiento."
              action={{ to: '/medicaer', label: 'Conocer MedicAer' }}
              more={{ to: '/medicaer/catalogo', label: 'Ver el catálogo' }}
            />
          </div>
          <p className="mt-8 mb-0 max-w-[68ch] text-[1.14rem] text-muted">
            En Tenerife, dos áreas especializadas para acompañarte en el cuidado de tu respiración.
            En Clínica Respira Conmigo valoramos, tratamos y entrenamos de forma individualizada. En
            MedicAer Canarias te orientamos en terapia del sueño y dispositivos respiratorios.
          </p>
        </div>
      </section>

      <section className="section-y bg-[#f4eff8]">
        <div className="wrap">
          <h2>Respirar es mucho más que mover aire</h2>
          <p className="text-[1.14rem]">
            La valoración permite comprender qué ocurre, establecer objetivos y decidir qué puede
            aportar realmente la fisioterapia respiratoria.
          </p>
          <div className="mt-10">
            <div className="breath-draw max-md:hidden">
              <BreathLine className="h-[clamp(90px,13vw,170px)]" />
            </div>
            <ul role="list" className="m-0 grid grid-cols-[repeat(4,minmax(0,1fr))] font-display text-[clamp(1.5rem,3.2vw,2.7rem)] text-purple-deep max-md:grid-cols-[minmax(0,1fr)] max-md:border-l-[3px] max-md:border-purple max-md:pl-5 max-md:text-[1.9rem]">
              {METHOD.map((verb) => <li key={verb} className="pt-3 max-md:py-1">{verb}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y" data-area="clinica">
        <div className="wrap grid grid-cols-[1fr_1.25fr] items-start gap-[clamp(2rem,6vw,5rem)] max-md:grid-cols-[minmax(0,1fr)]">
          <div className="sticky top-6 max-md:static">
            <h2>Áreas de atención</h2>
            <Photo src="/img/sala-pediatria.webp" alt="Sala pediátrica con pelotas de colores y juguetes" className="mt-6 aspect-4/5 max-md:aspect-video" />
          </div>
          <Rows items={CLINIC_AREAS} />
        </div>
      </section>

      <section className="on-dark bg-accent-deep" data-area="clinica">
        <div className="grid grid-cols-[1fr_1fr] max-md:grid-cols-[minmax(0,1fr)]">
          <img className="size-full min-h-[300px] object-cover" src="/img/gimnasio-readaptacion.webp" alt="Gimnasio de readaptación de la clínica" loading="lazy" />
          <div className="section-y px-[clamp(1.25rem,5vw,5rem)]">
            <h2>Ejercicio adaptado y monitorizado</h2>
            <p>Programas individualizados, progresivos y monitorizados. Cuando proceda, controlamos:</p>
            <ul role="list" className="my-6 flex flex-wrap gap-2">
              {MONITORED.map((item) => <li key={item} className="rounded-[999px] border border-white/40 px-4 py-[0.35rem]">{item}</li>)}
            </ul>
            <blockquote className="m-0 mb-7 max-w-[30ch] font-display text-[clamp(1.4rem,2.4vw,1.95rem)] leading-[1.35]">
              No se trata solo de hacer ejercicio. Se trata de saber qué ejercicio necesita cada
              persona, cuánto y cómo progresarlo.
            </blockquote>
            <Link className="button" to="/ejercicio-adaptado">Ver programas de ejercicio</Link>
          </div>
        </div>
      </section>

      <section className="section-y" data-area="clinica">
        <div className={`wrap ${split} grid-cols-[1fr_1.1fr]`}>
          <Photo src="/img/isabel-zaldua.webp" alt="Isabel Zaldúa Ponce en la clínica" className="aspect-square object-[82%_50%]" />
          <div>
            <h2>Más de 20 años dedicados a la Fisioterapia Respiratoria</h2>
            <p className="mt-6 mb-1 font-display text-[1.6rem] text-accent-deep">Isabel Zaldúa Ponce</p>
            <p>Enfermera y fisioterapeuta respiratoria. Directora de Clínica Respira Conmigo.</p>
            <p>
              Tutora de prácticas clínicas del Grado en Fisioterapia de la Universidad Europea de
              Canarias, con trayectoria docente previa y Beca SEPAR Solidaria 2014.
            </p>
            <Ctas items={[{ label: 'Pedir cita', contact: 'clinica' }, { label: 'Conocer mi trayectoria', to: '/isabel-zaldua' }]} />
          </div>
        </div>
      </section>

      <section className="section-y bg-mist" data-area="clinica">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <h2>Una clínica pensada para cuidar la respiración</h2>
              <p className="m-0 text-[1.14rem]">Primero valoramos. Después decidimos qué necesitamos.</p>
            </div>
            <Link className="button button--ghost" to="/la-clinica">Conocer la clínica</Link>
          </div>
          <ul role="list" className="m-0 grid grid-cols-[repeat(3,minmax(0,1fr))] auto-rows-[clamp(190px,21vw,270px)] gap-3 max-md:grid-cols-[repeat(2,minmax(0,1fr))] max-md:auto-rows-[170px]">
            {ROOMS.map((room) => (
              <li key={room.photo} className={`relative overflow-hidden rounded-[28px_6px] ${room.cell}`}>
                <img className="size-full object-cover" src={`/img/${room.photo}.webp`} alt={room.alt} loading="lazy" />
                <span className="absolute bottom-3 left-3 mr-3 rounded-[16px] bg-white px-3 py-1 text-[0.9rem] leading-[1.35] font-bold text-accent-deep">{room.label}</span>
              </li>
            ))}
          </ul>
          <div className="wing mt-3 grid grid-cols-[1fr_1.1fr] items-center gap-x-12 gap-y-4 bg-white p-[clamp(1.5rem,4vw,3rem)] max-md:grid-cols-[minmax(0,1fr)]">
            <h2 className="m-0 text-[clamp(1.5rem,2.6vw,2.1rem)]">Fotobiomodulación, una herramienta complementaria</h2>
            <div>
              <p className="text-[1.08rem]">Un recurso terapéutico que se selecciona tras la valoración, en casos concretos.</p>
              <Link className="button button--ghost" to="/fotobiomodulacion">Cuándo puede indicarse</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-mist" data-area="medicaer">
        <div className="wrap">
          <img className="mb-5 w-[200px] mix-blend-multiply" src="/img/logo-medicaer.png" alt="MedicAer" width="640" height="187" loading="lazy" />
          <h2>Sueño, CPAP y soluciones respiratorias</h2>
          <div className="mt-8">
            <Tiles items={MEDICAER_LINKS} />
          </div>
          <Ctas items={[{ label: 'Conocer MedicAer', to: '/medicaer' }]} />
        </div>
      </section>

      <section className="section-y" data-area="medicaer">
        <div className="wrap">
          <h2>Catálogo MedicAer</h2>
          <p>
            {PRODUCTS.length} productos en {Object.keys(GROUPS).length} categorías, para consultar.
            No vendemos en línea: te orientamos antes de elegir.
          </p>
          <ProductGrid products={featured} four />
          <Ctas
            items={[
              { label: 'Ver todo el catálogo', to: '/medicaer/catalogo' },
              { label: 'Solicitar información', contact: 'medicaer', topic: 'Información del catálogo' },
              { label: 'Necesito asesoramiento', contact: 'medicaer', topic: 'Necesito asesoramiento' },
            ]}
          />
        </div>
      </section>

      <section className="section-y bg-[#f4eff8]" data-area="clinica">
        <div className="wrap">
          <h2>Cómo empezamos</h2>
          <div className="mt-10"><Steps /></div>
          <Ctas items={[{ label: 'Pedir cita', contact: 'clinica' }]} />
        </div>
      </section>

      <section className="section-y" data-area="clinica">
        <div className="wrap grid grid-cols-[1fr_1.25fr] items-start gap-[clamp(2rem,6vw,5rem)] max-md:grid-cols-[minmax(0,1fr)]">
          <h2>Recursos para cuidar tu respiración</h2>
          <ul role="list" className="m-0 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-8 max-sm:grid-cols-[minmax(0,1fr)]">
            {TOPICS.map((topic) => (
              <li key={topic} className="border-b border-line">
                <Link className="block py-4 font-display text-[1.35rem] leading-[1.25] no-underline hover:underline" to="/recursos">{topic}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
