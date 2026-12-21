import { MilkOff, WheatOff } from 'lucide-react'
import { Pending } from '@/components/pending'
import { Section } from '@/components/section'
import { dietary } from '@/content/home'
import { texts as t } from '@/content/texts'

const ICONS = { glutenFree: WheatOff, lactoseFree: MilkOff }

export function Dietary() {
  const shown = (Object.keys(ICONS) as (keyof typeof ICONS)[]).filter((key) => dietary[key] !== false)
  if (!shown.length) return null
  return (
    <Section>
      <ul aria-label={t.dietary.title} className="flex flex-wrap justify-center gap-12 md:gap-24">
        {shown.map((key) => {
          const Icon = ICONS[key]
          return (
            <li key={key} className="flex flex-col items-center gap-3 text-center">
              <span className="rounded-full border-2 border-gold bg-card p-5 text-gold"><Icon className="size-10" aria-hidden /></span>
              <span className="font-serif text-2xl text-primary">{t.dietary[key]}</span>
              {dietary[key] === null && <Pending>confirmar con el restaurante</Pending>}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
