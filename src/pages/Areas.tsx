import { Link } from 'react-router'
import { PageHead } from '../components/PageHead'
import { ArticleSection, ProductStage, Rows, Tiles } from '../components/blocks'
import { groupPath } from '../components/links'
import { Closing, Ctas, Photo } from '../components/ui'
import { CLINIC_AREAS, PAGES, type ContentPage } from '../content/pages'
import { GROUPS, PRODUCTS } from '../content/catalog'
import { Steps } from '../components/Steps'
import { tapLink } from '../components/styles'

const EXTRA = ['/fisioterapia-respiratoria-tenerife', '/ejercicio-adaptado', '/fotobiomodulacion']

const pageItem = (p: ContentPage) => ({ to: p.path, label: p.nav, text: `${p.title}.` })

export function Clinica() {
  const extra = PAGES.filter((p) => EXTRA.includes(p.path)).map(pageItem)
  return (
    <>
      <PageHead
        title="Clínica Respira Conmigo"
        lead="Fisioterapia respiratoria en Tenerife para bebés, niños y adultos. Valoramos, tratamos, entrenamos y reevaluamos de forma individualizada."
        photo={{ src: '/img/consulta-pediatrica.webp', alt: 'Consulta pediátrica de la clínica, con libélulas pintadas en la pared' }}
      >
        <Ctas items={[{ label: 'Pedir cita', contact: 'clinica' }, { label: 'Conocer a Isabel Zaldúa', to: '/isabel-zaldua' }]} />
      </PageHead>

      <section className="section-y">
        <div className="wrap grid grid-cols-[1fr_1.6fr] items-start gap-x-12 max-md:grid-cols-[minmax(0,1fr)]">
          <div className="sticky top-6 max-md:static">
            <h2>Áreas de atención</h2>
            <Photo src="/img/sala-tratamiento.webp" alt="Sala de tratamiento con camilla y equipos" className="mt-6 aspect-4/5 max-md:hidden" />
          </div>
          <Rows items={[...CLINIC_AREAS, ...extra]} />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <h2>Cómo empezamos</h2>
          <div className="mt-10"><Steps /></div>
          <Ctas items={[{ label: 'Pedir cita', contact: 'clinica' }]} />
        </div>
      </section>
    </>
  )
}

const COVERS: Record<string, string> = {
  equipos: 'dreamstation-auto-cpap-go-viaje',
  mascarillas: 'mascarilla-dreamwear-nasal',
  recambios: 'filtros-polen-ultrafino-6-unidades',
  entrenamiento: 'power-breathe-medic-plus',
  secreciones: 'shaker-classic',
  nasal: 'pari-lc-sprint-sinus-year-pack',
  camaras: 'vortex-con-mascarilla-de-bebe-rana-2-anos',
  oxigenoterapia: 'pulsioximetro-cms-50n',
  otros: 'probactis-strep',
}

export function Medicaer() {
  const services = PAGES.filter((p) => p.area === 'medicaer').map(pageItem)
  return (
    <>
      <PageHead
        title="Sueño, CPAP y soluciones respiratorias"
        lead="Te orientamos en la elección, adaptación y cuidado de equipos y accesorios respiratorios. Disponemos de servicios de asesoramiento, alquiler de AutoCPAP, mascarillas, recambios y dispositivos de entrenamiento y manejo de secreciones. La selección se realiza según tus necesidades y, cuando corresponda, la prescripción médica."
        aside={<ProductStage className="aspect-4/3" slugs={['mascarilla-dreamwear-nasal', 'dreamstation-2-autocpap', 'power-breathe-medic-plus']} />}
      >
        <Ctas items={[{ label: 'Solicitar asesoramiento', contact: 'medicaer' }, { label: 'Ver catálogo', to: '/medicaer/catalogo' }]} />
      </PageHead>

      <section className="section-y">
        <div className="wrap">
          <h2>En qué podemos ayudarte</h2>
          <div className="mt-8"><Tiles items={services} /></div>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <h2>Catálogo por categorías</h2>
          <ul role="list" className="mt-8 mb-0 grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3">
            {Object.entries(GROUPS).map(([id, label]) => {
              const image = PRODUCTS.find((p) => p.slug === COVERS[id])?.images[0]
              return (
                <li key={id}>
                  <Link to={groupPath(id)} className="flex h-full items-center gap-4 rounded-[24px_4px] border border-line bg-white p-3 pr-5 leading-[1.3] font-bold text-ink no-underline hover:border-accent hover:text-accent-deep">
                    {image && <img className="size-[76px] flex-none object-contain" src={image} alt="" width="76" height="76" loading="lazy" />}
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <Closing items={[{ label: 'Solicitar asesoramiento', contact: 'medicaer' }]} />
    </>
  )
}

const ROOMS = [
  { title: 'Valoración respiratoria', text: 'Exploración, auscultación, PIM y PEM y valoración funcional.', photo: 'consulta-respira', alt: 'Consulta de la clínica con la palabra Respira en la pared' },
  { title: 'Tratamiento individual', text: 'Salas para técnicas respiratorias y abordajes específicos.', photo: 'sala-tratamiento', alt: 'Sala de tratamiento con camilla y equipos' },
  { title: 'Ejercicio y readaptación', text: 'Gimnasio para fuerza, resistencia y ejercicio adaptado y monitorizado.', photo: 'gimnasio-readaptacion', alt: 'Cinta de andar y espaldera en el gimnasio' },
  { title: 'Pediatría', text: 'Espacios y juego para trabajar de forma adaptada con bebés y niños.', photo: 'sala-pediatria', alt: 'Sala pediátrica con pelotas y juguetes' },
]

export function Instalaciones() {
  return (
    <>
      <PageHead
        title="Un espacio dedicado a la respiración"
        lead="Contamos con espacios para valoración, tratamiento individual, atención pediátrica y ejercicio adaptado. Utilizamos tecnología de evaluación y entrenamiento como apoyo al razonamiento clínico. Primero valoramos; después decidimos qué necesitas."
        photo={{ src: '/img/sala-ejercicio.webp', alt: 'Sala de ejercicio con bicicleta, pelotas terapéuticas y espejo' }}
      >
        <Ctas items={[{ label: 'Pedir cita', contact: 'clinica' }]} />
      </PageHead>

      <div className="wrap section-y grid gap-[clamp(2.5rem,6vw,5rem)]">
        {ROOMS.map((r) => (
          <section key={r.title} className="group grid grid-cols-[repeat(12,minmax(0,1fr))] items-center gap-x-8 gap-y-4 max-md:grid-cols-[minmax(0,1fr)]">
            <div className="col-span-8 group-even:order-2 max-md:col-span-1 max-md:group-even:order-none">
              <Photo src={`/img/${r.photo}.webp`} alt={r.alt} className="aspect-3/2" />
            </div>
            <div className="col-span-4 max-md:col-span-1">
              <h2 className="text-[clamp(1.5rem,2.6vw,2.1rem)]">{r.title}</h2>
              <p className="m-0 text-[1.08rem]">{r.text}</p>
            </div>
          </section>
        ))}
      </div>

      <div className="bg-mist">
        <ArticleSection
          title="Tecnología, según para qué sirve"
          items={[
            'Medir la saturación y el pulso: pulsioxímetros',
            'Medir flujos y volúmenes: espirometría',
            'Medir la fuerza respiratoria: medidores de PIM y PEM',
            'Ayudar a movilizar secreciones: oscilación de alta frecuencia',
            'Apoyar la ventilación: equipos de CPAP y AutoCPAP',
          ]}
        />
      </div>
      <div>
        <ArticleSection title="Accesibilidad y cómo llegar">
          <p>Espacios sin barreras arquitectónicas y una plaza de aparcamiento reservada para pacientes. Hay paradas de autobús y tranvía a menos de 5 minutos.</p>
          <p><Link className={tapLink} to="/contacto">Ver dirección y horario</Link></p>
        </ArticleSection>
      </div>

      <Closing items={[{ label: 'Pedir cita', contact: 'clinica' }]} />
    </>
  )
}
