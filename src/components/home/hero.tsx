import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/logo'
import { Pending, PhotoPlaceholder } from '@/components/pending'
import { Button } from '@/components/ui/button'
import { heroPhotos } from '@/content/home'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'

export function Hero() {
  const [photo, setPhoto] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setPhoto((n) => (n + 1) % heroPhotos.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative flex min-h-[85svh] flex-col items-center justify-between gap-8 px-4 py-8">
      {heroPhotos.map((src, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${photo === i ? 'opacity-100' : 'opacity-0'}`}
        >
          {src ? (
            <img src={src} alt="" className="size-full object-cover" fetchPriority={i === 0 ? 'high' : 'low'} />
          ) : (
            <PhotoPlaceholder label={`foto ${i + 1} de la cabecera`} className={`size-full items-end pb-2 ${i ? 'brightness-95' : ''}`} />
          )}
        </div>
      ))}

      <div aria-hidden="true" />

      <h1 className="text-center"><Logo className="mx-auto h-auto w-72 drop-shadow-xl md:w-96" /></h1>

      <nav className="flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <Button asChild size="lg" className="h-12 px-10 text-base"><Link to={ROUTES.reservar}>{t.hero.reserve}</Link></Button>
        <Button asChild size="lg" variant="outline" className="h-12 border-2 border-gold bg-card px-10 text-base text-primary"><a href="#menu">{t.hero.menu}</a></Button>
        {site.delivery !== false &&
          (site.delivery ? (
            <Button asChild size="lg" variant="outline">
              <a href={site.delivery.url} target="_blank" rel="noopener">{t.hero.delivery}</a>
            </Button>
          ) : (
            <Button size="lg" variant="outline" disabled className="disabled:opacity-100">
              {t.hero.delivery} <Pending>enlace</Pending>
            </Button>
          ))}
      </nav>
    </div>
  )
}
