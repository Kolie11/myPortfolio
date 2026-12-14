import { useState } from 'react'
import { projects, projectsIntro, ui } from '../content'
import { useLang } from '../lang'
import type { ProjectCategory } from '../types'
import { ArrowUpRight, Section, SectionHead } from './ui'

type Filter = 'all' | ProjectCategory
const categories: ProjectCategory[] = ['Design', 'React', 'JavaScript', 'HTML/CSS']

export const Projects = () => {
  const { t } = useLang()
  const [filter, setFilter] = useState<Filter>('all')
  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  const filters: { id: Filter; label: string }[] = [{ id: 'all', label: t(ui.all) }, ...categories.map((c) => ({ id: c, label: c }))]

  return (
    <Section id="projects" className="border-y border-line bg-surface/70">
      <SectionHead index={2} id="projects-title" title={t(projectsIntro.title)} text={t(projectsIntro.text)} />

      <div role="group" aria-label={t(ui.filterLabel)} className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
            className={`min-h-11 cursor-pointer border px-4 font-mono text-xs uppercase transition-colors duration-200 ${
              filter === item.id ? 'border-ink bg-ink text-bg' : 'border-line bg-bg text-muted hover:border-ink hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.title.de} className="flex flex-col border-r border-b border-line bg-bg">
            <div className="grid aspect-[16/10] place-items-center overflow-hidden border-b border-line bg-surface p-3">
              <img src={project.image} alt={t(project.title)} loading="lazy" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="mb-1 font-mono text-xs text-blue uppercase">{project.category}</p>
              <h3 className="mb-2 text-lg font-semibold">{t(project.title)}</h3>
              <p className="mb-4 flex-1 text-[15px] leading-relaxed text-muted">{t(project.text)}</p>
              <p className="mb-4 font-mono text-xs text-muted">{project.tech.join(' · ')}</p>
              <div className="flex gap-2">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 border border-ink px-3 text-sm font-medium transition-colors duration-200 hover:border-blue hover:text-blue"
                >
                  {project.category === 'Design' ? 'Figma' : t(ui.demo)}
                  <ArrowUpRight />
                  <span className="sr-only">– {t(project.title)}</span>
                </a>
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 border border-line px-3 text-sm text-muted transition-colors duration-200 hover:border-ink hover:text-ink"
                  >
                    {t(ui.code)}
                    <ArrowUpRight />
                    <span className="sr-only">– {t(project.title)}</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
