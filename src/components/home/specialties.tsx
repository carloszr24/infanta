import Autoplay from 'embla-carousel-autoplay'
import { useState } from 'react'
import { Pending, PhotoPlaceholder } from '@/components/pending'
import { Section } from '@/components/section'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { specialties } from '@/content/home'
import { texts as t } from '@/content/texts'

export function Specialties() {
  const [plugins] = useState(() =>
    matchMedia('(prefers-reduced-motion: reduce)').matches
      ? []
      : [Autoplay({ delay: 8000, stopOnInteraction: false, stopOnMouseEnter: true })],
  )

  return (
    <Section title={t.specialties.title}>
      <Carousel opts={{ loop: true, align: 'start' }} plugins={plugins} aria-label={t.specialties.title}>
        <CarouselContent className="cursor-grab active:cursor-grabbing">
          {specialties.map((item, i) => (
            <CarouselItem key={item.id} className="basis-4/5 sm:basis-1/2 lg:basis-1/4">
              <article className="h-full overflow-hidden rounded-lg border bg-card text-center shadow-sm select-none">
                {item.image ? (
                  <img src={item.image} alt={item.title ? item.title : ''} loading="lazy" draggable={false} className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <PhotoPlaceholder label={`foto ${i + 1}`} className="aspect-[4/3] w-full" />
                )}
                <div className="space-y-1 p-4">
                  <h3 className="font-serif text-xl font-semibold text-primary">{item.title ? item.title : <Pending>{`especialidad ${i + 1}`}</Pending>}</h3>
                  <p className="text-sm text-muted-foreground">{item.text ? item.text : <Pending>una frase</Pending>}</p>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Section>
  )
}
