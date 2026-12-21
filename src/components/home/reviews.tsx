import { Pending } from '@/components/pending'
import { Section } from '@/components/section'
import { reviews, type Review } from '@/content/home'
import { texts as t } from '@/content/texts'

const SOURCES = [
  { key: 'google', name: 'Google', max: 5 },
  { key: 'tripadvisor', name: 'TripAdvisor', max: 5 },
  { key: 'thefork', name: 'TheFork', max: 10 },
] as const

export function Reviews() {
  const items: (Review | null)[] = reviews.items.length ? reviews.items : [null, null, null, null]

  const rated = SOURCES.filter(({ key }) => reviews.ratings[key] !== false)
  // Sin reseñas ni puntuaciones todavía, la sección no se enseña
  if (!reviews.items.length && !rated.length) return null

  return (
    <Section title={t.reviews.title}>
      {rated.length > 0 && (
      <>
      <ul className="grid gap-3 sm:grid-cols-3">
        {rated.map(({ key, name, max }) => {
          const rating = reviews.ratings[key]
          return (
            <li key={key} className="rounded-lg border p-4 text-center">
              <p className="font-semibold">{name}</p>
              {rating ? (
                <a href={rating.url} target="_blank" rel="noopener" className="text-2xl">
                  {rating.score.toLocaleString('es-ES')}/{max}
                </a>
              ) : (
                <Pending>puntuación</Pending>
              )}
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        {t.reviews.checked}{' '}
        {reviews.checkedOn ? new Date(reviews.checkedOn).toLocaleDateString('es-ES') : <Pending>fecha de consulta</Pending>}
      </p>
      </>
      )}

      <div className={`marquee overflow-hidden ${rated.length ? 'mt-8' : ''}`} tabIndex={0}>
        <div className="marquee-track">
          {/* La segunda copia solo sirve para que la cinta no tenga corte */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className={`flex gap-4 pr-4 ${copy ? 'marquee-copy' : ''}`}>
              {items.map((review, i) => (
                <li key={review?.id ?? i} className="w-72 shrink-0 rounded-lg border bg-card p-4 text-sm">
                  {review ? (
                    <figure>
                      <blockquote>“{review.text}”</blockquote>
                      <figcaption className="mt-2 font-medium">{review.author} · {review.source}</figcaption>
                    </figure>
                  ) : (
                    <Pending>reseña real</Pending>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center">
        {reviews.allReviewsUrl ? (
          <a href={reviews.allReviewsUrl} target="_blank" rel="noopener" className="underline">{t.reviews.all}</a>
        ) : (
          <>{t.reviews.all} <Pending>enlace</Pending></>
        )}
      </p>
    </Section>
  )
}
