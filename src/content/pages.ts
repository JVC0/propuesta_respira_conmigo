// Textos del plan maestro. Las entradillas son los textos definitivos del
// apartado 25; las secciones desarrollan los apartados 5 a 14.

export type Area = 'clinica' | 'medicaer' | 'comun'

export type Section = {
  title: string
  text?: string
  items?: string[]
  links?: { label: string; to: string }[]
}

export type Cta =
  | { label: string; contact: Area; topic?: string }
  | { label: string; to: string }

export type ContentPage = {
  path: string
  area: Area
  /** Nombre corto para menús y migas. */
  nav: string
  seoTitle: string
  title: string
  lead: string
  message?: string
  cta: Cta[]
  photo?: { src: string; alt: string }
  sections: Section[]
}

const photo = (name: string, alt: string) => ({ src: `/img/${name}.webp`, alt })

export const CLINIC_AREAS = [
  { to: '/pediatria', label: 'Pediatría', text: 'Bebés, niños y adolescentes, con valoración y técnicas adaptadas a su edad.' },
  { to: '/adultos', label: 'Adultos', text: 'EPOC, asma, secuelas de hospitalización, disnea y desacondicionamiento.' },
  { to: '/bronquiectasias', label: 'Bronquiectasias', text: 'Manejo de secreciones, ejercicio y autonomía.' },
  { to: '/via-aerea-superior', label: 'Vía aérea superior', text: 'Respiración nasal, rinitis, sinusitis y secreciones persistentes.' },
  { to: '/musculatura-respiratoria', label: 'Musculatura respiratoria', text: 'Medición de PIM y PEM y entrenamiento con cargas individualizadas.' },
  { to: '/prehabilitacion', label: 'Prehabilitación y recuperación', text: 'Antes y después de una cirugía y durante procesos oncológicos.' },
]

const assess = (label = 'Solicitar valoración'): Cta[] => [{ label, contact: 'clinica' }]

export const PAGES: ContentPage[] = [
  {
    path: '/fisioterapia-respiratoria-tenerife',
    area: 'clinica',
    nav: 'Fisioterapia Respiratoria',
    seoTitle: 'Fisioterapia respiratoria en Tenerife | Clínica Respira Conmigo',
    title: 'Valoramos antes de tratar',
    lead: 'La fisioterapia respiratoria puede ayudarte a manejar secreciones, mejorar la movilidad torácica, entrenar la musculatura respiratoria y recuperar capacidad funcional. La primera consulta permite conocer tus síntomas, antecedentes y objetivos. Según tus necesidades, valoramos el patrón respiratorio, la tos, la fuerza muscular y la tolerancia al esfuerzo. Diseñamos un plan individualizado y reevaluamos su evolución.',
    cta: assess(),
    photo: photo('sala-tratamiento', 'Sala de tratamiento individual de la Clínica Respira Conmigo, con camilla y equipos'),
    sections: [
      {
        title: 'Qué es y a quién puede ayudar',
        text: 'La fisioterapia respiratoria es una especialidad de la fisioterapia que se ocupa del aparato respiratorio. Puede estar indicada en bebés, niños y adultos con enfermedad pulmonar, problemas de vía aérea superior, debilidad de la musculatura respiratoria, cirugía, desacondicionamiento o dificultades relacionadas con el ejercicio. En una clínica especializada, con más de 20 años de experiencia profesional.',
      },
      {
        title: 'Qué incluye una valoración respiratoria',
        items: ['Síntomas, antecedentes y tratamientos', 'Patrón respiratorio y auscultación', 'Saturación de oxígeno', 'Tos y secreciones', 'Fuerza de la musculatura respiratoria', 'Tolerancia al esfuerzo y capacidad funcional'],
      },
      {
        title: 'Cómo trabajamos',
        items: ['Valorar qué ocurre y fijar objetivos', 'Tratar con las técnicas indicadas', 'Entrenar cuando aporta', 'Reevaluar y ajustar el plan'],
      },
      { title: 'Áreas de atención', links: CLINIC_AREAS },
    ],
  },
  {
    path: '/pediatria',
    area: 'clinica',
    nav: 'Pediatría',
    seoTitle: 'Fisioterapia respiratoria pediátrica en Tenerife',
    title: 'Cada niño necesita una atención diferente',
    lead: 'Atendemos a bebés, niños y adolescentes con necesidades respiratorias, desde dificultades de manejo de secreciones hasta enfermedades crónicas y secuelas de la prematuridad. Adaptamos la valoración y las técnicas a la edad y situación clínica. Enseñamos a las familias medidas de cuidado respiratorio y cuándo consultar. No todos los catarros requieren fisioterapia.',
    message: 'Cada niño respira de una forma diferente.',
    cta: assess('Pedir cita pediátrica'),
    photo: photo('sala-pediatria', 'Sala pediátrica con pelotas de colores y juguetes'),
    sections: [
      {
        title: 'Cuándo puede ser útil',
        items: ['Procesos respiratorios recurrentes', 'Secreciones y tos poco eficaz', 'Bronquiectasias y fibrosis quística', 'Enfermedades neuromusculares', 'Prematuridad', 'Problemas de vía aérea superior'],
      },
      {
        title: 'Valoración adaptada',
        items: ['Patrón, frecuencia y trabajo respiratorio', 'Auscultación y saturación', 'Tos y esfuerzo', 'PIM y PEM cuando proceda'],
      },
      {
        title: 'Tratamiento y educación familiar',
        items: ['Técnicas adaptadas a la edad', 'Higiene nasal', 'Dispositivos cuando estén indicados', 'Nebulización y aerosolterapia', 'Ejercicio en niños mayores', 'Educación a la familia'],
        text: 'No todos los niños con mocos o catarros necesitan tratamiento.',
      },
    ],
  },
  {
    path: '/adultos',
    area: 'clinica',
    nav: 'Adultos',
    seoTitle: 'Fisioterapia respiratoria para adultos en Tenerife',
    title: 'Recupera capacidad para tu día a día',
    lead: 'Atendemos a personas con EPOC, asma, bronquiectasias, enfermedad intersticial, patología neuromuscular y secuelas de hospitalización, entre otras situaciones. Trabajamos el control respiratorio, la movilidad, el manejo de secreciones y la capacidad física según la valoración.',
    message: 'Valorar para saber qué necesita cada persona.',
    cta: assess(),
    photo: photo('gimnasio-readaptacion', 'Gimnasio de readaptación con cinta de andar, espaldera y material de ejercicio'),
    sections: [
      {
        title: 'A quién atendemos',
        items: ['EPOC y asma', 'Bronquiectasias', 'Enfermedad pulmonar intersticial', 'Secuelas de neumonía u hospitalización', 'Cirugía', 'Enfermedad neuromuscular y debilidad respiratoria', 'Disnea y desacondicionamiento'],
      },
      {
        title: 'Tratamiento individual',
        items: ['Aclaramiento de secreciones y tos', 'Patrón respiratorio y expansión', 'Movilidad torácica', 'Musculatura respiratoria', 'Ejercicio', 'Autocuidado'],
      },
      {
        title: 'Ejercicio adaptado, progresivo y monitorizado',
        text: 'Cuando procede, controlamos saturación, frecuencia cardiaca, disnea, fatiga y tolerancia al esfuerzo.',
        links: [{ label: 'Ver programas de ejercicio', to: '/ejercicio-adaptado' }],
      },
    ],
  },
  {
    path: '/bronquiectasias',
    area: 'clinica',
    nav: 'Bronquiectasias',
    seoTitle: 'Bronquiectasias: fisioterapia respiratoria en Tenerife',
    title: 'Aprende a manejar tus secreciones',
    lead: 'Valoramos la tos, las secreciones, la disnea y la capacidad funcional. Enseñamos técnicas de aclaramiento adaptadas, con dispositivos OPEP cuando estén indicados, y pautas de ejercicio y entrenamiento respiratorio. El objetivo es favorecer la autonomía y el autocuidado.',
    message: 'Respirar mejor también implica manejar mejor las secreciones.',
    cta: assess('Pedir cita'),
    sections: [
      {
        title: 'Qué valoramos',
        items: ['Secreciones y tos', 'Patrón respiratorio y movilidad torácica', 'Disnea y esfuerzo', 'Fuerza respiratoria'],
      },
      {
        title: 'Técnicas de aclaramiento',
        items: ['Drenaje autógeno', 'ELTGOL', 'Ciclo activo', 'Espiraciones lentas', 'Huffing y tos dirigida', 'Dispositivos OPEP cuando estén indicados'],
      },
      {
        title: 'Autonomía',
        text: 'Combinamos ejercicio, entrenamiento de la musculatura y educación para que sepas manejar tu enfermedad sin depender de la clínica.',
      },
    ],
  },
  {
    path: '/via-aerea-superior',
    area: 'clinica',
    nav: 'Vía Aérea Superior',
    seoTitle: 'Vía aérea superior: rinitis y sinusitis | Tenerife',
    title: 'Cuidar la respiración nasal',
    lead: 'Valoramos dificultades de respiración nasal, secreciones persistentes y problemas asociados a rinitis o sinusitis. Enseñamos higiene nasal y control respiratorio; utilizamos nebulización y otras herramientas complementarias cuando proceda, en coordinación con el equipo médico.',
    message: 'La respiración empieza antes de llegar al pulmón.',
    cta: assess(),
    sections: [
      {
        title: 'Motivos de consulta',
        items: ['Rinitis y sinusitis', 'Congestión u obstrucción nasal', 'Dificultad para respirar por la nariz', 'Secreciones persistentes y procesos de repetición'],
      },
      {
        title: 'Cómo podemos trabajar',
        items: ['Higiene nasal adaptada', 'Aerosolterapia o nebulización cuando estén indicadas', 'Respiración nasal y patrón respiratorio', 'Fotobiomodulación como complemento en casos seleccionados', 'Coordinación con ORL, Alergología o Neumología cuando sea necesario'],
      },
      {
        title: 'Dispositivo relacionado',
        text: 'Si en la valoración se indica nebulización de la vía aérea superior, puedes consultar el sistema en el catálogo de MedicAer.',
        links: [{ label: 'Ver PARI Sinus', to: '/medicaer/catalogo/pari-lc-sprint-sinus-year-pack' }],
      },
    ],
  },
  {
    path: '/musculatura-respiratoria',
    area: 'clinica',
    nav: 'Musculatura Respiratoria',
    seoTitle: 'Entrenamiento de la musculatura respiratoria (PIM y PEM)',
    title: 'Medir antes de entrenar',
    lead: 'Medimos la fuerza inspiratoria y espiratoria mediante PIM y PEM cuando está indicado. A partir de los resultados, diseñamos un entrenamiento con cargas individualizadas, progresión y reevaluación. No todos los pacientes necesitan un dispositivo ni la misma intensidad.',
    cta: assess('Valorar mi fuerza respiratoria'),
    sections: [
      {
        title: 'Qué medimos',
        items: ['PIM: fuerza inspiratoria máxima', 'PEM: fuerza espiratoria máxima', 'Síntomas y patrón ventilatorio', 'Tolerancia al esfuerzo'],
      },
      {
        title: 'Indicaciones posibles',
        items: ['EPOC y bronquiectasias', 'Enfermedad neuromuscular', 'Cirugía', 'Desacondicionamiento y disnea', 'Tos poco eficaz', 'Ejercicio y deporte'],
      },
      {
        title: 'Entrenamiento',
        text: 'Inspiratorio, espiratorio o ambos, con cargas individualizadas y progresivas. Reevaluamos y ajustamos.',
        links: [{ label: 'Dispositivos de entrenamiento en MedicAer', to: '/medicaer/catalogo?grupo=entrenamiento' }],
      },
    ],
  },
  {
    path: '/ejercicio-adaptado',
    area: 'clinica',
    nav: 'Ejercicio adaptado y monitorizado',
    seoTitle: 'Rehabilitación pulmonar y ejercicio adaptado en Tenerife',
    title: 'Entrenar con seguridad y objetivos',
    lead: 'Ofrecemos ejercicio adaptado a la capacidad de cada persona, con control de síntomas, saturación y frecuencia cardiaca cuando procede. Los programas combinan fuerza, resistencia, educación y estrategias respiratorias. Disponemos de opciones individuales y grupos reducidos, sujetos a valoración previa y disponibilidad.',
    message: 'No se trata solo de hacer ejercicio. Se trata de saber qué ejercicio necesita cada persona, cuánto y cómo progresarlo.',
    cta: assess('Consultar programas'),
    photo: photo('sala-ejercicio', 'Sala de ejercicio con bicicleta, pelotas terapéuticas y espejo'),
    sections: [
      {
        title: 'Qué controlamos cuando procede',
        items: ['Saturación de oxígeno', 'Frecuencia cardiaca', 'Disnea y fatiga', 'Tolerancia al esfuerzo'],
      },
      {
        title: 'Qué combinan los programas',
        items: ['Fuerza', 'Resistencia', 'Educación', 'Estrategias respiratorias'],
      },
    ],
  },
  {
    path: '/prehabilitacion',
    area: 'clinica',
    nav: 'Prehabilitación y Rehabilitación',
    seoTitle: 'Prehabilitación y recuperación respiratoria | Cirugía y oncología',
    title: 'Preparar y recuperar tu respiración',
    lead: 'Acompañamos a personas antes y después de cirugía torácica y durante la recuperación de procesos oncológicos. Valoramos disnea, fuerza respiratoria y capacidad funcional, también ante secuelas respiratorias tras radioterapia, siempre con coordinación médica cuando sea necesaria. El tratamiento se adapta al momento clínico.',
    message: 'Prepararse antes. Recuperarse mejor después.',
    cta: assess(),
    sections: [
      {
        title: 'Antes de la cirugía',
        items: ['Patrón respiratorio', 'PIM, PEM y entrenamiento muscular', 'Ejercicio y preparación funcional', 'Tos y secreciones', 'Movilidad torácica'],
      },
      {
        title: 'Después de la cirugía',
        items: ['Expansión pulmonar y secreciones', 'Movilidad torácica y escapular', 'Musculatura respiratoria', 'Ejercicio monitorizado y tolerancia al esfuerzo', 'Cicatrices y dolor cuando proceda'],
      },
      {
        title: 'Cirugías en las que puede aplicarse, según valoración',
        items: ['Torácica, lobectomía y neumonectomía', 'Abdominal', 'Cardiaca', 'Mastectomía y procedimientos que afecten al tórax'],
      },
    ],
  },
  {
    path: '/fotobiomodulacion',
    area: 'clinica',
    nav: 'Fotobiomodulación',
    seoTitle: 'Fotobiomodulación como terapia complementaria | Respira Conmigo',
    title: 'Una herramienta complementaria',
    lead: 'La fotobiomodulación de baja intensidad puede formar parte de un plan terapéutico individualizado en casos seleccionados. Su indicación depende de la valoración, la evidencia disponible y las contraindicaciones. No sustituye el diagnóstico ni el tratamiento médico.',
    message: 'La tecnología es una herramienta. La valoración clínica sigue siendo lo más importante.',
    cta: assess('Consultar indicación'),
    sections: [
      {
        title: 'En qué casos puede valorarse',
        items: ['Determinados problemas de vía aérea superior', 'Rinitis y sinusitis', 'Cicatrices tras cirugía torácica', 'Dolor y alteraciones sensitivas tras determinados procesos quirúrgicos', 'Procesos dolorosos relacionados con la mecánica respiratoria', 'Recuperación funcional de determinados tejidos'],
      },
    ],
  },

  {
    path: '/medicaer/sueno-cpap',
    area: 'medicaer',
    nav: 'Sueño y CPAP',
    seoTitle: 'Sueño y CPAP en Tenerife | MedicAer Canarias',
    title: 'Acompañamiento en tu terapia del sueño',
    lead: 'Te ayudamos a resolver dudas sobre adaptación a CPAP, ajuste de mascarilla, fugas, confort y mantenimiento. Si tienes síntomas compatibles con apnea del sueño, consulta con un profesional sanitario para valorar el estudio adecuado. No modifiques por tu cuenta la presión prescrita.',
    cta: [{ label: 'Solicitar asesoramiento', contact: 'medicaer', topic: 'Sueño y CPAP' }],
    sections: [
      {
        title: 'En qué te orientamos',
        items: ['Adaptación a CPAP y AutoCPAP', 'Elección y ajuste de mascarilla', 'Fugas, confort, sequedad y tolerancia', 'Circuitos, filtros y recambios', 'Seguimiento cuando esté indicado'],
      },
      {
        title: 'Equipos y accesorios',
        links: [
          { label: 'Equipos CPAP y AutoCPAP', to: '/medicaer/catalogo?grupo=equipos' },
          { label: 'Mascarillas', to: '/medicaer/catalogo?grupo=mascarillas' },
          { label: 'Filtros, circuitos y recambios', to: '/medicaer/catalogo?grupo=recambios' },
        ],
      },
    ],
  },
  {
    path: '/medicaer/alquiler-autocpap',
    area: 'medicaer',
    nav: 'Alquiler AutoCPAP',
    seoTitle: 'Alquiler de AutoCPAP en Tenerife | MedicAer Canarias',
    title: 'Una solución temporal para tu terapia',
    lead: 'Ofrecemos alquiler de AutoCPAP sujeto a disponibilidad y a las condiciones del servicio. Te orientamos sobre el equipo y los accesorios necesarios, respetando la indicación médica. Consulta duración, precio y condiciones antes de reservar.',
    cta: [{ label: 'Consultar disponibilidad', contact: 'medicaer', topic: 'Alquiler AutoCPAP' }],
    sections: [
      {
        title: 'Antes de reservar, confirma con nosotros',
        items: ['Duración mínima y precio vigente', 'Qué incluye y qué no incluye el alquiler', 'Si necesitas adquirir la mascarilla aparte', 'Condiciones de uso fuera de la isla'],
      },
      {
        title: '¿Vas a usarlo mucho tiempo?',
        text: 'Si el uso previsto es prolongado, te explicaremos la opción de compra por si resulta más razonable.',
        links: [{ label: 'Ver equipos en el catálogo', to: '/medicaer/catalogo?grupo=equipos' }],
      },
    ],
  },
  {
    path: '/medicaer/mascarillas-recambios',
    area: 'medicaer',
    nav: 'Mascarillas y recambios',
    seoTitle: 'Mascarillas CPAP y recambios | MedicAer Canarias',
    title: 'Encuentra el accesorio adecuado',
    lead: 'Disponemos de mascarillas y accesorios para distintos equipos de terapia del sueño. Te orientamos sobre talla, ajuste y compatibilidad antes de elegir. Consulta disponibilidad de filtros, circuitos y recambios.',
    cta: [{ label: 'Consultar compatibilidad', contact: 'medicaer', topic: 'Mascarillas y recambios' }],
    sections: [
      {
        title: 'En el catálogo',
        links: [
          { label: 'Mascarillas nasales y oronasales', to: '/medicaer/catalogo?grupo=mascarillas' },
          { label: 'Filtros, circuitos, arneses y accesorios', to: '/medicaer/catalogo?grupo=recambios' },
        ],
      },
      {
        title: 'Antes de comprar un recambio',
        text: 'Confirma el modelo de tu equipo y la referencia. Si no los tienes a mano, te ayudamos a identificarlos.',
      },
    ],
  },
  {
    path: '/medicaer/dispositivos',
    area: 'medicaer',
    nav: 'Dispositivos respiratorios',
    seoTitle: 'Dispositivos respiratorios: entrenamiento, OPEP y nebulización',
    title: 'Dispositivos elegidos con criterio',
    lead: 'No todos los dispositivos respiratorios son adecuados para todas las personas. Si tienes dudas, podemos orientarte antes de elegir.',
    cta: [{ label: 'Solicitar asesoramiento', contact: 'medicaer', topic: 'Dispositivos respiratorios' }],
    sections: [
      {
        title: 'Entrenamiento inspiratorio y espiratorio',
        text: 'Dispositivos con resistencia para entrenar la musculatura respiratoria. La carga debe adaptarse a la valoración individual.',
        links: [{ label: 'Ver dispositivos de entrenamiento', to: '/medicaer/catalogo?grupo=entrenamiento' }],
      },
      {
        title: 'OPEP y manejo de secreciones',
        text: 'Presión espiratoria positiva oscilante, como Shaker, para ayudar al manejo de secreciones cuando está indicada.',
        links: [{ label: 'Ver dispositivos de secreciones', to: '/medicaer/catalogo?grupo=secreciones' }],
      },
      {
        title: 'Nebulización e higiene de la vía aérea superior',
        links: [
          { label: 'Ver nebulización e higiene nasal', to: '/medicaer/catalogo?grupo=nasal' },
          { label: 'Cámaras de inhalación', to: '/medicaer/catalogo?grupo=camaras' },
        ],
      },
    ],
  },
  {
    path: '/medicaer/servicios',
    area: 'medicaer',
    nav: 'Servicios',
    seoTitle: 'Servicios de MedicAer Canarias: CPAP, alquiler y poligrafía',
    title: 'Servicios MedicAer',
    lead: 'Disponemos de servicios de asesoramiento, alquiler de AutoCPAP, mascarillas, recambios y dispositivos de entrenamiento y manejo de secreciones. La selección se realiza según tus necesidades y, cuando corresponda, la prescripción médica.',
    cta: [{ label: 'Solicitar asesoramiento', contact: 'medicaer' }],
    sections: [
      {
        title: 'Terapia del sueño',
        text: 'Asesoramiento CPAP, adaptación de mascarillas y seguimiento.',
        links: [
          { label: 'Sueño y CPAP', to: '/medicaer/sueno-cpap' },
          { label: 'Alquiler AutoCPAP', to: '/medicaer/alquiler-autocpap' },
          { label: 'MedicAer Care', to: '/medicaer/care' },
        ],
      },
      {
        title: 'Estudios',
        text: 'Poligrafía cardiorrespiratoria, con orientación para la valoración médica de los resultados.',
        links: [{ label: 'Poligrafía', to: '/medicaer/poligrafia' }],
      },
      {
        title: 'Titulación de CPAP',
        text: 'Estudio complementario en el que se usa un equipo AutoCPAP en casa durante dos noches para determinar la presión adecuada. Después se descarga la información del equipo y se elabora un informe. Se realiza tras una poligrafía o polisomnografía, cuando está indicado.',
      },
      {
        title: 'Dispositivos y recambios',
        text: 'Venta y orientación en la clínica.',
        links: [{ label: 'Ver catálogo', to: '/medicaer/catalogo' }],
      },
    ],
  },
  {
    path: '/medicaer/poligrafia',
    area: 'medicaer',
    nav: 'Poligrafía',
    seoTitle: 'Poligrafía cardiorrespiratoria en Tenerife | MedicAer',
    title: 'Estudio respiratorio durante el sueño',
    lead: 'La poligrafía registra variables respiratorias y de oxigenación durante el descanso nocturno. Puede contribuir a la evaluación de sospecha de apnea del sueño. Te explicamos la colocación del equipo y el procedimiento. Los resultados requieren interpretación y valoración médica en su contexto clínico.',
    cta: [{ label: 'Consultar estudio', contact: 'medicaer', topic: 'Poligrafía' }],
    sections: [],
  },
  {
    path: '/medicaer/care',
    area: 'medicaer',
    nav: 'MedicAer Care',
    seoTitle: 'MedicAer Care: seguimiento para usuarios de CPAP',
    title: 'Seguimos cuidando tu terapia respiratoria',
    lead: 'Un servicio de acompañamiento para usuarios de CPAP. Te ayudamos a revisar el confort, el ajuste de la mascarilla y el estado de filtros, circuitos y accesorios. Podemos orientarte sobre mantenimiento y renovación según el equipo y las recomendaciones del fabricante.',
    cta: [{ label: 'Consultar MedicAer Care', contact: 'medicaer', topic: 'MedicAer Care' }],
    sections: [],
  },
]
