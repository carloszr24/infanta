import { Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { displayPhone, telHref } from '@/lib/contact'

/** Pasada la cabecera: llamar, carta y reserva siempre a mano (abajo en móvil, arriba en ordenador). */
export function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const update = () => setShow(scrollY > innerHeight * 0.7)
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])

  if (!show) return null
  return (
    <>
    <nav className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t-2 border-gold bg-card/95 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      {site.phone && (
        <Button asChild variant="outline" className="size-12 border-gold" aria-label={t.bar.call}>
          <a href={telHref(site.phone)}><Phone className="size-5" aria-hidden /></a>
        </Button>
      )}
      <Button asChild variant="outline" className="h-12 flex-1 border-gold text-sm font-bold text-primary uppercase">
        <a href="#menu">{t.bar.menu}</a>
      </Button>
      <Button asChild className="h-12 flex-[2] text-base font-extrabold tracking-widest uppercase">
        <Link to={ROUTES.reservar}>{t.hero.reserve}</Link>
      </Button>
    </nav>

    <nav className="fixed inset-x-0 top-0 z-40 hidden border-b-2 border-gold bg-card/95 backdrop-blur lg:block">
      <div className="mx-auto flex max-w-6xl items-center gap-8 px-4 py-2">
        <button type="button" aria-label={t.nav.top} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} className="mr-auto">
          <Logo className="h-auto w-12" />
        </button>
        <a href="#menu" className="text-sm font-bold text-primary uppercase hover:underline">{t.bar.menu}</a>
        {site.phone && (
          <a href={telHref(site.phone)} className="flex items-center gap-2 text-sm font-bold text-primary">
            <Phone className="size-4 text-gold" aria-hidden />{displayPhone(site.phone)}
          </a>
        )}
        <Button asChild className="h-11 px-10 font-extrabold tracking-widest uppercase">
          <Link to={ROUTES.reservar}>{t.hero.reserve}</Link>
        </Button>
      </div>
    </nav>
    </>
  )
}
