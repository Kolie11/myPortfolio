import { About } from './components/About'
import { CaseStudies } from './components/CaseStudies'
import { Contact, Footer } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SideIndex } from './components/SideIndex'
import { Skills } from './components/Skills'

// L'ordre des sections de la page. Déplace une ligne pour changer l'ordre.
const App = () => (
  <>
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
  </>
)

export default App
