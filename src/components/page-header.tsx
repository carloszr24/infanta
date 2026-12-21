import { Link } from 'react-router'
import { Logo } from '@/components/logo'
import { ROUTES } from '@/content/routes'
import { texts as t } from '@/content/texts'

/** Cabecera de las páginas de apoyo: logo que vuelve a la portada. */
export function PageHeader() {
  return (
    <header className="flex flex-col items-center gap-4 border-b px-4 py-3 md:py-6">
      <Link to={ROUTES.home} aria-label={t.nav.home}><Logo className="h-auto w-24 md:w-32" /></Link>
    </header>
  )
}
