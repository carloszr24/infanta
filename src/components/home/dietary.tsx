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
      <ul aria-label={t.dietary.title} className="grid grid-cols-2 gap-4 md:mx-auto md:max-w-xl">
        {shown.map((key) => {
          const Icon = ICONS[key]
          return (
            <li key={key} className="flex flex-col items-center gap-3 text-center">
              <span className="rounded-full border-2 border-gold bg-card p-4 text-gold"><Icon className="size-8" aria-hidden /></span>
              <span className="text-sm font-bold text-primary uppercase">{t.dietary[key]}</span>
              {dietary[key] === null && <Pending>confirmar con el restaurante</Pending>}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
