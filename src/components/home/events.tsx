import { Link } from 'react-router'
import { Pending, PhotoPlaceholder } from '@/components/pending'
import { Section } from '@/components/section'
import { Button } from '@/components/ui/button'
import { events } from '@/content/home'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { telHref } from '@/lib/contact'
import { euros } from '@/lib/format'

export function Events() {
  const { groupMenuPrice, companyMeals, celebrations, image } = events
  if (groupMenuPrice === false && companyMeals === false && celebrations === false) return null

  return (
    <Section title={t.events.title}>
      <div className="grid items-center gap-8 md:grid-cols-2">
        {image ? (
          <img src={image} alt={t.events.title} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
        ) : (
          <PhotoPlaceholder label="foto de eventos" className="aspect-[4/3] w-full rounded-lg" />
        )}
        <div className="space-y-6 text-center md:text-left">
          <ul className="space-y-3 text-lg">
            {groupMenuPrice !== false && (
              <li>
                <strong>{t.events.groupMenu}</strong>{' · '}
                {groupMenuPrice === null ? <Pending>precio</Pending> : `${euros(groupMenuPrice)} ${t.events.perPerson}`}
              </li>
            )}
            {companyMeals !== false && <li>{t.events.company} {companyMeals === null && <Pending>confirmar</Pending>}</li>}
            {celebrations !== false && <li>{t.events.celebrations} {celebrations === null && <Pending>confirmar</Pending>}</li>}
          </ul>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button asChild><Link to={ROUTES.reservar}>{t.hero.reserve}</Link></Button>
            {site.phone ? (
              <Button asChild variant="outline"><a href={telHref(site.phone)}>{t.contact.call}</a></Button>
            ) : (
              <Button variant="outline" disabled className="disabled:opacity-100">{t.contact.call} <Pending>teléfono</Pending></Button>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}
