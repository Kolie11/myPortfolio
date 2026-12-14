import { skills, skillsIntro } from '../content'
import { useLang } from '../lang'
import { Section, SectionHead } from './ui'

// Nomenclature ("Stückliste") : un vrai tableau, comme sur un plan
export const Skills = () => {
  const { t } = useLang()
  const { cols, status } = skillsIntro

  return (
    <Section id="skills">
      <SectionHead index={5} id="skills-title" title={t(skillsIntro.title)} text={t(skillsIntro.text)} />

      <div className="overflow-x-auto border border-ink">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <caption className="sr-only">{t(skillsIntro.title)}</caption>
          <thead>
            <tr className="border-b border-ink bg-surface font-mono text-xs tracking-wider text-muted uppercase">
              <th scope="col" className="w-16 px-4 py-3 font-normal">{t(cols.pos)}</th>
              <th scope="col" className="px-4 py-3 font-normal">{t(cols.name)}</th>
              <th scope="col" className="px-4 py-3 font-normal">{t(cols.group)}</th>
              <th scope="col" className="px-4 py-3 font-normal">{t(cols.status)}</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((row, index) => (
              <tr key={row.name} className="border-b border-line last:border-b-0">
                <td className="px-4 py-3 font-mono text-xs text-muted tabular-nums">{String(index + 1).padStart(2, '0')}</td>
                <th scope="row" className="px-4 py-3 font-medium">{row.name}</th>
                <td className="px-4 py-3 text-muted">{t(row.group)}</td>
                <td className="px-4 py-3">
                  {row.status === 'use' ? (
                    <span className="inline-flex items-center gap-2 text-blue">
                      <span className="size-2 bg-blue" aria-hidden="true" />
                      {t(status.use)}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-muted">
                      <span className="size-2 border border-muted" aria-hidden="true" />
                      {t(status.learn)}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
