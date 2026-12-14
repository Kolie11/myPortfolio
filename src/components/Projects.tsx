import { useRef, useState } from 'react'
import { projects, projectsIntro, ui } from '../content'
import { useLang } from '../lang'
import { EASE_OUT, MOTION_OK, gsap, useGSAP } from '../motion/gsap'
import type { ProjectCategory } from '../types'
import { ArrowUpRight, Container } from './ui'

type Filter = 'all' | ProjectCategory
const categories: ProjectCategory[] = ['Design', 'React', 'JavaScript', 'HTML/CSS']

// Les autres projets : suite de la section "Projekte" (pas de nouveau numéro)
export const Projects = () => {
  const { t } = useLang()
  const [filter, setFilter] = useState<Filter>('all')
  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter)
  const list = useRef<HTMLUListElement>(null)

  // Les cartes arrivent en cascade, puis rejouent l'animation à chaque changement de filtre
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('li[data-card]', {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: EASE_OUT,
          stagger: 0.07,
          scrollTrigger: { trigger: list.current, start: 'top 88%', once: true },
        })
      })
    },
    { scope: list, dependencies: [filter], revertOnUpdate: true },
  )

  const filters: { id: Filter; label: string }[] = [{ id: 'all', label: t(ui.all) }, ...categories.map((c) => ({ id: c, label: c }))]

  return (
    <section aria-labelledby="projects-title" className="pb-24 sm:pb-32">
      <Container>
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 id="projects-title" className="text-3xl font-semibold tracking-tight">
              {t(projectsIntro.title)}
            </h3>
            <p className="mt-2 text-muted">{t(projectsIntro.text)}</p>
          </div>
          <div role="group" aria-label={t(ui.filterLabel)} className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors duration-200 ${
                  filter === item.id ? 'bg-ink text-bg' : 'border border-line text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <ul ref={list} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.title.de} data-card className="group/card flex flex-col overflow-hidden rounded-[1.5rem] bg-surface transition-[translate] duration-300 ease-out hover:-translate-y-1.5">
              <div className="m-2 grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl bg-surface-2 p-3">
                <img src={project.image} alt={t(project.title)} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover/card:scale-105" />
              </div>
              <div className="flex flex-1 flex-col px-5 pt-3 pb-5">
                <p className="mb-1 text-xs font-medium tracking-wide text-blue uppercase">{project.category}</p>
                <h4 className="mb-2 font-display text-xl font-semibold">{t(project.title)}</h4>
                <p className="mb-4 flex-1 text-[15px] leading-relaxed text-muted">{t(project.text)}</p>
                <p className="mb-4 text-xs text-muted">{project.tech.join(' · ')}</p>
                <div className="flex gap-2">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-bg transition-opacity duration-200 hover:opacity-80"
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
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium transition-colors duration-200 hover:border-ink"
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
      </Container>
    </section>
  )
}
