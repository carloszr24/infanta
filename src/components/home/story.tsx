import { Ornament } from '@/components/ornament'
import { Pending } from '@/components/pending'
import { story } from '@/content/home'
import { texts as t } from '@/content/texts'

export function Story() {
  if (!story) {
    return (
      <section className="px-4 py-14 text-center">
        <h2 className="mb-3 text-2xl uppercase">{t.story.title}</h2>
        <Pending>historia del local</Pending>
      </section>
    )
  }
  return (
    <section className="mx-auto grid w-full max-w-5xl items-center gap-7 px-4 py-11 md:grid-cols-2 md:gap-10 md:py-20 lg:max-w-6xl lg:gap-16 lg:py-16">
      <div className="text-center md:text-left">
        <h2 className="mb-4 text-2xl text-balance uppercase md:text-4xl">
          <span className="block">{story.titleLine1}</span>{' '}
          <span className="block text-gold-ink">{story.titleLine2}</span>
        </h2>
        <Ornament className="mb-5 md:justify-start" />
        <p className="leading-relaxed">{story.body}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {story.images.map(({ src, alt }, i) => (
          <img key={src} src={src} alt={alt} width={640} height={800} loading="lazy" className={`aspect-[4/5] h-auto w-full rounded-xl object-cover shadow-md ${i ? 'mt-8' : 'mb-8'}`} />
        ))}
      </div>
    </section>
  )
}
