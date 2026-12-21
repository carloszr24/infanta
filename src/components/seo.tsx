import { Helmet } from 'react-helmet-async'
import { ROUTES, type RouteKey } from '@/content/routes'
import { PLACEHOLDER_ORIGIN, site } from '@/content/site'
import { texts as t } from '@/content/texts'

export function Seo({ page }: { page: RouteKey }) {
  const fill = (text: string) => text.replace('{name}', site.name)
  const title = fill(t.seo[page].title)
  const description = fill(t.seo[page].description)
  const url = (site.origin ?? PLACEHOLDER_ORIGIN) + ROUTES[page]
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {/* Borrador sin dominio propio: que no salga en Google */}
      {!site.origin && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:image" content={`${site.origin ?? PLACEHOLDER_ORIGIN}/og.jpg`} />
    </Helmet>
  )
}
