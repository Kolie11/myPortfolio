import { caseStudies, ui, workIntro } from '../content'
import { useLang } from '../lang'
import type { CaseStudy } from '../types'
import { ArrowUpRight, Section, SectionHead } from './ui'

const Visual = ({ study, index }: { study: CaseStudy; index: number }) => {
  const { t } = useLang()
  if (study.image) {
    return <img src={study.image} alt={t(study.title)} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
  }
  // Tant qu'il n'y a pas de capture : un grand numéro sur fond gris
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-2xl bg-surface-2 p-6">
      <span className="font-display text-[7rem] leading-none font-semibold text-line">0{index + 1}</span>
      <span className="text-sm text-muted">{t(ui.imagePending)}</span>
    </div>
  )
}

const CaseStudyRow = ({ study, index }: { study: CaseStudy; index: number }) => {
  const { t } = useLang()

  return (
    <article aria-labelledby={`case-${study.id}`} className="grid gap-10 rounded-[2rem] bg-surface p-5 sm:p-8 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:p-10">
      <Visual study={study} index={index} />

      <div className="flex flex-col">
        <p className="mb-3 text-sm text-muted">
          {t(study.role)}
          {study.period && <span> · {study.period}</span>}
        </p>
        <h3 id={`case-${study.id}`} className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t(study.title)}
        </h3>
        <p className="mb-8 text-lg leading-relaxed text-muted">{t(study.summary)}</p>

        <dl className="grid gap-6 border-t border-line pt-6 text-[15px] leading-relaxed sm:grid-cols-2">
          <div>
            <dt className="mb-1.5 font-display font-semibold">{t(ui.problem)}</dt>
            <dd className="text-muted">{t(study.problem)}</dd>
          </div>
          <div>
            <dt className="mb-1.5 font-display font-semibold">{t(ui.result)}</dt>
            <dd className="text-muted">{t(study.result)}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="mb-1.5 font-display font-semibold">{t(ui.approach)}</dt>
            <dd>
              <ol className="space-y-1.5 text-muted">
                {study.approach.map((step, stepIndex) => (
                  <li key={step.de} className="flex gap-3">
                    <span className="font-display text-blue tabular-nums">0{stepIndex + 1}</span>
                    {t(step)}
                  </li>
                ))}
              </ol>
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-sm text-muted">{study.tech.join(' · ')}</p>
          {study.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="group ml-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium transition-colors duration-200 hover:border-ink"
            >
              {t(link.label)}
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:rotate-45" />
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export const CaseStudies = () => {
  const { t } = useLang()
  return (
    <Section id="work">
      <SectionHead index={2} id="work-title" title={t(workIntro.title)} text={t(workIntro.text)} />
      <div className="space-y-6">
        {caseStudies.map((study, index) => (
          <CaseStudyRow key={study.id} study={study} index={index} />
        ))}
      </div>
    </Section>
  )
}
