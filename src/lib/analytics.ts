declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

/** Carga GA4. Solo se llama después de que la persona pulse «Aceptar». */
export function startAnalytics(id: string) {
  window[`ga-disable-${id}`] = false
  if (document.getElementById('ga4')) return
  window.dataLayer ??= []
  // gtag exige el objeto `arguments`, no un array
  window.gtag = function () { window.dataLayer!.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const script = document.createElement('script')
  script.id = 'ga4'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.append(script)
}

/** Detiene el envío y borra las cookies de GA del dominio y sus superiores. */
export function stopAnalytics(id: string) {
  window[`ga-disable-${id}`] = true
  const parts = location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!/^_(ga|gid|gat)/.test(name)) continue
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`
  }
}
