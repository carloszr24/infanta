import type { ReactNode } from 'react'
import { Ornament } from '@/components/ornament'

export function Section({ id, title, children }: { id?: string; title?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-4 py-14 md:py-20">
      {title && (
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-4xl font-semibold text-balance md:text-5xl">{title}</h2>
          <Ornament />
        </div>
      )}
      {children}
    </section>
  )
}
