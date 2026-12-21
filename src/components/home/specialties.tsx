import AutoScroll from 'embla-carousel-auto-scroll'
import { useState } from 'react'
import { Section } from '@/components/section'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { specialties } from '@/content/home'
import { CATEGORIES, menu, type Dish } from '@/content/menu'
import { texts as t } from '@/content/texts'
import { euros } from '@/lib/format'

const dishes: Dish[] = CATEGORIES.flatMap((category) => menu[category].dishes)
const price = ({ prices }: Dish) =>
  prices.tapa ? `${t.menu.sizes.tapa} ${euros(prices.tapa)}` : prices.racion ? euros(prices.racion) : ''

export function Specialties() {
  const [plugins] = useState(() =>
    matchMedia('(prefers-reduced-motion: reduce)').matches
      ? []
      : [AutoScroll({ speed: 0.9, startDelay: 0, stopOnInteraction: false, stopOnMouseEnter: false, stopOnFocusIn: false })],
  )

  return (
    <Section title={t.specialties.title}>
      <Carousel opts={{ loop: true, align: 'start' }} plugins={plugins} aria-label={t.specialties.title}>
        <CarouselContent className="cursor-grab active:cursor-grabbing">
          {specialties.map(({ dishId, image }) => {
            const dish = dishes.find((d) => d.id === dishId)
            if (!dish) return null
            return (
              <CarouselItem key={dishId} className="basis-[68%] sm:basis-2/5 lg:basis-1/4">
                <article className="h-full overflow-hidden rounded-xl border bg-card text-center shadow-sm select-none">
                  <img src={image} alt={dish.name} width={640} height={640} loading="lazy" draggable={false} className="aspect-square h-auto w-full object-cover" />
                  <div className="space-y-1 p-4">
                    <h3 className="font-bold text-primary">{dish.name}</h3>
                    <p className="text-sm font-semibold text-gold-ink">{price(dish)}</p>
                  </div>
                </article>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
    </Section>
  )
}
