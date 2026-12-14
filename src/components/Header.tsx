import { useCallback, useEffect, useRef, useState } from 'react'
import { profile, ui } from '../content'
import { useLang } from '../lang'
import { useTheme } from '../theme'
import { LANGS } from '../types'
import { Container, Moon, Sun } from './ui'

export const navItems = [
  { id: 'about', label: ui.nav.about },
  { id: 'work', label: ui.nav.work },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'contact', label: ui.nav.contact },
]

const LangSwitch = () => {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t(ui.language)} className="flex">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`h-11 w-9 cursor-pointer font-display text-sm font-medium uppercase transition-colors duration-200 ${
            lang === code ? 'text-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLang()
  const label = theme === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark)
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-200 hover:text-ink"
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  )
}

// Menu plein écran avec les sections numérotées
const MenuOverlay = ({ onClose }: { onClose: () => void }) => {
  const { t } = useLang()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div id="menu" role="dialog" aria-modal="true" aria-label={t(ui.menu)} className="fixed inset-0 z-50 overflow-y-auto bg-bg">
      <Container className="flex h-16 items-center justify-end sm:h-20">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex min-h-11 cursor-pointer items-center gap-3 font-display text-sm font-medium tracking-wide uppercase"
        >
          {t(ui.close)}
          <span className="relative block size-6" aria-hidden="true">
            <span className="absolute top-1/2 left-0 h-px w-6 rotate-45 bg-ink" />
            <span className="absolute top-1/2 left-0 h-px w-6 -rotate-45 bg-ink" />
          </span>
        </button>
      </Container>
      <Container>
        <nav aria-label={t(ui.sections)}>
          <ol className="mt-8 space-y-2 sm:mt-12">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={onClose}
                  className="flex items-baseline gap-5 py-1 font-display text-5xl font-semibold tracking-tight transition-colors duration-200 hover:text-blue sm:text-7xl"
                >
                  <span className="text-base font-medium text-muted tabular-nums">0{index + 1}</span>
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </div>
  )
}

export const Header = () => {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback(() => {
    setOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:rounded-full focus:bg-blue-fill focus:px-4 focus:py-2 focus:text-on-blue"
      >
        {t(ui.skipToContent)}
      </a>
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <a href="#top" className="flex min-h-11 items-center gap-3">
          <span className="font-display text-lg font-semibold tracking-tight whitespace-nowrap sm:text-xl">
            {/* Nom complet ; version courte sur les petits écrans */}
            <span className="sm:hidden" aria-hidden="true">
              F. M. Kolie
            </span>
            <span className="sr-only sm:not-sr-only">{profile.name}</span>
            <span className="text-blue" aria-hidden="true">
              .
            </span>
          </span>
          <span className="hidden items-center gap-2 text-xs text-muted md:flex">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {t(ui.available)}
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-3">
          <LangSwitch />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu"
            className="flex min-h-11 cursor-pointer items-center gap-3 pl-2 font-display text-sm font-medium tracking-wide uppercase"
          >
            <span className="sr-only sm:not-sr-only">{t(ui.menu)}</span>
            <span className="flex w-7 flex-col gap-1.5" aria-hidden="true">
              <span className="h-px w-7 bg-ink" />
              <span className="h-px w-5 self-end bg-ink" />
            </span>
          </button>
        </div>
      </Container>
      {open && <MenuOverlay onClose={closeMenu} />}
    </header>
  )
}
