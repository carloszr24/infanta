import { Star } from 'lucide-react'
import { ContinuousCarousel } from '@/components/continuous-carousel'
import { Section } from '@/components/section'
import { CarouselItem } from '@/components/ui/carousel'
import { reviews } from '@/content/home'
import { texts as t } from '@/content/texts'

const SOURCES = [
  { key: 'google', name: 'Google', max: 5 },
  { key: 'tripadvisor', name: 'TripAdvisor', max: 5 },
  { key: 'thefork', name: 'TheFork', max: 10 },
] as const

function Stars({ className }: { className: string }) {
  return (
    <span role="img" aria-label={`5 ${t.reviews.stars}`} className="flex gap-0.5 text-gold">
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className={`fill-current ${className}`} aria-hidden />)}
    </span>
  )
}

export function Reviews() {
  // Sin reseñas todavía, la sección no se enseña
  if (!reviews.items.length) return null

  return (
    <Section title={t.reviews.title}>
      <ul className="mb-7 flex flex-wrap justify-center gap-8">
        {SOURCES.map(({ key, name, max }) => {
          const rating = reviews.ratings[key]
          if (!rating) return null
          const score = `${rating.score.toLocaleString('es-ES')}/${max}`
          return (
            <li key={key} className="flex flex-col items-center gap-2">
              <span className="text-5xl font-extrabold text-primary">{score}</span>
              {rating.score === max && <Stars className="size-7" />}
              <span className="text-sm font-bold text-primary uppercase">
                {t.reviews.on}{' '}
                {rating.url ? <a href={rating.url} target="_blank" rel="noopener" className="underline">{name}</a> : name}
              </span>
            </li>
          )
        })}
      </ul>

      <ContinuousCarousel label={t.reviews.title} speed={0.5} pauseOnHover>
        {reviews.items.map((review) => (
          <CarouselItem key={review.id} className="basis-[82%] sm:basis-1/2 lg:basis-1/3">
            <figure className="flex h-full flex-col gap-3 rounded-2xl border bg-card p-5 select-none">
              <Stars className="size-4" />
              <blockquote className="grow text-sm leading-relaxed">“{review.text}”</blockquote>
              <figcaption className="text-sm font-bold text-primary">{review.author} <span className="font-normal text-muted-foreground">· {review.source}</span></figcaption>
            </figure>
          </CarouselItem>
        ))}
      </ContinuousCarousel>

      <div className="mt-5 space-y-2 text-center">
        {reviews.allReviewsUrl && (
          <p><a href={reviews.allReviewsUrl} target="_blank" rel="noopener" className="underline">{t.reviews.all}</a></p>
        )}
        {reviews.checkedOn && (
          <p className="text-xs text-muted-foreground">{t.reviews.source} {new Date(reviews.checkedOn).toLocaleDateString('es-ES')}</p>
        )}
      </div>
    </Section>
  )
}
