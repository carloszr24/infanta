import { BookingForm } from '@/components/booking-form'
import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { PhotoPlaceholder } from '@/components/pending'
import { Seo } from '@/components/seo'
import { mapsQuery, site } from '@/content/site'
import { texts as t } from '@/content/texts'

export default function Reservar() {
  const query = mapsQuery(site)
  return (
    <>
      <Seo page="reservar" />
      <PageHeader />
      <main>
        <h1 className="pt-5 pb-1 text-center text-3xl uppercase">{t.booking.title}</h1>
        <p className="mb-5 px-4 text-center text-sm text-muted-foreground">{t.booking.intro}</p>
        <BookingForm />
        {query ? (
          <iframe
            src={`https://www.google.com/maps?q=${query}&output=embed`}
            title={t.booking.map}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-96 w-full border-0"
          />
        ) : (
          <PhotoPlaceholder label="dirección para el mapa" className="h-96 w-full" />
        )}
      </main>
      <Footer />
    </>
  )
}
