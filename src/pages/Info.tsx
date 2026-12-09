import { Link } from 'react-router'
import { SITE } from '../config'
import { PageHead } from '../components/PageHead'
import { ArticleSection } from '../components/blocks'
import { contactPath } from '../components/links'
import { Ctas } from '../components/ui'
import { tapLink } from '../components/styles'

const FAQS = [
  ['¿Necesito derivación médica?', 'No siempre. Depende del motivo de consulta y de la situación clínica. Si durante la valoración detectamos que es necesaria una valoración médica o de otro profesional, lo indicaremos.'],
  ['¿Qué ocurre en la primera valoración?', 'Revisamos síntomas, antecedentes, tratamientos y necesidades. Según el caso podemos valorar patrón respiratorio, auscultación, saturación, tos, musculatura respiratoria, tolerancia al esfuerzo y capacidad funcional.'],
  ['¿La fisioterapia respiratoria es solo para enfermedad pulmonar?', 'No. También puede estar indicada en vía aérea superior, debilidad muscular respiratoria, cirugía, desacondicionamiento o dificultades relacionadas con el ejercicio.'],
  ['¿Se puede hacer fisioterapia respiratoria en bebés?', 'Sí, cuando existe indicación. La valoración y las técnicas se adaptan a la edad y al momento clínico.'],
  ['¿Qué son PIM y PEM?', 'Medidas de fuerza inspiratoria y espiratoria que ayudan a valorar si existe debilidad y si puede estar indicado un entrenamiento específico.'],
  ['¿Cuántas sesiones necesitaré?', 'No existe un número estándar. Depende del problema, los objetivos y la respuesta al tratamiento. Tras la valoración podemos orientar la frecuencia más adecuada.'],
  ['¿El ejercicio está controlado?', 'Cuando se incorpora ejercicio terapéutico o readaptación, se adapta a cada persona y puede monitorizarse mediante saturación, frecuencia cardiaca, disnea, fatiga y respuesta al esfuerzo.'],
  ['¿Puedo comprar directamente un dispositivo de MedicAer?', 'El catálogo permite consultar productos y disponibilidad. Cuando el dispositivo requiere orientación o adaptación, se recomienda solicitar asesoramiento antes de elegir.'],
]

export function Faq() {
  return (
    <>
      <PageHead title="Preguntas frecuentes" />
      <div className="wrap section-y max-w-[860px]">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group border-t border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-display text-[clamp(1.2rem,2.2vw,1.55rem)] leading-[1.3] text-accent-deep [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden="true" className="relative size-5 flex-none before:absolute before:top-[9px] before:left-0 before:h-[2px] before:w-5 before:bg-accent before:content-[''] after:absolute after:top-0 after:left-[9px] after:h-5 after:w-[2px] after:bg-accent after:content-[''] group-open:after:hidden" />
            </summary>
            <p className="mt-0 mb-6">{a}</p>
          </details>
        ))}
        <p className="border-t border-line pt-6"><Link className={tapLink} to={contactPath('clinica')}>¿Otra duda? Escríbenos</Link></p>
      </div>
    </>
  )
}

const PLANNED = [
  'Vía aérea superior y sueño',
  'Rinitis, congestión nasal y CPAP: por qué la nariz importa',
  'Lavado nasal: cuándo puede ayudar y cómo hacerlo correctamente',
  'Sinusitis y fisioterapia respiratoria: qué puede aportar',
  'Respiración nasal y apnea del sueño',
  'Técnicas de aclaramiento en bronquiectasias',
  'Qué son PIM y PEM',
  'Entrenamiento muscular respiratorio: cuándo tiene sentido',
  'Fisioterapia respiratoria en bebés',
  'Prehabilitación antes de cirugía torácica o abdominal',
]

const PUBLISHED = [
  ['La fisioterapia respiratoria, ¿qué es?', 'la-fisioterapia-respiratoria-que-es'],
  ['¿Qué es la bronquiolitis?', 'que-es-la-bronquiolitis'],
  ['Atelectasia y fisioterapia respiratoria', 'atelectasia-y-fisioterapia-respiratoria'],
  ['La displasia broncopulmonar', 'la-displasia-broncopulmonar'],
  ['El cambio climático y las alergias', 'el-cambio-climatico-y-las-alergias'],
  ['Beca SEPAR Solidaria 2014', 'beca-separ-solidaria-2014'],
]

export function Resources() {
  return (
    <>
      <PageHead title="Recursos para cuidar tu respiración" lead="Artículos educativos sobre pediatría, vía aérea superior, bronquiectasias, musculatura respiratoria y ejercicio, cirugía y sueño." />
      <div>
        <ArticleSection title="Artículos publicados">
          <ul role="list" className="m-0">
            {PUBLISHED.map(([title, slug]) => (
              <li key={slug} className="border-b border-line">
                <a className="block py-4 font-display text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.3] no-underline hover:underline" href={`https://respiraconmigo.com/${slug}/`}>{title}</a>
              </li>
            ))}
          </ul>
        </ArticleSection>
        <ArticleSection title="En preparación" items={PLANNED} />
      </div>
    </>
  )
}

const LEGAL = {
  'aviso-legal': { title: 'Aviso legal', current: 'https://respiraconmigo.com/aviso-legal/' },
  privacidad: { title: 'Política de privacidad', current: 'https://respiraconmigo.com/politica-de-privacidad/' },
  cookies: { title: 'Política de cookies', current: 'https://respiraconmigo.com/politica-de-cookies-ue/' },
}

export function Legal({ page }: { page: keyof typeof LEGAL }) {
  const { title, current } = LEGAL[page]
  return (
    <>
      <PageHead title={title} />
      <div className="wrap section-y max-w-[820px]">
        <p>
          Responsable: {SITE.company}, NIF {SITE.nif}. {SITE.street}, {SITE.postalCode} {SITE.city}. Teléfono{' '}
          {SITE.phone}. Correo {SITE.emailMedicaer}.
        </p>
        <p>El texto actualizado está pendiente de revisión legal. Mientras tanto, puedes consultar la <a href={current}>versión vigente</a>.</p>
      </div>
    </>
  )
}

export function NotFound() {
  return (
    <PageHead title="No encontramos esa página">
      <Ctas items={[{ label: 'Ir al inicio', to: '/' }, { label: 'Ver el catálogo', to: '/medicaer/catalogo' }]} />
    </PageHead>
  )
}
