import { education, jobs, ui } from '../content'
import { useLang } from '../lang'
import { Section, SectionHead } from './ui'

export const Experience = () => {
  const { t } = useLang()
  return (
    <Section id="experience" className="bg-surface">
      <SectionHead index={3} id="experience-title" title={t(ui.nav.experience)} />

      <ol>
        {jobs.map((job) => (
          <li key={job.company + job.period} data-reveal className="grid gap-3 border-t border-line py-8 md:grid-cols-[14rem_1fr] md:gap-10">
            <p className="text-sm text-muted tabular-nums">{job.period}</p>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{t(job.title)}</h3>
              <p className="mb-3 text-blue">{job.company}</p>
              <ul className="space-y-1.5 text-[15px] leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point.de}>{t(point)}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 data-reveal className="mt-16 mb-6 font-display text-2xl font-semibold">{t(ui.education)}</h3>
      <ol>
        {education.map((item) => (
          <li key={item.school} data-reveal className="grid gap-2 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10">
            <p className="text-sm text-muted tabular-nums">{t(item.period)}</p>
            <p>
              <span className="font-display text-lg font-semibold">{t(item.title)}</span>
              <span className="block text-muted">{item.school}</span>
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
