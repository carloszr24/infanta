import { Pending } from '@/components/pending'
import { Section } from '@/components/section'
import { story } from '@/content/home'
import { texts as t } from '@/content/texts'

export function Story() {
  return (
    <Section
      title={
        story ? (
          <><span className="block">{story.titleLine1}</span><span className="block">{story.titleLine2}</span></>
        ) : (
          <><span className="block">{t.story.title}</span><span className="block"><Pending>segunda línea del título</Pending></span></>
        )
      }
    >
      <p className="mx-auto max-w-2xl text-center">{story ? story.body : <Pending>historia del local</Pending>}</p>
    </Section>
  )
}
