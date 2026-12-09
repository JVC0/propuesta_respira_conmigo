import type { Area } from '../content/pages'

export function contactPath(area: Area, topic?: string) {
  const params = new URLSearchParams({ area: area === 'medicaer' ? 'medicaer' : 'clinica' })
  if (topic) params.set('tema', topic)
  return `/contacto?${params}`
}

export const productPath = (slug: string) => `/medicaer/catalogo/${slug}`

export const groupPath = (group: string) => `/medicaer/catalogo?grupo=${group}`

export const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

export const asset = (path: string) => BASE + path
