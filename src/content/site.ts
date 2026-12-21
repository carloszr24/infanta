/*
 * Convención para todos los datos:
 *   null  → todavía no lo tenemos: la web muestra un marcador «Falta: …»
 *   false → no lo tiene o está en espera: la sección o el botón se ocultan
 */

export type Day = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su'
export type HoursBlock = { days: Day[]; ranges: [opens: string, closes: string][] }
export type SpecialDay = { date: string; opens: string; closes: string }
export type Address = { venue?: string; street: string; postalCode: string; city: string; region: string }

export type Site = {
  name: string
  /** Dominio principal, con https y sin barra final. */
  origin: string | null
  address: Address | null
  /** Teléfono y WhatsApp en formato internacional: +34XXXXXXXXX */
  phone: string | null
  whatsapp: string | null | false
  email: string | null
  /** Los días que no aparecen en ningún bloque se muestran como cerrados. */
  hours: HoursBlock[] | null
  hoursNote: string | null
  /** Fechas (AAAA-MM-DD) con horario distinto. El aviso desaparece solo cuando pasan. false = ninguna. */
  specialHours: { title: string; days: SpecialDay[] } | false
  /** Rango de precio para Google: €, €€, €€€ */
  priceRange: string | null
  delivery: { name: string; url: string } | null | false
  tripadvisor: { url: string } | null | false
  social: { name: string; url: string }[] | null
  legal: { companyName: string | null; taxId: string | null; address: string | null; registry: string | null }
  /** ID de Google Analytics 4 (G-XXXXXXXXXX). false = sin analítica. */
  ga4Id: string | null | false
}

export const site: Site = {
  name: 'Restaurante Infanta',
  origin: null,
  address: {
    venue: 'Hotel Infanta Leonor',
    street: 'Avenida Los Emigrantes, 43',
    postalCode: '41400',
    city: 'Écija',
    region: 'Sevilla',
  },
  phone: '+34 659 096 994', // teléfono de reservas
  whatsapp: null,
  email: null,
  hours: [
    { days: ['Mo', 'Th', 'Fr'], ranges: [['07:00', '00:00']] },
    { days: ['Tu', 'We'], ranges: [['07:00', '17:00']] },
    { days: ['Sa', 'Su'], ranges: [['08:00', '00:00']] },
  ],
  hoursNote: 'Los festivos, consultar horarios',
  specialHours: {
    title: 'Horario especial de Navidad',
    days: [
      { date: '2026-12-24', opens: '08:00', closes: '18:00' },
      { date: '2026-12-25', opens: '09:00', closes: '00:00' },
      { date: '2026-12-31', opens: '08:00', closes: '18:00' },
      { date: '2027-01-01', opens: '09:00', closes: '00:00' },
    ],
  },
  priceRange: null,
  delivery: false, // en espera. Al activarlo, mencionar el reparto en legal.ts
  tripadvisor: false, // en espera
  social: null,
  legal: { companyName: null, taxId: null, address: null, registry: null },
  ga4Id: null,
}

/** Se usa solo mientras no haya dominio. `.invalid` nunca resuelve. */
export const PLACEHOLDER_ORIGIN = 'https://dominio-pendiente.invalid'

export const formatAddress = (a: Address) => `${a.street}, ${a.postalCode} ${a.city}`
export const mapsQuery = (s: Site) =>
  s.address ? encodeURIComponent(`${s.address.venue ?? s.name}, ${formatAddress(s.address)}`) : null
