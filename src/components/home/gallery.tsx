import { ContinuousCarousel } from '@/components/continuous-carousel'
import { Section } from '@/components/section'
import { CarouselItem } from '@/components/ui/carousel'
import { gallery } from '@/content/home'
import { texts as t } from '@/content/texts'

export function Gallery() {
  return (
    <Section title={t.gallery.title} bleed>
      <ContinuousCarousel label={t.gallery.title} speed={0.7}>
        {gallery.map(({ src, alt }) => (
          <CarouselItem key={src} className="basis-[72%] sm:basis-2/5 lg:basis-1/4">
            <img src={src} alt={alt} width={640} height={800} loading="lazy" draggable={false} className="aspect-[4/5] h-auto w-full rounded-2xl object-cover select-none" />
          </CarouselItem>
        ))}
      </ContinuousCarousel>
    </Section>
  )
}
