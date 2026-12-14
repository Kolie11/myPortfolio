import type { ReactNode } from 'react'

// ---------- Icônes (SVG, décoratives) ----------
type IconProps = { className?: string }
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const ArrowUpRight = ({ className = 'size-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const Download = ({ className = 'size-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
  </svg>
)

export const Sun = ({ className = 'size-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

export const Moon = ({ className = 'size-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
)

// ---------- Mise en page ----------
export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-10 ${className}`}>{children}</div>
)

// Titre de section : petit numéro, trait bleu, grand titre
export const SectionHead = ({ index, id, title, text }: { index: number; id: string; title: string; text?: string }) => (
  <div className="mb-12 sm:mb-16">
    <p className="mb-5 flex items-center gap-4 font-display text-sm font-medium text-muted tabular-nums">
      {String(index).padStart(2, '0')}
      <span data-rule className="h-px w-10 bg-blue" aria-hidden="true" />
    </p>
    <h2 id={id} data-reveal className="text-4xl font-semibold tracking-tight sm:text-6xl">
      {title}
    </h2>
    {text && <p data-reveal className="mt-5 max-w-2xl text-lg text-muted">{text}</p>}
  </div>
)

export const Section = ({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`py-24 sm:py-32 ${className}`}>
    <Container>{children}</Container>
  </section>
)

// ---------- Boutons-liens ----------
type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  download?: boolean
  external?: boolean
}

export const Button = ({ href, children, variant = 'primary', download, external }: ButtonProps) => (
  <a
    href={href}
    download={download}
    target={external ? '_blank' : undefined}
    rel={external ? 'noreferrer' : undefined}
    className={`group inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-medium transition-colors duration-200 ${
      variant === 'primary'
        ? 'bg-blue-fill text-on-blue hover:bg-ink hover:text-bg'
        : 'border border-line text-ink hover:border-ink'
    }`}
  >
    {children}
  </a>
)
