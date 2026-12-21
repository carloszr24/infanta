import type { Day, HoursBlock } from '../content/site.ts'

const DAYS: Day[] = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] // orden de Date.getDay()
const STEP = 30

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
const pad = (n: number) => String(n).padStart(2, '0')

/** Fecha local en formato AAAA-MM-DD (toISOString daría la fecha en UTC). */
export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

/**
 * Horas que se pueden pedir un día: cada media hora dentro del horario de apertura,
 * la última media hora antes del cierre. Si es hoy, solo las que aún no han pasado.
 */
export function slotsFor(hours: HoursBlock[], date: string, now: Date): string[] {
  const [year, month, day] = date.split('-').map(Number)
  if (!year || date < isoDate(now)) return []
  const weekday = DAYS[new Date(year, month - 1, day).getDay()]
  const after = date === isoDate(now) ? now.getHours() * 60 + now.getMinutes() : -1

  const slots: string[] = []
  for (const block of hours.filter((b) => b.days.includes(weekday))) {
    for (const [from, to] of block.ranges) {
      const close = minutes(to) <= minutes(from) ? minutes(to) + 24 * 60 : minutes(to)
      for (let t = minutes(from); t <= Math.min(close, 24 * 60) - STEP; t += STEP) {
        if (t > after) slots.push(`${pad(Math.floor(t / 60))}:${pad(t % 60)}`)
      }
    }
  }
  return slots
}

export type Booking = {
  restaurant: string; name: string; phone: string; date: string; time: string; people: number; comments: string
}

/** Servicio que reenvía la solicitud al correo del restaurante (la web no tiene servidor). */
export const BOOKING_ENDPOINT = 'https://api.web3forms.com/submit'

/** Lo que llega en el correo: el asunto y un campo por dato. */
export function bookingFields({ restaurant, name, phone, date, time, people, comments }: Booking) {
  const [year, month, day] = date.split('-').map(Number)
  const long = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const when = long.format(new Date(year, month - 1, day))
  return {
    subject: `Reserva web en ${restaurant}: ${when}, ${time}, ${people} pers.`,
    Nombre: name,
    'Teléfono': phone,
    'Día': when,
    Hora: time,
    Personas: people,
    Comentarios: comments || '—',
  }
}

/** true solo si el servicio confirma que ha enviado el correo. */
export async function sendBooking(key: string, booking: Booking, botcheck: boolean): Promise<boolean> {
  try {
    const response = await fetch(BOOKING_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: key, botcheck, ...bookingFields(booking) }),
      signal: AbortSignal.timeout(15_000),
    })
    const result = await response.json()
    return response.ok && result.success === true
  } catch {
    return false
  }
}
