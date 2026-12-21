import { site, type SpecialDay } from '@/content/site'
import { isoDate } from '@/lib/booking'
import { clock } from '@/lib/format'

const month = new Intl.DateTimeFormat('es-ES', { month: 'short', timeZone: 'UTC' })
const list = new Intl.ListFormat('es-ES')

/** «24 y 31 dic de 8:00 a 18:00», solo con las fechas que no han pasado. */
function lines(days: SpecialDay[]) {
  const today = isoDate(new Date())
  const groups = new Map<string, SpecialDay[]>()
  for (const day of days.filter((d) => d.date >= today)) {
    const range = `de ${clock(day.opens)} a ${clock(day.closes)}`
    groups.set(range, [...(groups.get(range) ?? []), day])
  }
  return [...groups].map(([range, group]) => {
    const dates = group.map(({ date }) => ({ day: String(Number(date.slice(8))), month: month.format(new Date(date)) }))
    const text = dates.every((d) => d.month === dates[0].month)
      ? `${list.format(dates.map((d) => d.day))} ${dates[0].month}`
      : list.format(dates.map((d) => `${d.day} ${d.month}`))
    return `${text} ${range}`
  })
}

export function HolidayNotice({ className = '' }: { className?: string }) {
  if (!site.specialHours) return null
  const shown = lines(site.specialHours.days)
  if (!shown.length) return null
  return (
    <p className={className}>
      <strong>{site.specialHours.title}:</strong> {shown.join(' · ')}
    </p>
  )
}
