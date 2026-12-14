import { about, aboutIntro, aiNote, profile } from '../content'
import { useLang } from '../lang'
import { Section, SectionHead } from './ui'

export const About = () => {
  const { t } = useLang()

  return (
    <Section id="about">
      <div className="grid gap-14 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <figure data-reveal className="mx-auto w-full max-w-sm lg:mx-0">
          <img
            src={profile.sketch}
            alt=""
            loading="lazy"
            width={720}
            height={990}
            className="block w-full rounded-[2rem] bg-white object-cover grayscale"
          />
        </figure>

        <div>
          <SectionHead index={1} id="about-title" title={t(aboutIntro.title)} />
          <div className="space-y-5 text-lg leading-relaxed">
            {about.map((paragraph) => (
              <p key={paragraph.de} data-reveal>
                {t(paragraph)}
              </p>
            ))}
          </div>

          <dl data-reveal className="mt-10 grid border-t border-line sm:grid-cols-2">
            {aboutIntro.facts.map((fact) => (
              <div key={fact.label.de} className="border-b border-line py-4 sm:odd:pr-6">
                <dt className="mb-1 text-sm text-muted">{t(fact.label)}</dt>
                <dd className="font-medium">{t(fact.value)}</dd>
              </div>
            ))}
          </dl>

          <p data-reveal className="mt-10 border-l-2 border-blue pl-5 text-muted">{t(aiNote)}</p>
        </div>
      </div>
    </Section>
  )
}
