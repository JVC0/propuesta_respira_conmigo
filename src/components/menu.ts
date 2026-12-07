import { PAGES, type Area } from '../content/pages'

// El menú sigue el orden y las entradas del apartado 2 del plan maestro.
const HIDDEN = ['/medicaer/poligrafia', '/medicaer/care'] // se llega desde Servicios
const LAST = ['/ejercicio-adaptado', '/fotobiomodulacion']
// Nombres más cortos para que la banda de secciones quepa en una línea.
const SHORT: Record<string, string> = { '/prehabilitacion': 'Prehabilitación', '/ejercicio-adaptado': 'Ejercicio' }

const children = (area: Area) =>
  PAGES.filter((p) => p.area === area && !HIDDEN.includes(p.path))
    .sort((a, b) => LAST.indexOf(a.path) - LAST.indexOf(b.path))
    .map((p) => ({ to: p.path, label: SHORT[p.path] ?? p.nav }))

export const AREAS = {
  medicaer: {
    name: 'MedicAer',
    to: '/medicaer',
    action: 'Solicitar asesoramiento',
    pages: [...children('medicaer'), { to: '/medicaer/catalogo', label: 'Catálogo' }],
  },
  clinica: { name: 'Respira Conmigo', to: '/respira-conmigo', action: 'Pedir cita', pages: children('clinica') },
}

// Contacto no va aquí: es el botón de la derecha.
export const COMMON = [
  { to: '/', label: 'Inicio' },
  { to: '/la-clinica', label: 'La clínica' },
  { to: '/isabel-zaldua', label: 'Isabel Zaldúa' },
  { to: '/recursos', label: 'Recursos' },
]
