import { hero, profile, stats, toolbelt, ui } from '../content'
import { useLang } from '../lang'
import { ArrowUpRight, Button, Container } from './ui'

const Portrait = () => {
  const { t } = useLang()
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="overflow-hidden rounded-[2rem] bg-black dark:rounded-none dark:bg-transparent">
        <img
          src={profile.photo}
          alt={`${profile.name} – ${t(profile.role)}`}
          width={720}
          height={900}
          fetchPriority="high"
          className="block aspect-[4/5] w-full object-cover dark:[mask-image:radial-gradient(ellipse_75%_80%_at_55%_40%,black_55%,transparent_100%)]"
        />
      </div>
    </div>
  )
}

const Socials = () => {
  const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'X', href: profile.x },
  ].filter((link) => link.href)

  return (
    <ul className="flex items-center gap-1 text-sm text-muted">
      {links.map((link, index) => (
        <li key={link.label} className="flex items-center gap-1">
          {index > 0 && <span aria-hidden="true">/</span>}
          <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 transition-colors duration-200 hover:text-ink">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export const Hero = () => {
  const { t } = useLang()

  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <Container>
        <div className="grid min-h-[calc(100svh-5rem)] items-center gap-10 pt-6 pb-10 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pt-0">
          <div className="order-2 lg:order-1">
            <p className="mb-5 text-lg text-muted">{t(hero.greeting)}</p>
            <h1 id="hero-title" className="mb-6 text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.92] font-semibold tracking-tight">
              {hero.nameLines.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index < hero.nameLines.length - 1 && ' '}
                </span>
              ))}
            </h1>
            <p className="mb-8 flex items-center gap-4 font-display text-xl font-medium sm:text-2xl">
              <span className="h-0.5 w-12 shrink-0 bg-blue" aria-hidden="true" />
              {t(profile.role)}
            </p>
            <p className="mb-10 max-w-lg text-[17px] leading-relaxed text-muted">{t(hero.intro)}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="#work">
                {t(ui.viewWork)}
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:rotate-45" />
              </Button>
              <Button href="#contact" variant="ghost">
                {t(ui.contactMe)}
              </Button>
            </div>

            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-6">
              {stats.map((stat) => (
                <div key={stat.label.de} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{t(stat.label)}</dt>
                  <dd className="font-display text-4xl font-medium tracking-tight">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="order-1 lg:order-2">
            <Portrait />
          </div>
        </div>

        {/* Bas du haut de page : e-mail à gauche, réseaux à droite */}
        <div className="flex flex-col gap-2 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-ink">
            {profile.email}
          </a>
          <Socials />
        </div>
      </Container>

      {/* Rangée d'outils */}
      <div className="border-y border-line">
        <Container>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-7 font-display text-lg font-medium text-muted sm:justify-between sm:text-xl">
            {toolbelt.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
