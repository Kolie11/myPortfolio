import { education, jobs, ui } from '../content'
import { useLang } from '../lang'
import { Section, SectionHead } from './ui'

const educationTitle = { de: 'Ausbildung', en: 'Education', fr: 'Formation' }

export const Experience = () => {
  const { t } = useLang()
  return (
    <Section id="experience" className="border-y border-line bg-surface/70">
      <SectionHead index={4} id="experience-title" title={t(ui.nav.experience)} />

      <ol>
        {jobs.map((job) => (
          <li key={job.company + job.period} className="grid gap-2 border-b border-line py-6 md:grid-cols-[12rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-blue tabular-nums">{job.period}</p>
            <div>
              <h3 className="text-xl font-semibold">
                {t(job.title)} <span className="font-normal text-muted">— {job.company}</span>
              </h3>
              <ul className="mt-2 space-y-1 text-[15px] leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point.de} className="grid grid-cols-[1rem_1fr]">
                    <span aria-hidden="true">–</span>
                    {t(point)}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 mb-4 font-mono text-xs tracking-wider text-muted uppercase">{t(educationTitle)}</h3>
      <ol className="border-t border-ink">
        {education.map((item) => (
          <li key={item.school} className="grid gap-2 border-b border-line py-5 md:grid-cols-[12rem_1fr] md:gap-8">
            <p className="font-mono text-sm text-muted tabular-nums">{t(item.period)}</p>
            <p>
              <span className="font-semibold">{t(item.title)}</span> <span className="text-muted">— {item.school}</span>
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
