import { Section } from '@/components/section'
import { gallery } from '@/content/home'
import { texts as t } from '@/content/texts'

/* En móvil se pasa con el dedo; en escritorio se ven las cuatro a la vez. */
export function Gallery() {
  return (
    <Section title={t.gallery.title}>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:px-0">
        {gallery.map(({ src, alt }) => (
          <li key={src} className="w-[78%] shrink-0 snap-center md:w-auto">
            <img src={src} alt={alt} width={640} height={800} loading="lazy" className="aspect-[4/5] h-auto w-full rounded-2xl object-cover" />
          </li>
        ))}
      </ul>
    </Section>
  )
}
