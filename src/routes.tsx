import type { ReactNode } from 'react'
import { PAGES, type Area } from './content/pages'
import { FICHAS, PRODUCTS } from './content/catalog'
import { normalizePath, productPath } from './components/links'
import { Home } from './pages/Home'
import { Content } from './pages/Content'
import { Clinica, Instalaciones, Medicaer } from './pages/Areas'
import { Isabel } from './pages/Isabel'
import { Catalog } from './pages/Catalog'
import { Product } from './pages/Product'
import { Contact } from './pages/Contact'
import { Faq, Legal, NotFound, Resources } from './pages/Info'

export type Route = {
  path: string
  area: Area
  title: string
  description: string
  element: ReactNode
}

const route = (path: string, area: Area, title: string, description: string, element: ReactNode): Route =>
  ({ path, area, title, description, element })

const excerpt = (text: string) => (text.length <= 155 ? text : `${text.slice(0, text.lastIndexOf(' ', 152))}…`)

export const ROUTES: Route[] = [
  route('/', 'comun', 'Respira Conmigo y MedicAer Canarias | Santa Cruz de Tenerife', 'Clínica Respira Conmigo y MedicAer Canarias: fisioterapia respiratoria, terapia del sueño y dispositivos respiratorios en Santa Cruz de Tenerife.', <Home />),
  route('/respira-conmigo', 'clinica', 'Clínica Respira Conmigo | Santa Cruz de Tenerife', 'Clínica especializada en fisioterapia respiratoria para bebés, niños y adultos en Tenerife.', <Clinica />),
  route('/isabel-zaldua', 'clinica', 'Isabel Zaldúa Ponce | Fisioterapeuta respiratoria en Tenerife', 'Enfermera y fisioterapeuta respiratoria, directora de Clínica Respira Conmigo. Más de 20 años de experiencia.', <Isabel />),
  route('/medicaer', 'medicaer', 'MedicAer Canarias | Sueño, CPAP y dispositivos respiratorios', 'Asesoramiento CPAP, alquiler de AutoCPAP, mascarillas, recambios y dispositivos respiratorios en Tenerife.', <Medicaer />),
  route('/medicaer/catalogo', 'medicaer', 'Catálogo MedicAer | Equipos y dispositivos respiratorios', 'Catálogo de CPAP, mascarillas, recambios, entrenamiento respiratorio, OPEP y nebulización. Consulta disponibilidad.', <Catalog />),
  route('/la-clinica', 'clinica', 'La clínica e instalaciones | Respira Conmigo', 'Salas de valoración, tratamiento, pediatría y gimnasio de readaptación en Santa Cruz de Tenerife.', <Instalaciones />),
  route('/recursos', 'comun', 'Recursos para cuidar tu respiración', 'Artículos educativos sobre fisioterapia respiratoria, sueño y vía aérea.', <Resources />),
  route('/preguntas-frecuentes', 'comun', 'Preguntas frecuentes | Respira Conmigo', 'Derivación médica, primera valoración, sesiones, bebés, PIM y PEM y catálogo.', <Faq />),
  route('/contacto', 'comun', 'Contacto y pedir cita | Respira Conmigo y MedicAer', 'Teléfono, WhatsApp, dirección y horario en Santa Cruz de Tenerife.', <Contact />),
  route('/aviso-legal', 'comun', 'Aviso legal', 'Aviso legal de MedicAer Canarias SLU.', <Legal page="aviso-legal" />),
  route('/privacidad', 'comun', 'Política de privacidad', 'Política de privacidad de MedicAer Canarias SLU.', <Legal page="privacidad" />),
  route('/cookies', 'comun', 'Política de cookies', 'Política de cookies de MedicAer Canarias SLU.', <Legal page="cookies" />),
  ...PAGES.map((p) => route(p.path, p.area, p.seoTitle, excerpt(p.lead), <Content key={p.path} page={p} />)),
  ...PRODUCTS.map((p) =>
    route(
      productPath(p.slug),
      'medicaer',
      `${p.name} | Catálogo MedicAer`,
      excerpt((p.ficha && FICHAS[p.ficha]) || [p.description[0]].flat()[0] || `${p.name}: consulta disponibilidad en MedicAer Canarias.`),
      <Product key={p.id} product={p} />,
    ),
  ),
]

export const NOT_FOUND = route('/404', 'comun', 'Página no encontrada', 'La página no existe.', <NotFound />)

export const findRoute = (pathname: string) =>
  ROUTES.find((r) => r.path === normalizePath(pathname)) ?? NOT_FOUND
