// Genera un HTML por ruta (título, descripción, canónica y datos estructurados),
// además de sitemap.xml, robots.txt y 404.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { ROUTES, NOT_FOUND, SITE, render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const template = await readFile('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const business = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: SITE.clinic,
  legalName: SITE.company,
  url: SITE.url,
  telephone: SITE.phoneHref.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    postalCode: SITE.postalCode,
    addressLocality: SITE.city,
    addressCountry: 'ES',
  },
}

const page = (route, path) => {
  const url = SITE.url + path
  const head = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<script type="application/ld+json">${JSON.stringify(business)}</script>`,
  ].join('\n    ')
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + esc(route.description))
    .replace('</head>', () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${render(path)}</div>`)
}

for (const route of ROUTES) {
  const dir = `dist${route.path === '/' ? '' : route.path}`
  await mkdir(dir, { recursive: true })
  await writeFile(`${dir}/index.html`, page(route, route.path))
}
await writeFile(
  'dist/404.html',
  page(NOT_FOUND, '/404').replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />'),
)
const urls = ROUTES.map((r) => `  <url><loc>${SITE.url}${r.path}</loc></url>`).join('\n')
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`)
await rm('dist-ssr', { recursive: true, force: true })
console.log(`${ROUTES.length} páginas pregeneradas`)
