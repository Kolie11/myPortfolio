import { skills, skillsIntro, ui } from '../content'
import { useLang } from '../lang'
import { Section, SectionHead } from './ui'

export const Skills = () => {
  const { t } = useLang()

  // Regroupe les compétences utilisées par groupe ; celles en apprentissage à part
  const inUse = skills.filter((s) => s.status === 'use')
  const groups = [...new Map(inUse.map((s) => [s.group.de, s.group])).values()]
  const learning = skills.filter((s) => s.status === 'learn')

  return (
    <Section id="skills">
      <SectionHead index={4} id="skills-title" title={t(skillsIntro.title)} />

      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.de} data-reveal>
            <h3 className="mb-4 border-b border-line pb-3 font-display text-lg font-semibold">{t(group)}</h3>
            <ul className="space-y-2.5">
              {inUse
                .filter((s) => s.group.de === group.de)
                .map((s) => (
                  <li key={s.name}>{s.name}</li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <div data-reveal className="mt-14 flex flex-col gap-4 rounded-[1.5rem] bg-surface p-6 sm:flex-row sm:items-center sm:gap-8">
        <h3 className="flex shrink-0 items-center gap-3 font-display text-lg font-semibold">
          <span className="h-px w-8 bg-blue" aria-hidden="true" />
          {t(ui.learningNow)}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {learning.map((s) => (
            <li key={s.name} className="rounded-full border border-dashed border-muted px-4 py-1.5 text-sm">
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
