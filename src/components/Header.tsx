import { profile, ui } from '../content'
import { useLang } from '../lang'
import { useTheme } from '../theme'
import { LANGS } from '../types'
import { Container, Moon, Sun } from './ui'

const navItems = [
  { id: 'work', label: ui.nav.work },
  { id: 'process', label: ui.nav.process },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'contact', label: ui.nav.contact },
]

const LangSwitch = () => {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t(ui.language)} className="flex border border-line">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`h-11 w-11 cursor-pointer font-mono text-xs uppercase transition-colors duration-200 ${
            lang === code ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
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
      className="grid size-11 cursor-pointer place-items-center border border-line transition-colors duration-200 hover:border-ink"
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  )
}

export const Header = () => {
  const { t } = useLang()

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:bg-blue-fill focus:px-4 focus:py-2 focus:text-on-blue"
      >
        {t(ui.skipToContent)}
      </a>
      <Container className="flex h-16 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center bg-blue-fill font-mono text-xs font-medium text-on-blue" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-semibold sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Navigation" className="hidden lg:block">
          <ol className="flex gap-6 text-sm">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="group inline-flex min-h-11 items-center text-muted transition-colors duration-200 hover:text-ink">
                  <span className="mr-1.5 font-mono text-xs text-blue">0{index + 1}</span>
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}
