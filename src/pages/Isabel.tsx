import { PageHead } from '../components/PageHead'
import { ArticleSection, BulletList } from '../components/blocks'
import { Closing, Ctas } from '../components/ui'

const AREAS = ['Fisioterapia respiratoria pediátrica', 'Enfermedades respiratorias crónicas', 'Bronquiectasias y manejo de secreciones', 'Valoración y entrenamiento de musculatura respiratoria', 'Vía aérea superior', 'Prehabilitación y recuperación tras cirugía', 'Ejercicio respiratorio y readaptación física', 'Pacientes con necesidades respiratorias complejas']

const FORMATION = [
  { year: '1988', text: 'Diplomada en Enfermería, Universidad de Navarra' },
  { year: '1992', text: 'Diplomada en Fisioterapia, Escuela Mexicana de Rehabilitación ISSSTE' },
  { year: '2001', text: 'Postgrado en Fisioterapia Respiratoria, Universidad de La Coruña' },
]

export function Isabel() {
  return (
    <>
      <PageHead
        area="clinica"
        title="Isabel Zaldúa Ponce"
        lead="Enfermera y fisioterapeuta respiratoria, directora de Clínica Respira Conmigo. Mi trayectoria integra atención a bebés, niños y adultos, formación de profesionales sanitarios y docencia. Soy tutora de prácticas clínicas del Grado en Fisioterapia de la Universidad Europea de Canarias y beneficiaria de la Beca SEPAR Solidaria 2014, con participación docente en Nicaragua. Mi forma de trabajar parte de la valoración, la individualización y la reevaluación."
        photo={{ src: '/img/isabel-zaldua.webp', alt: 'Isabel Zaldúa Ponce, con uniforme y fonendoscopio, junto al logotipo de la clínica' }}
      >
        <Ctas items={[{ label: 'Pedir cita', contact: 'clinica' }]} />
      </PageHead>

      <div>
        <ArticleSection title="Trayectoria y áreas clínicas">
          <p className="mb-4 font-display text-[1.4rem] leading-[1.35] text-accent-deep">Más de 20 años dedicados al cuidado respiratorio.</p>
          <BulletList items={AREAS} columns />
        </ArticleSection>
        <ArticleSection title="Formación">
          <ol role="list" className="mb-5">
            {FORMATION.map((f) => (
              <li key={f.year} className="relative grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-3 py-3 pl-8 before:absolute before:top-1/2 before:left-0 before:z-1 before:size-3 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-accent before:bg-white before:content-[''] after:absolute after:inset-y-0 after:left-[calc(0.375rem-1px)] after:w-0.5 after:bg-accent/30 after:content-[''] first:after:top-1/2 last:after:bottom-1/2">
                <span className="text-[1.2rem] font-bold tabular-nums text-accent-deep">{f.year}</span>
                <span>{f.text}</span>
              </li>
            ))}
          </ol>
          <p className="pl-[7.25rem]">Colegiada n.º 59.</p>
        </ArticleSection>
        <ArticleSection title="Docencia" text="Participación en actividades docentes dirigidas a profesionales sanitarios en el Servicio Canario de la Salud, Atención Primaria, el Colegio Profesional de Fisioterapeutas y ESSSCAN. Actualmente es tutora de prácticas clínicas del Grado en Fisioterapia de la Universidad Europea de Canarias." />
        <ArticleSection title="Beca SEPAR Solidaria" text="En 2014 fue beneficiaria de una Beca SEPAR Solidaria y participó en Nicaragua como docente de médicos, enfermeros y fisioterapeutas." />
        <ArticleSection title="Forma de trabajar" text="No todas las personas necesitan las mismas técnicas ni el mismo número de sesiones. El primer paso es valorar, establecer objetivos y decidir qué puede aportar la fisioterapia respiratoria. En algunos casos será tratamiento específico; en otros, ejercicio, entrenamiento, educación, seguimiento o derivación. La tecnología puede ayudar, pero no sustituye el razonamiento clínico." />
      </div>

      <Closing items={[{ label: 'Pedir cita', contact: 'clinica' }]} />
    </>
  )
}
