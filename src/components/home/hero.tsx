import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/logo'
import { Pending } from '@/components/pending'
import { Button } from '@/components/ui/button'
import { heroPhotos } from '@/content/home'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'

export function Hero() {
  const [step, setStep] = useState(0)
  const photo = step % heroPhotos.length

  useEffect(() => {
    const timer = setInterval(() => setStep((n) => n + 1), 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative flex min-h-[86svh] flex-col justify-end overflow-hidden bg-primary">
      {heroPhotos.map((src, i) => (
        <div
          key={src}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-1000 ${photo === i ? 'opacity-100' : 'opacity-0'}`}
        >
          {/* Cada foto se descarga justo antes de que le toque */}
          {i <= step + 1 && <img src={src} alt="" className="size-full object-cover" fetchPriority={i === 0 ? 'high' : 'low'} />}
        </div>
      ))}
      {/* Velo abajo para que se lea el texto sin apagar los platos */}
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-primary from-5% via-primary/55 via-45% to-transparent" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-5 pt-6 pb-8 text-center text-primary-foreground md:pb-14">
        <Logo className="h-auto w-32 drop-shadow-xl md:w-44" />
        <h1 className="max-w-3xl text-3xl leading-tight text-balance !text-primary-foreground uppercase md:text-5xl">{t.hero.title}</h1>
        <div className="flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <Button asChild size="lg" className="h-14 bg-gold px-14 text-lg font-extrabold tracking-widest text-primary uppercase shadow-xl hover:bg-gold/90">
            <Link to={ROUTES.reservar}>{t.hero.reserve}</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 border-2 border-primary-foreground/70 bg-primary/30 px-10 text-base font-bold text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <a href="#menu">{t.hero.menu}</a>
          </Button>
          {site.delivery !== false &&
            (site.delivery ? (
              <Button asChild size="lg" variant="outline" className="h-14">
                <a href={site.delivery.url} target="_blank" rel="noopener">{t.hero.delivery}</a>
              </Button>
            ) : (
              <Button size="lg" variant="outline" disabled className="h-14 disabled:opacity-100">
                {t.hero.delivery} <Pending>enlace</Pending>
              </Button>
            ))}
        </div>
      </div>
    </div>
  )
}
