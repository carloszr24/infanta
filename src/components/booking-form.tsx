import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Pending } from '@/components/pending'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { bookingReady, isoDate, sendBooking, slotsFor } from '@/lib/booking'
import { displayPhone, telHref } from '@/lib/contact'

const FIELD = 'h-11 w-full min-w-0 rounded-md border border-gold/60 bg-background px-3 text-base disabled:opacity-60'
const LABEL = 'mb-1 block text-sm font-semibold text-primary'

/* La solicitud la envía por correo la función api/reservar.ts. */
export function BookingForm() {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const slots = date && site.hours ? slotsFor(site.hours, date, new Date()) : []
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
        people: Number(text('people')),
        comments: text('comments'),
      },
      data.has('botcheck'),
    )
    sending.current = false
    setStatus(sent ? 'sent' : 'error')
  }

  return (
    <div className="mx-auto mb-12 max-w-xl px-4">
      {status === 'sent' ? (
        <p role="status" className="rounded-lg border-2 border-gold/70 bg-card p-8 text-center font-serif text-2xl text-primary">{t.booking.sent}</p>
      ) : (
      <form onSubmit={submit} className="grid grid-cols-2 gap-4 rounded-lg border-2 border-gold/70 bg-card p-5 md:p-8">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label className="col-span-2">
          <span className={LABEL}>{t.booking.name}</span>
          <input name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" className={FIELD} />
        </label>
        <label className="col-span-2">
          <span className={LABEL}>{t.booking.phone}</span>
          <input name="phone" type="tel" required maxLength={20} pattern="\+?(?:[\s\-]*[0-9]){9,15}[\s\-]*" autoComplete="tel" className={FIELD} />
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className={LABEL}>{t.booking.date}</span>
          <input name="date" type="date" required min={isoDate(new Date())} value={date} onChange={(e) => setDate(e.target.value)} className={FIELD} />
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className={LABEL}>{t.booking.time}</span>
          <select name="time" required disabled={!slots.length} value={slots.includes(time) ? time : ''} onChange={(e) => setTime(e.target.value)} className={FIELD}>
            <option value="" disabled>{date ? t.booking.chooseTime : t.booking.chooseDate}</option>
            {slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
          </select>
        </label>
        {date && !slots.length && <p role="status" className="col-span-2 text-sm text-destructive">{t.booking.noSlots}</p>}
        {site.hoursNote && <p className="col-span-2 -mt-2 text-xs text-muted-foreground italic">{site.hoursNote}</p>}
        <label className="col-span-2">
          <span className={LABEL}>{t.booking.people}</span>
          <input name="people" type="number" required min={1} max={50} defaultValue={2} inputMode="numeric" className={FIELD} />
        </label>
        <label className="col-span-2">
          <span className={LABEL}>{t.booking.comments}</span>
          <textarea name="comments" rows={3} maxLength={300} placeholder={t.booking.commentsPlaceholder} className={`${FIELD} h-auto py-2`} />
        </label>

        <Button type="submit" size="lg" className="col-span-2 h-12 text-base" disabled={!ready || status === 'sending'}>
          {status === 'sending' ? t.booking.sending : t.booking.send}
        </Button>

        {status === 'error' && <p role="alert" className="col-span-2 text-center text-sm font-semibold text-destructive">{t.booking.error}</p>}
        <p className="col-span-2 text-center text-xs text-muted-foreground">
          {t.booking.notice}{' '}
          <Link to={ROUTES.privacidad} className="underline">{t.footer.privacy}</Link>
        </p>
        {!ready && (
          <p className="col-span-2 text-center"><Pending>claves de Resend y correo del restaurante</Pending></p>
        )}
      </form>
      )}

      {site.phone && (
        <p className="mt-5 text-center font-serif text-xl text-primary">
          {t.booking.orCall}{' '}
          <a href={telHref(site.phone)} className="font-semibold whitespace-nowrap underline">{displayPhone(site.phone)}</a>
        </p>
      )}
    </div>
  )
}
