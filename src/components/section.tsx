import type { ReactNode } from 'react'
import { Ornament } from '@/components/ornament'

export function Section({ id, title, children }: { id?: string; title?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-4 py-11 md:py-20">
      {title && (
        <div className="mb-7 text-center md:mb-10">
          <h2 className="mb-3 text-2xl text-balance uppercase md:text-4xl">{title}</h2>
          <Ornament />
        </div>
      )}
      {children}
    </section>
  )
}
