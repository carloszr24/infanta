import type { ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { Pending } from '@/components/pending'
import { Seo } from '@/components/seo'
import { legalTexts, type LegalDoc } from '@/content/legal'
import { site } from '@/content/site'

const VALUES: Record<string, { value: string | null; label: string }> = {
  name: { value: site.name, label: 'nombre comercial' },
  companyName: { value: site.legal.companyName, label: 'razón social' },
  taxId: { value: site.legal.taxId, label: 'NIF/CIF' },
  companyAddress: { value: site.legal.address, label: 'domicilio social' },
  registry: { value: site.legal.registry, label: 'datos registrales' },
  email: { value: site.email, label: 'email' },
  domain: { value: site.origin, label: 'dominio' },
}

/** Sustituye {clave} por el dato del titular, o por un marcador si falta. */
function fill(text: string): ReactNode[] {
  return text.split(/\{(\w+)\}/).map((part, i) => {
    if (i % 2 === 0) return part
    const { value, label } = VALUES[part]
    return value ?? <Pending key={i}>{label}</Pending>
  })
}

export default function Legal({ page }: { page: LegalDoc }) {
  const doc = legalTexts[page]
  return (
    <>
      <Seo page={page} />
      <PageHeader />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="mb-6 text-3xl font-semibold">{doc.title}</h1>
        {doc.sections.map(([heading, body]) => (
          <section key={heading} className="mb-6">
            <h2 className="mb-1 text-lg font-semibold">{heading}</h2>
            <p>{fill(body)}</p>
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
