import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { HolidayNotice } from '@/components/holiday-notice'
import { Pending } from '@/components/pending'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { bookingReady, isoDate, sendBooking, slotsFor } from '@/lib/booking'
import { displayPhone, telHref } from '@/lib/contact'

const FIELD = 'h-12 w-full min-w-0 rounded-md border border-gold/60 bg-background px-3 text-base disabled:opacity-60'
const LABEL = 'mb-2 block text-sm font-bold text-primary uppercase'

const weekday = new Intl.DateTimeFormat('es-ES', { weekday: 'short' })

/** Las próximas dos semanas, para elegir día de un toque. */
function nextDays() {
  return Array.from({ length: 14 }, (_, i) => {
    const day = new Date()
    day.setDate(day.getDate() + i)
    const label = i === 0 ? t.booking.today : i === 1 ? t.booking.tomorrow : weekday.format(day).replace('.', '')
    return { value: isoDate(day), label, number: day.getDate() }
  })
}

/* La solicitud la envía por correo la función api/reservar.ts. */
export function BookingForm() {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [people, setPeople] = useState(2)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const slots = date && site.hours ? slotsFor(site.hours, date, new Date(), site.specialHours ? site.specialHours.days : []) : []
  const sending = useRef(false) // evita reservas duplicadas antes de que se desactive el botón
  const [ready, setReady] = useState(true)

  useEffect(() => {
    bookingReady().then(setReady)
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || sending.current) return
    sending.current = true
    const data = new FormData(event.currentTarget)
    const text = (key: string) => String(data.get(key) ?? '').trim()
    setStatus('sending')
    const sent = await sendBooking(
      {
        name: text('name'),
        phone: text('phone'),
        date,
        time,
        people,
        comments: text('comments'),
      },
      data.has('botcheck'),
    )
    sending.current = false
    setStatus(sent ? 'sent' : 'error')
  }

  return (
    <div className="mx-auto mb-10 max-w-xl px-4 lg:max-w-5xl">
      {status === 'sent' ? (
        <p role="status" className="rounded-2xl border-2 border-gold/70 bg-card p-8 text-center text-xl font-bold text-primary">{t.booking.sent}</p>
      ) : (
      <form onSubmit={submit} className="grid gap-5 rounded-2xl border-2 border-gold/70 bg-card p-4 md:p-8 lg:grid-cols-2 lg:gap-x-10">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="grid min-w-0 content-start gap-5">
        <fieldset className="min-w-0">
          <legend className={LABEL}>{t.booking.date}</legend>
          <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] lg:grid lg:grid-cols-7 lg:overflow-visible">
            {nextDays().map((day) => (
              <button
                key={day.value}
                type="button"
                aria-pressed={date === day.value}
                onClick={() => setDate(day.value)}
                className="flex h-16 w-[4.5rem] shrink-0 lg:w-auto snap-start flex-col items-center justify-center rounded-xl border border-gold/60 bg-background aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                <span className="text-[11px] font-semibold uppercase">{day.label}</span>
                <span className="text-xl font-extrabold">{day.number}</span>
              </button>
            ))}
          </div>
          <label className="mt-1 block">
            <span className="mb-1 block text-xs text-muted-foreground">{t.booking.otherDate}</span>
            <input name="date" type="date" required min={isoDate(new Date())} value={date} onChange={(e) => setDate(e.target.value)} className={FIELD} />
          </label>
          {site.hoursNote && <p className="mt-2 text-xs text-muted-foreground italic">{site.hoursNote}</p>}
          <HolidayNotice className="mt-1 text-xs text-gold-ink" />
        </fieldset>

        <label>
          <span className={LABEL}>{t.booking.time}</span>
          <select name="time" required disabled={!slots.length} value={slots.includes(time) ? time : ''} onChange={(e) => setTime(e.target.value)} className={FIELD}>
            <option value="" disabled>{date ? t.booking.chooseTime : t.booking.chooseDate}</option>
            {slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
          </select>
        </label>
        {date && !slots.length && <p role="status" className="-mt-3 text-sm text-destructive">{t.booking.noSlots}</p>}

        <div role="group" aria-label={t.booking.people}>
          <span className={LABEL}>{t.booking.people}</span>
          <div className="flex items-center justify-between rounded-xl border border-gold/60 bg-background p-1">
            <button type="button" aria-label={t.booking.fewer} onClick={() => setPeople((n) => Math.max(1, n - 1))} className="size-12 rounded-lg bg-muted text-2xl font-bold text-primary">−</button>
            <output aria-live="polite" className="text-2xl font-extrabold text-primary">{people}</output>
            <button type="button" aria-label={t.booking.more} onClick={() => setPeople((n) => Math.min(50, n + 1))} className="size-12 rounded-lg bg-muted text-2xl font-bold text-primary">+</button>
          </div>
        </div>

        </div>

        <div className="grid min-w-0 content-start gap-5">
        <label>
          <span className={LABEL}>{t.booking.name}</span>
          <input name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>{t.booking.phone}</span>
          <input name="phone" type="tel" required maxLength={20} pattern="\+?(?:[\s\-]*[0-9]){9,15}[\s\-]*" autoComplete="tel" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>{t.booking.comments}</span>
          <textarea name="comments" rows={2} maxLength={300} placeholder={t.booking.commentsPlaceholder} className={`${FIELD} h-auto py-2`} />
        </label>

        <Button type="submit" size="lg" className="h-14 text-base font-extrabold tracking-wider uppercase" disabled={!ready || status === 'sending'}>
          {status === 'sending' ? t.booking.sending : t.booking.send}
        </Button>

        {status === 'error' && <p role="alert" className="text-center text-sm font-semibold text-destructive">{t.booking.error}</p>}
        <p className="text-center text-xs text-muted-foreground">
          {t.booking.notice}{' '}
          <Link to={ROUTES.privacidad} className="underline">{t.footer.privacy}</Link>
        </p>
        {!ready && (
          <p className="text-center"><Pending>claves de Resend y correo del restaurante</Pending></p>
        )}
        </div>
      </form>
      )}

      {site.phone && (
        <p className="mt-5 text-center text-primary">
          {t.booking.orCall}{' '}
          <a href={telHref(site.phone)} className="font-bold whitespace-nowrap underline">{displayPhone(site.phone)}</a>
        </p>
      )}
    </div>
  )
}
