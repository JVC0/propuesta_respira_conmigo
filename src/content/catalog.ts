import data from '../data/products.json'
import { asset } from '../components/links'

export type Product = {
  id: number
  slug: string
  name: string
  group: string
  ficha: string | null
  description: (string | string[])[]
  attributes: { label: string; values: string[] }[]
  price: number[] | null
  images: string[]
  status: number
}

export const PRODUCTS = (data as Product[]).map((p) => ({ ...p, images: p.images.map(asset) }))

export const GROUPS: Record<string, string> = {
  equipos: 'Equipos CPAP y AutoCPAP',
  mascarillas: 'Mascarillas CPAP',
  recambios: 'Filtros, circuitos y recambios',
  entrenamiento: 'Entrenamiento respiratorio',
  secreciones: 'OPEP y secreciones',
  nasal: 'Nebulización e higiene nasal',
  camaras: 'Cámaras de inhalación',
  oxigenoterapia: 'Oxigenoterapia y pulsioximetría',
  otros: 'Otros productos',
}

export const FICHAS: Record<string, string> = {
  autocpap: 'Equipo de presión positiva autoajustable para terapia prescrita de apnea obstructiva del sueño. Consultar modelos, accesorios y disponibilidad.',
  mascarillas: 'Interfaces para terapia CPAP. La elección depende del ajuste, confort, necesidades y compatibilidad.',
  filtros: 'Accesorios de mantenimiento. Confirmar modelo del equipo y referencia antes de comprar.',
  medicplus: 'Dispositivo de entrenamiento muscular inspiratorio con resistencia ajustable. La carga debe adaptarse a la valoración individual.',
  ex1: 'Dispositivo de entrenamiento muscular espiratorio. Consultar indicación y pauta de uso.',
  opep: 'Dispositivo de presión espiratoria positiva oscilante para ayudar al manejo de secreciones cuando está indicado.',
  sinus: 'Sistema de nebulización destinado a la vía aérea superior. Consultar indicación, compatibilidad y modo de uso.',
}

const euro = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export const formatPrice = ([min, max]: number[]) =>
  min === max ? euro.format(min) : `${euro.format(min)} – ${euro.format(max)}`
