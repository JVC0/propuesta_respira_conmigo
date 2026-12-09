import { PAGES, type Area } from '../content/pages'

const HIDDEN = ['/medicaer/poligrafia', '/medicaer/care']
const LAST = ['/ejercicio-adaptado', '/fotobiomodulacion']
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

export const COMMON = [
  { to: '/', label: 'Inicio' },
  { to: '/la-clinica', label: 'La clínica' },
  { to: '/isabel-zaldua', label: 'Isabel Zaldúa' },
  { to: '/recursos', label: 'Recursos' },
]
