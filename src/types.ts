// Les trois langues du site
export type Lang = 'de' | 'en' | 'fr'

export const LANGS: Lang[] = ['de', 'en', 'fr']

// Un texte dans les trois langues
export type T = Record<Lang, string>

export type Link = {
  label: T
  url: string
}

export type CaseStudy = {
  id: string
  title: T
  role: T
  // Laisse "" si tu ne veux pas afficher de date
  period: string
  summary: T
  problem: T
  approach: T[]
  result: T
  tech: string[]
  // Chemin d'une capture d'écran dans /public (ex. "/projects/kaasen.png"), ou "" pour des hachures
  image: string
  links: Link[]
}

export type ProjectCategory = 'React' | 'JavaScript' | 'HTML/CSS' | 'Design'

export type Project = {
  title: T
  category: ProjectCategory
  text: T
  tech: string[]
  image: string
  demo: string
  // Laisse "" s'il n'y a pas de code public
  code: string
}

export type Job = {
  title: T
  company: string
  period: string
  points: T[]
}

export type SkillRow = {
  name: string
  group: T
  // "use" = utilisé dans des projets, "learn" = en cours d'apprentissage
  status: 'use' | 'learn'
}
