import { PageHead } from '../components/PageHead'
import { Ctas } from '../components/ui'
import { ArticleSection } from '../components/blocks'
import { article, message } from '../components/styles'

const BLOCKS = [
  {
    title: 'Trayectoria y áreas clínicas',
    items: ['Fisioterapia respiratoria pediátrica', 'Enfermedades respiratorias crónicas', 'Bronquiectasias y manejo de secreciones', 'Valoración y entrenamiento de musculatura respiratoria', 'Vía aérea superior', 'Prehabilitación y recuperación tras cirugía', 'Ejercicio respiratorio y readaptación física', 'Pacientes con necesidades respiratorias complejas'],
  },
  {
    title: 'Formación',
    items: ['Diplomada en Enfermería, Universidad de Navarra (1988)', 'Diplomada en Fisioterapia, Escuela Mexicana de Rehabilitación ISSSTE (1992)', 'Postgrado en Fisioterapia Respiratoria, Universidad de La Coruña (2001)', 'Colegiada n.º 59'],
  },
  {
    title: 'Docencia',
    text: 'Participación en actividades docentes dirigidas a profesionales sanitarios en el Servicio Canario de la Salud, Atención Primaria, el Colegio Profesional de Fisioterapeutas y ESSSCAN. Actualmente es tutora de prácticas clínicas del Grado en Fisioterapia de la Universidad Europea de Canarias.',
  },
  {
    title: 'Beca SEPAR Solidaria',
    text: 'En 2014 fue beneficiaria de una Beca SEPAR Solidaria y participó en Nicaragua como docente de médicos, enfermeros y fisioterapeutas.',
  },
  {
    title: 'Forma de trabajar',
    text: 'No todas las personas necesitan las mismas técnicas ni el mismo número de sesiones. El primer paso es valorar, establecer objetivos y decidir qué puede aportar la fisioterapia respiratoria. En algunos casos será tratamiento específico; en otros, ejercicio, entrenamiento, educación, seguimiento o derivación. La tecnología puede ayudar, pero no sustituye el razonamiento clínico.',
  },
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
      <div className={article}>
        <p className={message}>Más de 20 años dedicados al cuidado respiratorio.</p>
        {BLOCKS.map((b) => (
          <ArticleSection key={b.title} {...b} />
        ))}
      </div>
    </>
  )
}
