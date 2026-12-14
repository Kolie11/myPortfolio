import { caseStudies, ui, workIntro } from '../content'
import { useLang } from '../lang'
import type { CaseStudy } from '../types'
import { ArrowUpRight, Section, SectionHead } from './ui'

const letters = ['A', 'B', 'C', 'D', 'E']

const Figure = ({ study, letter }: { study: CaseStudy; letter: string }) => {
  const { t } = useLang()
  return (
    <figure>
      {study.image ? (
        <img
          src={study.image}
          alt={t(study.title)}
          loading="lazy"
          className="aspect-[4/3] w-full border border-line object-cover"
        />
      ) : (
        <div className="hatch grid aspect-[4/3] place-items-center border border-line bg-surface">
          <span className="bg-bg px-3 py-1 font-mono text-xs text-muted">{t(ui.imagePending)}</span>
        </div>
      )}
      <figcaption className="mt-2 font-mono text-xs text-muted">
        {t(ui.figure)} {letter} — {t(study.title)}
      </figcaption>
    </figure>
  )
}

const Sheet = ({ study, letter }: { study: CaseStudy; letter: string }) => {
  const { t } = useLang()

  const meta = [
    { label: ui.role, value: t(study.role) },
    { label: ui.period, value: study.period },
    { label: ui.stack, value: study.tech.join(' · ') },
  ].filter((row) => row.value)

  return (
    <article className="border border-ink bg-bg" aria-labelledby={`case-${study.id}`}>
      {/* Bandeau du haut, comme l'en-tête d'une planche */}
      <div className="flex items-center justify-between border-b border-ink px-5 py-2 font-mono text-xs text-muted">
        <span>
          <span className="text-blue">{letter}</span> / {String(caseStudies.length).padStart(2, '0')}
        </span>
        <span>{study.period}</span>
      </div>

      <div className="grid gap-10 p-5 sm:p-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <Figure study={study} letter={letter} />
          <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
            {meta.map((row) => (
              <div key={row.label.de} className="grid grid-cols-[6rem_1fr] gap-3 py-2.5">
                <dt className="font-mono text-xs text-muted uppercase">{t(row.label)}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 id={`case-${study.id}`} className="mb-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {t(study.title)}
          </h3>
          <p className="mb-8 text-lg leading-relaxed text-muted">{t(study.summary)}</p>

          <div className="grid gap-x-8 gap-y-6 border-t border-line pt-6 md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-mono text-xs tracking-wider text-blue uppercase">{t(ui.problem)}</h4>
              <p className="text-[15px] leading-relaxed">{t(study.problem)}</p>
            </div>
            <div className="md:col-start-2 md:row-span-2 md:row-start-1">
              <h4 className="mb-2 font-mono text-xs tracking-wider text-blue uppercase">{t(ui.approach)}</h4>
              <ol className="space-y-2 text-[15px] leading-relaxed">
                {study.approach.map((step, index) => (
                  <li key={step.de} className="grid grid-cols-[1.5rem_1fr]">
                    <span className="font-mono text-xs text-muted">{index + 1}.</span>
                    {t(step)}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h4 className="mb-2 font-mono text-xs tracking-wider text-blue uppercase">{t(ui.result)}</h4>
              <p className="text-[15px] leading-relaxed">{t(study.result)}</p>
            </div>
          </div>

          {study.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {study.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-ink px-4 text-sm font-medium transition-colors duration-200 hover:border-blue hover:text-blue"
                >
                  {t(link.label)}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export const CaseStudies = () => {
  const { t } = useLang()
  return (
    <Section id="work">
      <SectionHead index={1} id="work-title" title={t(workIntro.title)} text={t(workIntro.text)} />
      <div className="space-y-10">
        {caseStudies.map((study, index) => (
          <Sheet key={study.id} study={study} letter={letters[index] ?? String(index + 1)} />
        ))}
      </div>
    </Section>
  )
}
