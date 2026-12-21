import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import type { Plugin } from 'vite'
import { BOOKING_ENDPOINT } from '../src/lib/booking.ts'
import { drinks } from '../src/content/drinks.ts'
import { dietary, events, heroPhotos, reviews, specialties, story } from '../src/content/home.ts'
import { menu } from '../src/content/menu.ts'
import { ROUTES, type RouteKey } from '../src/content/routes.ts'
import { PLACEHOLDER_ORIGIN, site, type Day } from '../src/content/site.ts'
import { texts } from '../src/content/texts.ts'

const DAYS: Record<Day, string> = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
}

const origin = site.origin ?? PLACEHOLDER_ORIGIN
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const fileFor = (path: string) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

/** Datos estructurados: los campos que faltan se omiten, nunca se inventan. */
function restaurantJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    image: `${origin}/og.jpg`,
    url: `${origin}/`,
    hasMenu: `${origin}/#menu`,
    acceptsReservations: true,
    telephone: site.phone ?? undefined,
    email: site.email ?? undefined,
    priceRange: site.priceRange ?? undefined,
    address: site.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          postalCode: site.address.postalCode,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          addressCountry: 'ES',
        }
      : undefined,
    openingHoursSpecification: site.hours?.flatMap((block) =>
      block.ranges.map(([opens, closes]) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: block.days.map((day) => DAYS[day]),
        opens,
        closes,
      })),
    ),
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}

function head(page: RouteKey) {
  const seo = texts.seo[page]
  const title = escape(seo.title.replace('{name}', site.name))
  const description = escape(seo.description.replace('{name}', site.name))
  const url = escape(origin + ROUTES[page])
  const mark = 'data-static-head'
  return [
    `<title ${mark}>${title}</title>`,
    `<meta ${mark} name="description" content="${description}" />`,
    // Borrador sin dominio propio: que no salga en Google
    site.origin ? '' : `<meta ${mark} name="robots" content="noindex" />`,
    `<link ${mark} rel="canonical" href="${url}" />`,
    `<meta ${mark} property="og:type" content="website" />`,
    `<meta ${mark} property="og:title" content="${title}" />`,
    `<meta ${mark} property="og:description" content="${description}" />`,
    `<meta ${mark} property="og:url" content="${url}" />`,
    `<meta ${mark} property="og:image" content="${escape(origin)}/og.jpg" />`,
    page === 'home' ? restaurantJsonLd() : '',
  ].join('\n    ')
}

/** Comprueba que vercel.json no se quede atrás respecto a las rutas y al envío de reservas. */
function checkVercel(root: string) {
  const config = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'))
  for (const path of Object.values(ROUTES)) {
    if (path === '/') continue
    const ok = config.rewrites?.some(
      (r: { source: string; destination: string }) => r.source === path && r.destination === `/${fileFor(path)}`,
    )
    if (!ok) throw new Error(`vercel.json: falta la reescritura de ${path} a /${fileFor(path)}`)
  }
  const service = new URL(BOOKING_ENDPOINT).origin
  if (!JSON.stringify(config.headers).match(new RegExp(`connect-src [^;"]*${service}[ ;"]`))) {
    throw new Error(`vercel.json: añade ${service} a connect-src o las reservas no se enviarán`)
  }
}

/** Rutas de los datos que siguen en null. */
function pending(value: unknown, path: string): string[] {
  if (value === null) return [path]
  if (typeof value !== 'object' || value === undefined) return []
  return Object.entries(value as object).flatMap(([key, child]) => pending(child, `${path}.${key}`))
}

export function seoStatic(): Plugin {
  let root = ''
  let outDir = ''
  return {
    name: 'seo-static',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },
    buildStart() {
      checkVercel(root)
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      const write = (file: string, content: string) => writeFileSync(join(outDir, file), content)
      const inject = (tags: string) => template.replace('</head>', () => `    ${tags}\n  </head>`)

      for (const page of Object.keys(ROUTES) as RouteKey[]) write(fileFor(ROUTES[page]), inject(head(page)))
      write('404.html', inject(
        `<title data-static-head>${texts.notFound.title}</title>\n    <meta data-static-head name="robots" content="noindex" />`,
      ))

      write('sitemap.xml', [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...Object.values(ROUTES).map((path) => `  <url><loc>${escape(origin + path)}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n'))

      write('robots.txt', [
        // Rastreadores que dispararon la transferencia en la web de referencia
        'User-agent: meta-externalagent', 'Disallow: /', '',
        'User-agent: meta-webindexer', 'Disallow: /', '',
        'User-agent: *', 'Allow: /', '',
        `Sitemap: ${origin}/sitemap.xml`, '',
      ].join('\n'))

      const missing = pending(
        {
          site,
          home: { heroPhotos, specialties, story, dietary, events, reviews },
          carta: { alergenosPorPlato: Object.values(menu).some((c) => c.dishes.some((d) => d.allergens === null)) ? null : true },
          bebidas: drinks,
        },
        'datos',
      )
      if (missing.length) {
        console.warn(`\n⚠ ${missing.length} datos pendientes: NO publicar todavía.`)
        console.warn(missing.filter((m) => m.startsWith('datos.site')).map((m) => `  ${m}`).join('\n'))
        console.warn('  …además de portada, alérgenos y bebidas.\n')
      }
    },
  }
}
