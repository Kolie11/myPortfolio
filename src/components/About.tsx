import { about, aboutIntro, titleBlock } from '../content'
import { useLang } from '../lang'
import { Section, SectionHead } from './ui'

export const About = () => {
  const { t } = useLang()
  const languages = titleBlock.find((row) => row.label.de === 'Sprachen')

  return (
    <Section id="about" className="border-y border-line bg-surface/70">
      <SectionHead index={6} id="about-title" title={t(aboutIntro.title)} />
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-5 text-lg leading-relaxed">
          {about.map((paragraph) => (
            <p key={paragraph.de}>{t(paragraph)}</p>
          ))}
        </div>
        {languages && (
          <dl className="self-start border border-ink bg-bg p-5">
            <dt className="mb-2 font-mono text-xs tracking-wider text-muted uppercase">{t(languages.label)}</dt>
            <dd className="font-medium">{t(languages.value)}</dd>
          </dl>
        )}
      </div>
    </Section>
  )
}
