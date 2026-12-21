import { formatAddress, mapsQuery, site } from '@/content/site'

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
/** Para mostrar: sin el prefijo de España. El enlace tel: sí lo lleva. */
export const displayPhone = (phone: string) => phone.replace('+34 ', '')
export const whatsappHref = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
export const addressText = () => (site.address ? formatAddress(site.address) : null)
export const addressHref = () => {
  const query = mapsQuery(site)
  return query ? `https://www.google.com/maps/search/?api=1&query=${query}` : null
}
