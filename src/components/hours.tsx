import { HolidayNotice } from '@/components/holiday-notice'
import { Pending } from '@/components/pending'
import { site, type Day } from '@/content/site'
import { texts as t } from '@/content/texts'
import { clock } from '@/lib/format'

const WEEK: Day[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
// El 1 de enero de 2024 fue lunes
const format = new Intl.DateTimeFormat('es-ES', { weekday: 'long', timeZone: 'UTC' })
const dayName = (day: Day) => format.format(Date.UTC(2024, 0, 1 + WEEK.indexOf(day)))
const list = new Intl.ListFormat('es-ES')

export function Hours() {
  if (!site.hours) return <p><Pending>horario y días de cierre</Pending></p>

  const open = new Set(site.hours.flatMap((block) => block.days))
  const closed = WEEK.filter((day) => !open.has(day))

  return (
    <>
      <dl className="mx-auto w-full max-w-md divide-y divide-gold/40 border-y border-gold/40">
        {site.hours.map((block) => (
          <div key={block.days.join()} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-left first-letter:uppercase">{list.format(block.days.map(dayName))}</dt>
            <dd className="font-semibold whitespace-nowrap">{block.ranges.map(([from, to]) => `${clock(from)} a ${to}`).join(', ')}</dd>
          </div>
        ))}
      </dl>
      <HolidayNotice className="mt-3" />
      {closed.length > 0 && <p className="mt-2">{t.footer.closed}: {list.format(closed.map(dayName))}</p>}
      {site.hoursNote && <p className="mt-3 italic">{site.hoursNote}</p>}
    </>
  )
}
