import { createContext, use, useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Pending } from '@/components/pending'
import { ROUTES } from '@/content/routes'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { startAnalytics, stopAnalytics } from '@/lib/analytics'

const KEY = 'cookies'
type Choice = 'accepted' | 'rejected'

function readChoice(): Choice | null {
  try {
    const saved = localStorage.getItem(KEY)
    return saved === 'accepted' || saved === 'rejected' ? saved : null
  } catch {
    return null
  }
}

/** openSettings es null cuando no hay analítica y por tanto nada que configurar. */
const Context = createContext<{ openSettings: (() => void) | null }>({ openSettings: null })
export const useConsent = () => use(Context)

export function ConsentProvider({ children }: { children: ReactNode }) {
  const enabled = site.ga4Id !== false
  const [choice, setChoice] = useState<Choice | null>(readChoice)
  const [open, setOpen] = useState(() => readChoice() === null)

  useEffect(() => {
    if (!site.ga4Id) return
    if (choice === 'accepted') startAnalytics(site.ga4Id)
    if (choice === 'rejected') stopAnalytics(site.ga4Id)
  }, [choice])

  const decide = (next: Choice) => {
    try { localStorage.setItem(KEY, next) } catch { /* se preguntará otra vez */ }
    setChoice(next)
    setOpen(false)
  }

  return (
    <Context value={{ openSettings: enabled ? () => setOpen(true) : null }}>
      {children}
      {enabled && open && <Banner decide={decide} />}
    </Context>
  )
}

function Banner({ decide }: { decide: (choice: Choice) => void }) {
  return (
    <section
      aria-label={t.footer.cookies}
      className="fixed inset-x-2 bottom-2 z-50 mx-auto max-w-xl rounded-lg border-2 border-gold bg-card p-4 shadow-xl"
    >
      <p className="text-sm">
        {t.consent.text}{' '}
        <Link to={ROUTES.cookies} className="underline">{t.consent.more}</Link>
      </p>
      {!site.ga4Id && <p className="mt-2"><Pending>ID de Google Analytics 4</Pending></p>}
      {/* Los dos botones con el mismo estilo y tamaño: rechazar es tan fácil como aceptar */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button onClick={() => decide('rejected')}>{t.consent.reject}</Button>
        <Button onClick={() => decide('accepted')}>{t.consent.accept}</Button>
      </div>
    </section>
  )
}
