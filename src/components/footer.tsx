import { Link } from 'react-router'
import { useConsent } from '@/components/consent'
import { Hours } from '@/components/hours'
import { Ornament } from '@/components/ornament'
import { Pending } from '@/components/pending'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { addressHref, addressText, displayPhone, telHref } from '@/lib/contact'

export function Footer() {
  const { openSettings } = useConsent()
  const href = addressHref()

  return (
    <footer className="border-t-4 border-double border-gold bg-primary px-4 py-12 text-center text-sm text-primary-foreground">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8">
        {site.tripadvisor !== false &&
          (site.tripadvisor ? (
            <a href={site.tripadvisor.url} target="_blank" rel="noopener" className="rounded-md border border-gold px-4 py-2 font-medium">
              {t.footer.tripadvisor}
            </a>
          ) : (
            <Pending>distintivo de TripAdvisor (si lo tiene)</Pending>
          ))}

        <div className="w-full">
          <h2 className="mb-3 text-2xl !text-primary-foreground uppercase">{t.footer.hours}</h2>
          <Ornament className="mb-4" />
          <Hours />
        </div>

        {site.phone && (
          <p>
            <span className="block italic">{t.footer.bookingPhone}</span>
            <a href={telHref(site.phone)} className="text-3xl font-extrabold">{displayPhone(site.phone)}</a>
          </p>
        )}

        <Button asChild size="lg" variant="secondary" className="px-12 font-extrabold tracking-widest uppercase"><Link to={ROUTES.reservar}>{t.hero.reserve}</Link></Button>

        <address className="space-y-1 not-italic">
          {href && <p><a href={href} target="_blank" rel="noopener">{addressText()}</a></p>}
          {site.address?.venue && <p>{t.footer.venue} {site.address.venue}</p>}
          {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
        </address>

        {site.social && (
          <ul aria-label={t.footer.social} className="flex gap-4">
            {site.social.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="underline">{s.name}</a></li>
            ))}
          </ul>
        )}

        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-primary-foreground/80">
          <li><Link to={ROUTES.avisoLegal}>{t.footer.notice}</Link></li>
          <li><Link to={ROUTES.privacidad}>{t.footer.privacy}</Link></li>
          <li><Link to={ROUTES.cookies}>{t.footer.cookies}</Link></li>
          {openSettings && (
            <li><button type="button" onClick={openSettings}>{t.footer.cookieSettings}</button></li>
          )}
        </ul>
      </div>
    </footer>
  )
}
