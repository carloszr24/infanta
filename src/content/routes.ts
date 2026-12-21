/** Única lista de rutas: la usan el router, el SEO, el sitemap y la comprobación de vercel.json. */
export const ROUTES = {
  home: '/',
  reservar: '/reservar',
  avisoLegal: '/aviso-legal',
  privacidad: '/privacidad',
  cookies: '/cookies',
} as const
export type RouteKey = keyof typeof ROUTES
