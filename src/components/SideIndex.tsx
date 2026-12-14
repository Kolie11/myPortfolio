import { useEffect, useState } from 'react'
import { ui } from '../content'
import { useLang } from '../lang'
import { navItems } from './Header'

// Index vertical 01–05 à droite de l'écran (grand écran), qui suit la section visible
export const SideIndex = () => {
  const { t } = useLang()
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label={t(ui.sections)} className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col items-center">
        {navItems.map((item, index) => {
          const isActive = active === item.id
          return (
            <li key={item.id} className="flex flex-col items-center">
              {index > 0 && <span className="my-1 h-4 w-px bg-line" aria-hidden="true" />}
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`grid size-11 place-items-center font-display text-sm tabular-nums transition-colors duration-200 ${
                  isActive ? 'font-semibold text-blue' : 'text-muted hover:text-ink'
                }`}
              >
                0{index + 1}
                <span className="sr-only"> – {t(item.label)}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
