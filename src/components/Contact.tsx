import { contact, profile, ui } from '../content'
import { useLang } from '../lang'
import { ArrowUpRight, Button, Container, Download, Section } from './ui'

export const Contact = () => {
  const { t } = useLang()

  const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'WhatsApp', href: profile.whatsapp },
    { label: 'X', href: profile.x },
  ].filter((link) => link.href)

  return (
    <Section id="contact" className="bg-surface">
      <p className="mb-5 flex items-center gap-4 font-display text-sm font-medium text-muted">
        05
        <span data-rule className="h-px w-10 bg-blue" aria-hidden="true" />
        {t(ui.nav.contact)}
      </p>
      <h2 id="contact-title" className="mb-6 text-5xl leading-[0.95] font-semibold tracking-tight sm:text-8xl">
        {/* Chaque mot monte depuis un masque */}
        {t(contact.title)
          .split(' ')
          .map((word, index) => (
            <span key={`${word}-${index}`} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-top">
              <span data-word className="inline-block">
                {word}&nbsp;
              </span>
            </span>
          ))}
      </h2>
      <p data-reveal className="mb-12 max-w-xl text-lg text-muted">{t(contact.text)}</p>

      <a
        href={`mailto:${profile.email}`}
        data-reveal
        className="group mb-12 inline-flex max-w-full items-center gap-3 border-b-2 border-blue pb-2 font-display text-2xl font-medium break-all transition-colors duration-200 hover:text-blue sm:text-5xl"
      >
        {profile.email}
        <ArrowUpRight className="size-6 shrink-0 transition-transform duration-200 group-hover:rotate-45 sm:size-10" />
      </a>

      <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap items-center gap-1 text-muted">
          {links.map((link, index) => (
            <li key={link.label} className="flex items-center gap-1">
              {index > 0 && <span aria-hidden="true">/</span>}
              <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 transition-colors duration-200 hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Button href={profile.cv} download>
          <Download />
          {t(ui.downloadCv)}
        </Button>
      </div>
    </Section>
  )
}

const currentYear = new Date().getFullYear()

export const Footer = () => {
  const { t } = useLang()
  return (
    <footer>
      <Container className="flex flex-col gap-1 py-8 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © {currentYear} {profile.name}
        </p>
        <p>{t(ui.footer)}</p>
      </Container>
    </footer>
  )
}
