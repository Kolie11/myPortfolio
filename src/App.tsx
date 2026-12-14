import { About } from './components/About'
import { CaseStudies } from './components/CaseStudies'
import { Contact, Footer } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

// L'ordre des sections de la page. Déplace une ligne pour changer l'ordre.
const App = () => (
  <>
    <Header />
    <main id="main">
      <Hero />
      <CaseStudies />
      <Projects />
      <Process />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
