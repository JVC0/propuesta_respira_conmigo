// Propone el mapa de redirecciones 301 a partir de docs/urls-antiguas.txt (sitemaps de las
// dos webs actuales). Es un borrador: debe revisarse antes de publicar. Uso: npm run redirecciones
import { readFile, writeFile } from 'node:fs/promises'

const products = JSON.parse(await readFile('src/data/products.json', 'utf8'))
const urls = (await readFile('docs/urls-antiguas.txt', 'utf8')).split(/\r?\n/).filter(Boolean)

/** La primera regla que coincide con la ruta antigua gana. */
const RULES = [
  [/^\/oxigenoterapia\/$/, '/medicaer/catalogo?grupo=oxigenoterapia'],
  [/^\/$/, '/'],
  [/^\/(carrito|finalizar-compra|mi-cuenta|shop|tienda|tarjeta-regalo|novedades)\/$/, '/medicaer/catalogo'],
  [/^\/termino-de-pagos/, '/aviso-legal'],
  [/aviso-legal/, '/aviso-legal'],
  [/politica-de-privacidad/, '/privacidad'],
  [/politica-de-cookies/, '/cookies'],
  [/^\/contacto/, '/contacto'],
  [/^\/(personal|nosotros|quienes-somos\w*)\//, '/isabel-zaldua'],
  [/^\/instalaciones/, '/la-clinica'],
  [/^\/(blog|noticias|category|tag)\b/, '/recursos'],
  [/^\/fisioterapia-respiratoria(-2|-tenerife|-a-domicilio)?\/$/, '/fisioterapia-respiratoria-tenerife'],
  [/^\/(indicaciones|objetivos-y-beneficios)/, '/fisioterapia-respiratoria-tenerife'],
  [/^\/fisioterapia-respiratoria-adultos/, '/adultos'],
  [/^\/fisioterapia-respiratoria-en-ninos/, '/pediatria'],
  [/^\/entrenamiento-al-esfuerzo/, '/ejercicio-adaptado'],
  [/^\/eliminacion-secreciones/, '/medicaer/catalogo?grupo=secreciones'],
  [/^\/entrenamiento-musculatura/, '/musculatura-respiratoria'],
  [/^\/(apnea-del-sueno|tratamiento-integral-de-apnea)/, '/medicaer/sueno-cpap'],
  [/^\/mascarillas-apnea/, '/medicaer/mascarillas-recambios'],
  [/^\/cpap/, '/medicaer/catalogo?grupo=equipos'],
  [/^\/(nebulizador|terapia-inhalada|lavados-nasales|terapias-marinas)/, '/medicaer/catalogo?grupo=nasal'],
  [/^\/camaras-inhalacion/, '/medicaer/catalogo?grupo=camaras'],
  [/^\/(bonos|cursos|colegiados|inicio-2|terapia-respiratoria)/, '/'],
  [/categoria-producto\/servicios.*estudios-de-sueno/, '/medicaer/poligrafia'],
  [/categoria-producto\/servicios/, '/medicaer/servicios'],
  [/categoria-producto\/.*mascarillas\/$/, '/medicaer/catalogo?grupo=mascarillas'],
  [/categoria-producto\/.*(camaras)/, '/medicaer/catalogo?grupo=camaras'],
  [/categoria-producto\/.*(eliminacion|tos)/, '/medicaer/catalogo?grupo=secreciones'],
  [/categoria-producto\/.*entrenamiento/, '/medicaer/catalogo?grupo=entrenamiento'],
  [/categoria-producto\/.*nebuli/, '/medicaer/catalogo?grupo=nasal'],
  [/categoria-producto\/oxigenoterapia/, '/medicaer/catalogo?grupo=oxigenoterapia'],
  [/^\/(categoria-producto|etiqueta-producto|producto|author)\//, '/medicaer/catalogo'],
]

const rows = urls.map((url) => {
  const { pathname } = new URL(url)
  const product = pathname.startsWith('/producto/') && products.find((p) => pathname === `/producto/${p.slug}/`)
  if (product) return [url, `/medicaer/catalogo/${product.slug}`, 'producto']
  // En la tienda, esta ruta es una categoría de productos y no la página clínica.
  if (url === 'https://medicaercanarias.com/fisioterapia-respiratoria/') return [url, '/medicaer/catalogo', 'regla']
  const rule = RULES.find(([pattern]) => pattern.test(pathname))
  if (rule) return [url, rule[1], pathname.startsWith('/producto/') ? 'revisar: producto sin coincidencia' : 'regla']
  // Artículos antiguos: el plan pide conservarlos si tienen autoridad.
  return [url, '', 'revisar: conservar o migrar el artículo']
})

await writeFile(
  'docs/redirecciones-301.csv',
  ['url_antigua,destino,nota', ...rows.map((r) => r.map((v) => `"${v}"`).join(','))].join('\n') + '\n',
)
const pending = rows.filter((r) => r[2].startsWith('revisar'))
console.log(`${rows.length} URLs · ${pending.length} por revisar`)
