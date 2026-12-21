/*
 * Función de Vercel: recibe la solicitud de reserva y la envía por correo con Resend.
 * Variables de entorno (en Vercel, nunca en el código, que es público):
 *   RESEND_API_KEY   clave de Resend (secreta)
 *   RESERVAS_EMAIL   correo del restaurante
 *   RESERVAS_FROM    remitente de un dominio verificado (opcional)
 */

function settings() {
  const { RESEND_API_KEY: key, RESERVAS_EMAIL: to, RESERVAS_FROM: from } = process.env
  return key && to ? { key, to, from: from || 'Reservas web <onboarding@resend.dev>' } : null
}

const reply = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

/** Una sola línea y con longitud limitada. */
const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''

function parse(data: Record<string, unknown>) {
  const name = clean(data.name, 60)
  const phone = clean(data.phone, 20)
  const date = clean(data.date, 10)
  const time = clean(data.time, 5)
  const people = Number(data.people)
  const comments = clean(data.comments, 300)

  const day = new Date(`${date}T12:00:00Z`)
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date())
  const digits = phone.replace(/\D/g, '').length
  const valid =
    name !== '' &&
    /^\+?[\d\s-]+$/.test(phone) && digits >= 9 && digits <= 15 &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(day.getTime()) && day.toISOString().startsWith(date) && date >= today &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(time) &&
    Number.isInteger(people) && people >= 1 && people <= 50

  return valid ? { name, phone, day, time, people, comments } : null
}

/** El formulario pregunta si el envío está configurado. No revela ningún valor. */
export function GET() {
  return reply({ ready: settings() !== null })
}

export async function POST(request: Request) {
  // Exigir JSON impide que otra web envíe el formulario desde el navegador de una visita
  if (!request.headers.get('content-type')?.includes('application/json')) return reply({ success: false }, 415)
  const data = await request.json().catch(() => null)
  if (!data || typeof data !== 'object') return reply({ success: false }, 400)
  // Campo trampa: solo lo rellena un robot; se le responde como si hubiera funcionado
  if (data.botcheck) return reply({ success: true })

  const booking = parse(data)
  if (!booking) return reply({ success: false }, 400)
  const config = settings()
  if (!config) return reply({ success: false }, 503)

  const when = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(booking.day)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        subject: `Reserva web: ${when}, ${booking.time}, ${booking.people} pers.`,
        text: [
          'Nueva solicitud de reserva desde la web. Llamad para confirmarla.',
          '',
          `Nombre: ${booking.name}`,
          `Teléfono: ${booking.phone}`,
          `Día: ${when}`,
          `Hora: ${booking.time}`,
          `Personas: ${booking.people}`,
          `Comentarios: ${booking.comments || '—'}`,
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (response.ok) return reply({ success: true })
    console.error('Resend respondió', response.status) // sin datos de la persona
  } catch {
    console.error('No se pudo conectar con Resend')
  }
  return reply({ success: false }, 502)
}
