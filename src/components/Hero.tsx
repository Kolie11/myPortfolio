import { hero, profile, titleBlock, ui } from '../content'
import { useLang } from '../lang'
import { ArrowRight, Button, Container, Download } from './ui'

// Repères de coupe aux quatre coins (comme sur un tirage technique)
const CropMarks = () => (
  <span aria-hidden="true">
    <span className="absolute -top-3 -left-3 h-6 w-px bg-ink" />
    <span className="absolute -top-3 -left-3 h-px w-6 bg-ink" />
    <span className="absolute -top-3 -right-3 h-6 w-px bg-ink" />
    <span className="absolute -top-3 -right-3 h-px w-6 bg-ink" />
    <span className="absolute -bottom-3 -left-3 h-6 w-px bg-ink" />
    <span className="absolute -bottom-3 -left-3 h-px w-6 bg-ink" />
    <span className="absolute -right-3 -bottom-3 h-6 w-px bg-ink" />
    <span className="absolute -right-3 -bottom-3 h-px w-6 bg-ink" />
  </span>
)

// Positions verticales des annotations (en % de la hauteur du portrait)
const calloutTops = ['14%', '36%', '58%', '80%']

const Portrait = () => {
  const { t } = useLang()
  return (
    <figure className="relative">
      <div className="relative mx-auto max-w-[280px] sm:max-w-sm lg:mr-0 lg:ml-auto lg:max-w-[300px]">
        <CropMarks />
        <img
          src={profile.photo}
          alt={`${profile.name} – ${t(profile.role)}`}
          width={720}
          height={990}
          className="block w-full border border-line bg-white object-cover grayscale"
        />
        {/* Annotations avec lignes de rappel (grand écran) */}
        <ol className="pointer-events-none absolute inset-y-0 right-full hidden w-48 lg:block" aria-hidden="true">
          {hero.callouts.map((callout, index) => (
            <li key={callout.de} className="absolute right-0 flex w-full items-center" style={{ top: calloutTops[index] }}>
              <span className="mr-2 min-w-0 flex-1 text-right font-mono text-xs leading-snug break-words hyphens-auto text-muted">{t(callout)}</span>
              <span className="grid size-5 shrink-0 place-items-center rounded-full border border-blue font-mono text-[10px] text-blue">
                {index + 1}
              </span>
              <span className="h-px w-10 bg-blue" />
              <span className="-ml-1 size-2 rounded-full bg-blue" />
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mx-auto mt-5 max-w-sm font-mono text-xs text-muted lg:mr-0 lg:ml-auto lg:max-w-[300px]">
        {/* Les mêmes annotations, lisibles par tous et visibles sur mobile */}
        <ol className="space-y-1 lg:sr-only">
          {hero.callouts.map((callout, index) => (
            <li key={callout.de}>
              <span className="text-blue">{index + 1}</span> — {t(callout)}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}

const TitleBlock = () => {
  const { t } = useLang()
  return (
    <dl className="mt-16 grid border-t border-l border-ink sm:grid-cols-2 lg:grid-cols-6">
      {titleBlock.map((row, index) => (
        <div key={row.label.de} className={`border-r border-b border-ink bg-bg p-4 ${index === 1 ? 'lg:col-span-2' : ''}`}>
          <dt className="mb-1 font-mono text-[11px] tracking-wider text-muted uppercase">{t(row.label)}</dt>
          <dd className="text-sm font-medium">{t(row.value)}</dd>
        </div>
      ))}
    </dl>
  )
}

export const Hero = () => {
  const { lang, t } = useLang()
  const [before, highlight, after] = hero.headline[lang]

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-14 pb-20 sm:pt-20">
      <Container>
        <p className="mb-8 font-mono text-xs tracking-wider text-muted uppercase">
          <span className="text-blue">§ 00</span> — {t(hero.kicker)}
        </p>
        <div className="grid items-start gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <p className="mb-4 font-medium">
              {profile.name} <span className="text-muted">/ {t(profile.role)}</span>
            </p>
            <h1 id="hero-title" className="mb-8 text-[2.5rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl">
              {before}
              <span className="text-blue underline decoration-2 underline-offset-[0.18em]">{highlight}</span>
              {after}
            </h1>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-muted">{t(hero.intro)}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="#work">
                {t(ui.viewWork)}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
              <Button href={profile.cv} download variant="secondary">
                <Download />
                {t(ui.downloadCv)}
              </Button>
            </div>
          </div>
          <Portrait />
        </div>
        <TitleBlock />
      </Container>
    </section>
  )
}
