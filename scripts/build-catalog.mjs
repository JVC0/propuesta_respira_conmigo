// Convierte la exportación de WooCommerce (data/productos.csv) en src/data/products.json
// y descarga las fotografías a public/products. Uso: npm run catalogo
import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import sharp from 'sharp'

const root = new URL('../', import.meta.url)

/** Filas que no son productos de catálogo. */
const EXCLUDED = {
  1439: 'Servicio de fisioterapia (se explica en el área clínica)',
  1440: 'Servicio de fisioterapia (se explica en el área clínica)',
  1441: 'Poligrafía (tiene página propia en MedicAer)',
  1442: 'Titulación CPAP (servicio, en MedicAer > Servicios)',
  6558: 'Curso de ecografía de 2024, ya celebrado',
  6687: 'Curso de ecografía de 2024, ya celebrado',
  6669: 'Bono de sesión clínica',
  6695: 'Bono de sesión clínica',
  6434: 'Fila de prueba ("Prueba")',
}

/**
 * Correcciones sobre la exportación: erratas y descripciones con promesas sanitarias,
 * que el plan maestro (apartados 15 y 21) no permite. Pendientes de visto bueno.
 */
const OVERRIDES = {
  1303: { text: 'Spray nasal de 100 ml para la higiene diaria de la nariz en niños de 0 a 6 años.' },
  1304: { name: 'Quinton Nasal Higiene Diaria Isotónico', text: 'Spray nasal de 150 ml de agua de mar en solución isotónica, para la higiene nasal.' },
  1305: { text: 'Spray nasal de agua de mar en solución hipertónica, para el lavado de las fosas nasales.' },
  1308: { text: 'Cámara de inhalación Vortex con mascarilla de bebé «Mariquita», para usar con inhaladores presurizados. Permite sostener la cámara y activar el inhalador con una sola mano.' },
  1378: { text: 'Dispositivo de entrenamiento de la musculatura inspiratoria, orientado a deportistas de competición. La carga debe adaptarse a la valoración individual.' },
  1379: { text: 'Dispositivo de entrenamiento de la musculatura inspiratoria, de la serie Salud. La carga debe adaptarse a la valoración individual.' },
  5100: { text: 'Dispositivo de entrenamiento de la musculatura inspiratoria, orientado a personas deportistas. La carga debe adaptarse a la valoración individual.' },
  1437: { text: 'Parche formado por cintas inelásticas cruzadas, para aplicar sobre la piel. Consulta indicación y forma de uso.' },
  5788: { text: 'Irrigador nasal PARI Montesol con solución salina y dexpantenol, para el lavado y la higiene de la nariz.' },
  5835: { text: 'Dispositivo para ejercicios de espiración, con dos orificios y dos bolas que permiten ocho resistencias y un control visual de la respiración.' },
  6211: { name: 'Incentivador Volumétrico 3000 ml y 5000 ml', text: 'Incentivador respiratorio volumétrico para ejercicios de inspiración, disponible en 3000 ml y 5000 ml. Consulta indicación y pauta de uso.' },
  6324: { text: 'Complemento probiótico con Lactobacillus paracasei y vitamina D, en envase de 30 pastillas para chupar. Puede contener trazas de gluten o soja. Consulta con tu profesional sanitario.' },
  6337: { text: 'Complemento probiótico con Streptococcus salivarius K12 y vitamina D, en envase de 30 pastillas para chupar. Puede contener trazas de proteína de leche. Consulta con tu profesional sanitario.' },
  6338: { text: 'Complemento probiótico infantil con Streptococcus salivarius K12 y vitamina D3, en envase de 30 sobres. Puede contener trazas de proteína de leche. Consulta con tu profesional sanitario.' },
}

function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c !== '"') field += c
      else if (text[i + 1] === '"') { field += '"'; i++ }
      else quoted = false
    } else if (c === '"') quoted = true
    else if (c === ',') { row.push(field); field = '' }
    else if (c === '\n') { row.push(field.replace(/\r$/, '')); rows.push(row); row = []; field = '' }
    else field += c
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  const [header, ...body] = rows
  header[0] = header[0].replace(/^﻿/, '')
  return body
    .filter((r) => r[0])
    .map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])))
}

const ENTITIES = { nbsp: ' ', amp: '&', quot: '"', lt: '<', gt: '>', euro: '€', hellip: '…' }
const decode = (s) =>
  s.replace(/&(#\d+|\w+);/g, (m, e) =>
    e[0] === '#' ? String.fromCodePoint(Number(e.slice(1))) : (ENTITIES[e] ?? m))

/** HTML de WordPress → lista de párrafos (string) y listas (string[]). */
function toBlocks(html) {
  const text = html
    .replace(/\\n/g, '\n')
    .replace(/\[\/?et_pb_[^\]]*\]/g, '')
    .replace(/<a\b[^>]*>\s*PROSPECTO\s*<\/a>/gi, '')
    .replace(/<\/?(?:"[^"]*"|'[^']*'|[^'">])*>/g, (tag) => {
      const name = tag.match(/^<\/?\s*([a-z0-9]+)/i)?.[1].toLowerCase()
      if (name === 'li') return tag.startsWith('</') ? '\n' : '\n• '
      return ['p', 'div', 'br', 'ul', 'ol', 'h1', 'h2', 'h3', 'h4', 'section'].includes(name) ? '\n' : ''
    })
  const blocks = []
  for (const raw of decode(text).split('\n')) {
    const line = raw.replace(/\s+/g, ' ').trim()
    if (!line) continue
    const item = line.match(/^(?:•|-|\d+\.)\s*(.*)$/)
    if (item) {
      if (!item[1]) continue
      if (Array.isArray(blocks.at(-1))) blocks.at(-1).push(item[1])
      else blocks.push([item[1]])
    } else if (line !== blocks.at(-1)) blocks.push(line)
  }
  return blocks
}

const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const toPrices = (s) =>
  s.split('-').map((v) => Number(v.trim().replace(',', '.'))).filter((n) => n > 0)

/** Grupos del catálogo, siguiendo el apartado 14 del plan maestro. */
function groupOf(name, categories) {
  const n = name.toLowerCase()
  if (/probactis|dermo/.test(n)) return 'otros'
  if (/oxígeno|pulsioxímetro|gafas nasales/.test(n)) return 'oxigenoterapia'
  if (/vortex|^mascarilla "/.test(n)) return 'camaras'
  if (/nebuli|nebualdo|muconeb|quinton|montesol|sinus/.test(n)) return 'nasal'
  if (/powerbreathe|power breathe|ex1-|flow.?ball|pastillas desinfectantes/.test(n)) return 'entrenamiento'
  if (/shaker|coughassist|incentivador|crosspatch/.test(n)) return 'secreciones'
  if (/^mascarilla|almohadilla/.test(n)) return 'mascarillas'
  if (/(auto ?cpap|dreamstation cpap)/.test(n) && !/filtro|circuito|batería|adaptador/.test(n)) return 'equipos'
  if (categories.includes('Apnea')) return 'recambios'
  return 'otros'
}

/** Textos de ficha cerrados en el apartado 26 del plan maestro. */
function fichaOf(name, group) {
  const n = name.toLowerCase()
  if (group === 'equipos' && /auto/.test(n)) return 'autocpap'
  if (group === 'mascarillas' && /^mascarilla (nasal|nasobucal|dreamwear)/.test(n)) return 'mascarillas'
  if (/^filtros? (reutilizable|polen|antipolen|30|dreamstation)|^circuito de cpap/.test(n)) return 'filtros'
  if (/power breathe medic plus/.test(n)) return 'medicplus'
  if (/^ex1-/.test(n)) return 'ex1'
  if (/^shaker/.test(n)) return 'opep'
  if (/sinus year pack/.test(n)) return 'sinus'
  return null
}

const imageName = (url) => {
  const [year, month, file] = url.split('/').slice(-3)
  return `${year}-${month}-${slugify(file.replace(/\.\w+$/, ''))}.webp`
}

async function fetchImage(url) {
  const name = imageName(url)
  const target = new URL(`public/products/${name}`, root)
  try {
    await access(target)
  } catch {
    const res = await fetch(url)
    if (!res.ok) {
      console.warn(`Imagen no disponible (${res.status}): ${url}`)
      return null
    }
    await sharp(Buffer.from(await res.arrayBuffer()))
      .rotate()
      .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(decodeURIComponent(target.pathname).replace(/^\/(\w:)/, '$1'))
  }
  return `/products/${name}`
}

const isChildOf = (v, row) => v.Superior === `id:${row.ID}` || Boolean(row.SKU && v.Superior === row.SKU)

const rows = parseCsv(await readFile(new URL('data/productos.csv', root), 'utf8'))
await mkdir(new URL('public/products/', root), { recursive: true })

const variations = rows.filter((r) => r.Tipo === 'variation')
const parents = rows.filter((r) => r.Tipo !== 'variation' && !EXCLUDED[r.ID])
const used = new Set()
const products = []

for (const row of parents) {
  const children = variations.filter((v) => isChildOf(v, row))
  const override = OVERRIDES[row.ID]
  const name = override?.name ?? row.Nombre.replace(/\s+/g, ' ').trim().replace(/\.$/, '')
  const categories = row['Categorías']
  const group = groupOf(name, categories)

  const urls = [row, ...children].flatMap((r) => r['Imágenes'].split(',').map((u) => u.trim()).filter(Boolean))
  const images = (await Promise.all([...new Set(urls)].map(fetchImage))).filter(Boolean)

  const attributes = [1, 2]
    .map((i) => {
      const label = row[`Nombre del atributo ${i}`]
      const fromChildren = children.map((c) => c[`Valor(es) del atributo ${i}`]).filter(Boolean)
      const values = fromChildren.length
        ? fromChildren
        : (row[`Valor(es) del atributo ${i}`] ?? '').split(',')
      return { label, values: [...new Set(values.map((v) => v.trim()).filter(Boolean))] }
    })
    .filter((a) => a.label && a.values.length)

  const prices = [row, ...children].flatMap((r) => toPrices(r['Precio normal']))
  let slug = slugify(name)
  if (used.has(slug)) slug = `${slug}-${row.ID}`
  used.add(slug)

  const short = toBlocks(row['Descripción corta'])
  products.push({
    id: Number(row.ID),
    slug,
    name,
    group,
    ficha: fichaOf(name, group),
    description: override ? [override.text] : short.length ? short : toBlocks(row['Descripción']),
    attributes,
    price: prices.length ? [Math.min(...prices), Math.max(...prices)] : null,
    images,
    // 1 = publicado, 0 = privado, -1 = borrador en la tienda actual
    status: Number(row.Publicado),
  })
}

products.sort((a, b) => a.name.localeCompare(b.name, 'es'))
await mkdir(new URL('src/data/', root), { recursive: true })
await writeFile(new URL('src/data/products.json', root), JSON.stringify(products, null, 1) + '\n')

const orphans = variations.filter((v) => !parents.some((p) => isChildOf(v, p)))
console.log(`${rows.length} filas · ${products.length} productos · ${variations.length - orphans.length} variaciones agrupadas`)
console.log(`Excluidas: ${Object.keys(EXCLUDED).length} filas y ${orphans.length} variaciones de filas excluidas`)
console.log(`Sin imagen: ${products.filter((p) => !p.images.length).map((p) => p.name).join(' | ')}`)
const byGroup = Object.groupBy(products, (p) => p.group)
for (const [g, list] of Object.entries(byGroup)) console.log(`\n[${g}] ${list.map((p) => p.name + (p.ficha ? ` {${p.ficha}}` : '')).join(' | ')}`)
