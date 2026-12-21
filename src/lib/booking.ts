import type { Day, HoursBlock, SpecialDay } from '../content/site.ts'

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
export function slotsFor(hours: HoursBlock[], date: string, now: Date, special: SpecialDay[] = []): string[] {
  const [year, month, day] = date.split('-').map(Number)
  if (!year || date < isoDate(now)) return []
  const weekday = DAYS[new Date(year, month - 1, day).getDay()]
  const after = date === isoDate(now) ? now.getHours() * 60 + now.getMinutes() : -1

  const slots: string[] = []
  const exception = special.find((d) => d.date === date)
  const ranges: [string, string][] = exception
    ? [[exception.opens, exception.closes]]
    : hours.filter((b) => b.days.includes(weekday)).flatMap((b) => b.ranges)

  for (const [from, to] of ranges) {
    const close = minutes(to) <= minutes(from) ? minutes(to) + 24 * 60 : minutes(to)
    for (let t = minutes(from); t <= Math.min(close, 24 * 60) - STEP; t += STEP) {
      if (t > after) slots.push(`${pad(Math.floor(t / 60))}:${pad(t % 60)}`)
    }
  }
  return slots
}

export type Booking = {
  name: string; phone: string; date: string; time: string; people: number; comments: string
}

const ENDPOINT = '/api/reservar' // función de Vercel: api/reservar.ts

/** false solo si el servidor dice que faltan las claves de Resend. */
export async function bookingReady(): Promise<boolean> {
  try {
    const result = await (await fetch(ENDPOINT)).json()
    return result.ready !== false
  } catch {
    return true // si no se puede comprobar, el envío dirá si falla
  }
}

/** true solo si el servidor confirma que ha enviado el correo. */
export async function sendBooking(booking: Booking, botcheck: boolean): Promise<boolean> {
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...booking, botcheck }),
      signal: AbortSignal.timeout(15_000),
    })
    return response.ok && (await response.json()).success === true
  } catch {
    return false
  }
}
