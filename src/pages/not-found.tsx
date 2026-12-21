import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/content/routes'
import { texts as t } from '@/content/texts'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>{t.notFound.title}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <PageHeader />
      <main className="flex flex-col items-center gap-4 px-4 py-20 text-center">
        <h1 className="text-3xl font-semibold">{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Button asChild><Link to={ROUTES.home}>{t.notFound.back}</Link></Button>
      </main>
    </>
  )
}
