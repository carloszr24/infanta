import AutoScroll from 'embla-carousel-auto-scroll'
import { useState, type ReactNode } from 'react'
import { Carousel, CarouselContent } from '@/components/ui/carousel'

/**
 * Pasa sin parar y se puede arrastrar con el dedo. Quien tenga activado
 * «reducir movimiento» en su equipo lo ve quieto.
 */
export function ContinuousCarousel({ label, speed = 0.9, pauseOnHover = false, children }: {
  label: string; speed?: number; pauseOnHover?: boolean; children: ReactNode
}) {
  const [plugins] = useState(() =>
    matchMedia('(prefers-reduced-motion: reduce)').matches
      ? []
      : [AutoScroll({ speed, startDelay: 0, stopOnInteraction: false, stopOnMouseEnter: pauseOnHover, stopOnFocusIn: false })],
  )

  return (
    <Carousel opts={{ loop: true, align: 'start', dragFree: true }} plugins={plugins} aria-label={label}>
      <CarouselContent className="cursor-grab active:cursor-grabbing">{children}</CarouselContent>
    </Carousel>
  )
}
