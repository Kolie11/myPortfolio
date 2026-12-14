import { useRef } from 'react'
import { About } from './components/About'
import { CaseStudies } from './components/CaseStudies'
import { Contact, Footer } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SideIndex } from './components/SideIndex'
import { Skills } from './components/Skills'
import { usePageMotion } from './motion/usePageMotion'

// L'ordre des sections de la page. Déplace une ligne pour changer l'ordre.
const App = () => {
  const page = useRef<HTMLDivElement>(null)
  usePageMotion(page)

  return (
    <div ref={page}>
      {/* Barre de progression de lecture */}
      <div data-progress aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left scale-x-0 bg-blue" />
      <Header />
      <SideIndex />
      <main id="main">
        <Hero />
        <About />
        <CaseStudies />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
