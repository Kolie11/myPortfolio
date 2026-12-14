import { contact, profile, ui } from '../content'
import { useLang } from '../lang'
import { ArrowUpRight, Button, Container, Download, Section, SectionHead } from './ui'

export const Contact = () => {
  const { t } = useLang()

  const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'WhatsApp', href: profile.whatsapp },
  ].filter((link) => link.href)

  return (
    <Section id="contact">
      <SectionHead index={7} id="contact-title" title={t(contact.title)} text={t(contact.text)} />

      <a
        href={`mailto:${profile.email}`}
        className="group mb-10 inline-flex max-w-full items-center gap-3 text-2xl font-semibold tracking-tight break-all text-blue underline decoration-1 underline-offset-8 hover:decoration-2 sm:text-5xl"
      >
        {profile.email}
        <ArrowUpRight className="size-6 shrink-0 transition-transform duration-200 group-hover:-translate-y-1 sm:size-9" />
      </a>

      <ul className="mb-10 grid border-t border-ink sm:grid-cols-3">
        {links.map((link) => (
          <li key={link.label} className="border-b border-line sm:border-r sm:last:border-r-0">
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-14 items-center justify-between px-1 py-4 font-medium transition-colors duration-200 hover:text-blue sm:px-4"
            >
              {link.label}
              <ArrowUpRight />
            </a>
          </li>
        ))}
      </ul>

      <Button href={profile.cv} download>
        <Download />
        {t(ui.downloadCv)}
      </Button>
    </Section>
  )
}

const currentYear = new Date().getFullYear()

// Pied de page façon cartouche
export const Footer = () => {
  const { t } = useLang()
  return (
    <footer className="border-t border-ink">
      <Container className="grid gap-px py-0 text-sm sm:grid-cols-3">
        <p className="py-5 font-medium">
          © {currentYear} {profile.name}
        </p>
        <p className="py-5 text-muted">{t(ui.footer)}</p>
        <p className="py-5 font-mono text-xs text-muted sm:text-right">{t(ui.updated)} {profile.updated}</p>
      </Container>
    </footer>
  )
}
