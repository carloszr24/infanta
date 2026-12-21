import { ContactBar } from '@/components/home/contact-bar'
import { Dietary } from '@/components/home/dietary'
import { Events } from '@/components/home/events'
import { Hero } from '@/components/home/hero'
import { Menu } from '@/components/home/menu'
import { Reviews } from '@/components/home/reviews'
import { Specialties } from '@/components/home/specialties'
import { Story } from '@/components/home/story'
import { Footer } from '@/components/footer'
import { Logo } from '@/components/logo'
import { Seo } from '@/components/seo'
import { texts as t } from '@/content/texts'

export default function Home() {
  return (
    <>
      <Seo page="home" />
      <ContactBar />
      <main className="isolate">
        <Hero />
        <Specialties />
        <Story />
        <Dietary />
        <Events />
        <Reviews />
        <Menu />
        <div className="flex justify-center py-10">
          <button type="button" aria-label={t.nav.top} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo className="h-auto w-40" />
          </button>
        </div>
      </main>
      <Footer />
    </>
  )
}
