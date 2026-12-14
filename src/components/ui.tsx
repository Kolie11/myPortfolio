import type { ReactNode } from 'react'

// ---------- Icônes (SVG, décoratives) ----------
type IconProps = { className?: string }
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const ArrowUpRight = ({ className = 'size-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const ArrowRight = ({ className = 'size-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
    <path d="M4 12h16m-6-6 6 6-6 6" />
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

// Conteneur de largeur fixe, avec marges latérales
export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-8 ${className}`}>{children}</div>
)

// En-tête de section façon plan : "§ 01" + titre + trait plein
export const SectionHead = ({ index, id, title, text }: { index: number; id: string; title: string; text?: string }) => (
  <div className="mb-10 sm:mb-14">
    <div className="flex items-baseline gap-4 border-b-2 border-ink pb-3">
      <span className="font-mono text-sm text-blue tabular-nums">§ {String(index).padStart(2, '0')}</span>
      <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
    </div>
    {text && <p className="mt-4 max-w-2xl text-muted">{text}</p>}
  </div>
)

// Section de page
export const Section = ({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-28 ${className}`}>
    <Container>{children}</Container>
  </section>
)

// ---------- Boutons-liens ----------
type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  download?: boolean
  external?: boolean
}

export const Button = ({ href, children, variant = 'primary', download, external }: ButtonProps) => (
  <a
    href={href}
    download={download}
    target={external ? '_blank' : undefined}
    rel={external ? 'noreferrer' : undefined}
    className={`group inline-flex min-h-12 items-center gap-3 border px-5 font-medium transition-colors duration-200 ${
      variant === 'primary'
        ? 'border-blue-fill bg-blue-fill text-on-blue hover:bg-transparent hover:text-blue'
        : 'border-ink bg-bg text-ink hover:border-blue hover:text-blue'
    }`}
  >
    {children}
  </a>
)
