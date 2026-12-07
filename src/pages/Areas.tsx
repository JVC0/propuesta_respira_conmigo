import { Link } from 'react-router'
import { PageHead } from '../components/PageHead'
import { ArticleSection, IndexList, PillLinks } from '../components/blocks'
import { contactPath, groupPath } from '../components/links'
import { Ctas, Photo } from '../components/ui'
import { CLINIC_AREAS, PAGES, type ContentPage } from '../content/pages'
import { GROUPS } from '../content/catalog'
import { Steps } from '../components/Steps'
import { article } from '../components/styles'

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
        <div className="wrap">
          <h2>Áreas de atención</h2>
          <IndexList items={[...CLINIC_AREAS, ...extra]} />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <h2>Cómo empezamos</h2>
          <Steps />
          <Link className="button" to={contactPath('clinica')}>Solicitar valoración</Link>
        </div>
      </section>
    </>
  )
}

export function Medicaer() {
  const services = PAGES.filter((p) => p.area === 'medicaer').map(pageItem)
  return (
    <>
      <PageHead
        title="Sueño, CPAP y soluciones respiratorias"
        lead="Te orientamos en la elección, adaptación y cuidado de equipos y accesorios respiratorios. Disponemos de servicios de asesoramiento, alquiler de AutoCPAP, mascarillas, recambios y dispositivos de entrenamiento y manejo de secreciones. La selección se realiza según tus necesidades y, cuando corresponda, la prescripción médica."
      >
        <Ctas items={[{ label: 'Solicitar asesoramiento', contact: 'medicaer' }, { label: 'Ver catálogo', to: '/medicaer/catalogo' }]} />
      </PageHead>

      <section className="section-y">
        <div className="wrap">
          <h2>En qué podemos ayudarte</h2>
          <IndexList items={services} />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="wrap">
          <h2>Catálogo por categorías</h2>
          <PillLinks items={Object.entries(GROUPS).map(([id, label]) => ({ to: groupPath(id), label }))} />
        </div>
      </section>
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
        photo={{ src: '/img/recepcion.webp', alt: 'Recepción de la clínica con una orquídea y un mensaje en la pared' }}
      >
        <Ctas items={[{ label: 'Pedir cita', contact: 'clinica' }]} />
      </PageHead>

      <div className="wrap grid grid-cols-[1fr_1fr] gap-x-6 gap-y-10 py-10 [&_h2]:mt-4 [&_h2]:mb-[0.3rem] [&_h2]:text-[1.4rem] max-md:grid-cols-[minmax(0,1fr)]">
        {ROOMS.map((r) => (
          <section key={r.title}>
            <Photo src={`/img/${r.photo}.webp`} alt={r.alt} />
            <h2>{r.title}</h2>
            <p>{r.text}</p>
          </section>
        ))}
      </div>

      <div className={article}>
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
        <ArticleSection title="Accesibilidad y cómo llegar">
          <p>Espacios sin barreras arquitectónicas y una plaza de aparcamiento reservada para pacientes. Hay paradas de autobús y tranvía a menos de 5 minutos.</p>
          <p><Link to="/contacto">Ver dirección y horario</Link></p>
        </ArticleSection>
      </div>
    </>
  )
}
