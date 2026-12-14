/*
  ============================================================
  TOUT LE CONTENU DU SITE EST ICI.
  Pour modifier un texte, change-le dans ce fichier : les
  composants n'ont pas besoin d'être touchés.
  Chaque texte existe en allemand (de), anglais (en) et français (fr).
  ============================================================
*/
import type { CaseStudy, Job, Lang, Project, SkillRow, T } from './types'

// ---------- Informations personnelles ----------
export const profile = {
  name: 'Fassou Mathias Kolie',
  initials: 'FK',
  // Portrait dans /public
  photo: '/portrait.jpg',
  role: {
    de: 'UX/UI-Design & Frontend-Entwicklung',
    en: 'UX/UI Design & Frontend Development',
    fr: 'Design UX/UI & développement frontend',
  } satisfies T,
  location: 'Gelsenkirchen, Ruhrgebiet',
  email: 'koliefassoumathias@gmail.com',
  github: 'https://github.com/Kolie11',
  linkedin: 'https://www.linkedin.com/in/fassou-mathias-kolie-2950a7155/',
  // Laisse "" pour cacher WhatsApp
  whatsapp: 'https://wa.me/491771694756',
  // Le CV se trouve dans /public. Remplace le fichier (même nom) pour le mettre à jour.
  cv: '/Lebenslauf_Fassou_Kolie.pdf',
  // Date affichée dans le cartouche ("Stand"). Mets-la à jour quand tu modifies le site.
  updated: '12/2026',
}

// ---------- Textes de l'interface ----------
export const ui = {
  nav: {
    work: { de: 'Projekte', en: 'Work', fr: 'Projets' },
    process: { de: 'Arbeitsweise', en: 'Process', fr: 'Méthode' },
    experience: { de: 'Werdegang', en: 'Experience', fr: 'Parcours' },
    skills: { de: 'Kenntnisse', en: 'Skills', fr: 'Compétences' },
    contact: { de: 'Kontakt', en: 'Contact', fr: 'Contact' },
  },
  skipToContent: { de: 'Zum Inhalt springen', en: 'Skip to content', fr: 'Aller au contenu' },
  language: { de: 'Sprache', en: 'Language', fr: 'Langue' },
  themeToLight: { de: 'Helles Design aktivieren', en: 'Switch to light mode', fr: 'Passer en mode clair' },
  themeToDark: { de: 'Dunkles Design aktivieren', en: 'Switch to dark mode', fr: 'Passer en mode sombre' },
  viewWork: { de: 'Projekte ansehen', en: 'View my work', fr: 'Voir mes projets' },
  downloadCv: { de: 'Lebenslauf (PDF)', en: 'CV (PDF, German)', fr: 'CV (PDF, en allemand)' },
  problem: { de: 'Ausgangslage', en: 'Challenge', fr: 'Contexte' },
  approach: { de: 'Vorgehen', en: 'Approach', fr: 'Démarche' },
  result: { de: 'Ergebnis', en: 'Outcome', fr: 'Résultat' },
  role: { de: 'Rolle', en: 'Role', fr: 'Rôle' },
  period: { de: 'Zeitraum', en: 'Period', fr: 'Période' },
  stack: { de: 'Werkzeuge', en: 'Stack', fr: 'Outils' },
  imagePending: { de: 'Abbildung folgt', en: 'Image coming soon', fr: 'Image à venir' },
  all: { de: 'Alle', en: 'All', fr: 'Tous' },
  demo: { de: 'Demo', en: 'Demo', fr: 'Démo' },
  code: { de: 'Code', en: 'Code', fr: 'Code' },
  filterLabel: { de: 'Projekte filtern', en: 'Filter projects', fr: 'Filtrer les projets' },
  figure: { de: 'Abb.', en: 'Fig.', fr: 'Fig.' },
  updated: { de: 'Stand', en: 'Updated', fr: 'Mis à jour' },
  footer: {
    de: 'Gebaut mit React, TypeScript und Tailwind CSS.',
    en: 'Built with React, TypeScript and Tailwind CSS.',
    fr: 'Réalisé avec React, TypeScript et Tailwind CSS.',
  },
} satisfies Record<string, T | Record<string, T>>

// ---------- Haut de page ----------
export const hero = {
  // Petite légende au-dessus du titre
  kicker: {
    de: 'Portfolio · Blatt 01',
    en: 'Portfolio · Sheet 01',
    fr: 'Portfolio · Planche 01',
  } satisfies T,
  // Le titre en trois morceaux : [début, partie soulignée en bleu, fin]
  headline: {
    de: ['Ich gestalte die ', 'Schnittstelle', ' zwischen Mensch und Technik – vom Entwurf in Figma bis zum Code in React.'],
    en: ['I design the ', 'interface', ' between people and technology – from the Figma draft to the React code.'],
    fr: ['Je conçois l’', 'interface', ' entre l’humain et la technologie – de la maquette Figma jusqu’au code React.'],
  } satisfies Record<Lang, [string, string, string]>,
  intro: {
    de: 'Masterstudent Mensch-Technik-Interaktion an der Hochschule Ruhr West, ursprünglich Elektronikingenieur. Zuletzt habe ich als alleiniger Entwickler den Relaunch einer Unternehmenswebsite umgesetzt.',
    en: 'Master’s student in Human-Technology Interaction at Hochschule Ruhr West, originally trained as an electronics engineer. Most recently, I rebuilt a company website as its sole developer.',
    fr: 'Étudiant en Master Interaction humain-technologie à la Hochschule Ruhr West, ingénieur en électronique de formation. Dernièrement, j’ai refait seul le site d’une entreprise.',
  } satisfies T,
  // Les annotations autour du portrait (comme des lignes de rappel sur un plan)
  callouts: [
    { de: 'M.Sc. Mensch-Technik-Interaktion', en: 'M.Sc. Human-Technology Interaction', fr: 'Master Interaction humain-technologie' },
    { de: 'Figma · Prototyping', en: 'Figma · Prototyping', fr: 'Figma · Prototypage' },
    { de: 'React · Tailwind CSS', en: 'React · Tailwind CSS', fr: 'React · Tailwind CSS' },
    { de: 'Elektronikingenieur', en: 'Electronics engineer', fr: 'Ingénieur en électronique' },
  ] satisfies T[],
}

// Le cartouche (tableau d'identification) sous le haut de page
export const titleBlock: { label: T; value: T }[] = [
  {
    label: { de: 'Name', en: 'Name', fr: 'Nom' },
    value: { de: 'Fassou Mathias Kolie', en: 'Fassou Mathias Kolie', fr: 'Fassou Mathias Kolie' },
  },
  {
    label: { de: 'Suche', en: 'Looking for', fr: 'Recherche' },
    value: { de: 'Werkstudentenstelle UX/UI · Frontend', en: 'Working student role · UX/UI · Frontend', fr: 'Poste de Werkstudent · UX/UI · Frontend' },
  },
  {
    label: { de: 'Verfügbar', en: 'Available', fr: 'Disponible' },
    value: { de: 'Ab sofort · bis 20 Std./Woche', en: 'Now · up to 20 h/week', fr: 'Dès maintenant · jusqu’à 20 h/semaine' },
  },
  {
    label: { de: 'Ort', en: 'Location', fr: 'Lieu' },
    value: { de: 'Ruhrgebiet oder remote', en: 'Ruhr area or remote', fr: 'Ruhr ou à distance' },
  },
  {
    label: { de: 'Sprachen', en: 'Languages', fr: 'Langues' },
    value: { de: 'DE C1 · EN C1 · FR Muttersprache', en: 'DE C1 · EN C1 · FR native', fr: 'DE C1 · EN C1 · FR maternelle' },
  },
]

// ---------- Études de cas ----------
export const workIntro = {
  title: { de: 'Ausgewählte Projekte', en: 'Selected work', fr: 'Projets choisis' } satisfies T,
  text: {
    de: 'Drei Projekte, an denen ich von der Anforderung bis zur fertigen Oberfläche gearbeitet habe.',
    en: 'Three projects I worked on from the first requirement to the finished interface.',
    fr: 'Trois projets sur lesquels j’ai travaillé, du premier besoin jusqu’à l’interface finie.',
  } satisfies T,
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'kaasen',
    title: {
      de: 'Website-Relaunch Medizintechnik Kaasen',
      en: 'Website relaunch for Medizintechnik Kaasen',
      fr: 'Refonte du site de Medizintechnik Kaasen',
    },
    role: {
      de: 'Werkstudent, alleiniger Entwickler',
      en: 'Working student, sole developer',
      fr: 'Werkstudent, seul développeur',
    },
    period: '09/2026 – 11/2026',
    summary: {
      de: 'Neuentwicklung der Unternehmenswebsite eines Medizintechnik-Unternehmens in React – von der UX/UI-Konzeption bis zum Code.',
      en: 'Rebuilding a medical technology company’s website in React – from UX/UI concept to code.',
      fr: 'Refonte du site d’une entreprise de technologie médicale en React – de la conception UX/UI jusqu’au code.',
    },
    problem: {
      de: 'Die bestehende Website sollte als moderne, responsive Website neu umgesetzt werden. Ich war im Projekt der einzige Entwickler.',
      en: 'The existing website needed to be rebuilt as a modern, responsive site. I was the only developer on the project.',
      fr: 'Le site existant devait être refait en un site moderne et responsive. J’étais le seul développeur du projet.',
    },
    approach: [
      {
        de: 'UX/UI-Konzeption der neuen Oberfläche, unterstützt durch Claude Design',
        en: 'UX/UI concept for the new interface, supported by Claude Design',
        fr: 'Conception UX/UI de la nouvelle interface, avec l’aide de Claude Design',
      },
      {
        de: 'Umsetzung der Entwürfe in wiederverwendbare React-Komponenten',
        en: 'Turning the designs into reusable React components',
        fr: 'Transformation des maquettes en composants React réutilisables',
      },
      {
        de: 'Implementierung mit Claude Code – jeden generierten Code habe ich selbst geprüft',
        en: 'Implementation with Claude Code – I reviewed all generated code myself',
        fr: 'Développement avec Claude Code – j’ai relu moi-même tout le code généré',
      },
    ],
    result: {
      de: 'Ein vollständiger Entwurf der neuen Website, online als Vorschau.',
      en: 'A complete draft of the new website, online as a preview.',
      fr: 'Une version complète du nouveau site, en ligne en aperçu.',
    },
    tech: ['React', 'JavaScript', 'CSS', 'Claude Code', 'Claude Design', 'Netlify'],
    image: '',
    links: [
      { label: { de: 'Entwurf ansehen', en: 'View draft', fr: 'Voir l’aperçu' }, url: 'https://kaasen-entwurf.netlify.app/' },
    ],
  },
  {
    id: 'freelance',
    title: {
      de: 'Unternehmenswebsites Gestguinee & Exam224',
      en: 'Company websites for Gestguinee & Exam224',
      fr: 'Sites d’entreprise Gestguinee & Exam224',
    },
    role: { de: 'Freiberuflicher Frontend-Entwickler', en: 'Freelance frontend developer', fr: 'Développeur frontend freelance' },
    period: '01/2024 – 12/2025',
    summary: {
      de: 'Mitwirkung an den Websites zweier Unternehmen – von Wireframes in Figma bis zur veröffentlichten Seite.',
      en: 'Contributing to two companies’ websites – from Figma wireframes to the published site.',
      fr: 'Participation aux sites de deux entreprises – des wireframes Figma jusqu’à la mise en ligne.',
    },
    problem: {
      de: 'Beide Unternehmen brauchten eine professionelle, responsive Website.',
      en: 'Both companies needed a professional, responsive website.',
      fr: 'Les deux entreprises avaient besoin d’un site professionnel et responsive.',
    },
    approach: [
      { de: 'Anforderungsanalyse direkt mit den Kunden', en: 'Gathering requirements directly with the clients', fr: 'Analyse des besoins directement avec les clients' },
      { de: 'Wireframes und Prototypen in Figma', en: 'Wireframes and prototypes in Figma', fr: 'Wireframes et prototypes dans Figma' },
      {
        de: 'Umsetzung mit React und Tailwind CSS, Anbindung von REST-APIs',
        en: 'Implementation with React and Tailwind CSS, connecting REST APIs',
        fr: 'Développement avec React et Tailwind CSS, connexion d’API REST',
      },
    ],
    result: {
      de: 'Veröffentlichte Websites, die ich anschließend weiterentwickelt habe.',
      en: 'Published websites that I continued to improve afterwards.',
      fr: 'Des sites en ligne que j’ai continué à faire évoluer ensuite.',
    },
    tech: ['React', 'Tailwind CSS', 'Figma', 'REST-APIs', 'Netlify'],
    image: '',
    links: [],
  },
  {
    id: 'cambridge',
    title: { de: 'Cambridge Rentals', en: 'Cambridge Rentals', fr: 'Cambridge Rentals' },
    role: { de: 'Eigenes Projekt', en: 'Personal project', fr: 'Projet personnel' },
    // Ajoute l'année du projet ici, ex. '2025'
    period: '',
    summary: {
      de: 'Eine Webanwendung für die Wohnungssuche mit responsivem Layout für Desktop und Mobilgeräte.',
      en: 'A web app for finding apartments, with a responsive layout for desktop and mobile.',
      fr: 'Une application web de recherche de logement, responsive sur ordinateur et mobile.',
    },
    problem: {
      de: 'Wohnungsangebote sollten übersichtlich dargestellt werden und auf jedem Gerät gut nutzbar sein.',
      en: 'Rental listings needed to be easy to scan and comfortable to use on any device.',
      fr: 'Les annonces devaient être faciles à parcourir et agréables à utiliser sur tous les appareils.',
    },
    approach: [
      { de: 'Aufbau der Oberfläche aus React-Komponenten', en: 'Building the interface from React components', fr: 'Construction de l’interface en composants React' },
      { de: 'Responsives Layout mit CSS', en: 'Responsive layout with CSS', fr: 'Mise en page responsive en CSS' },
      { de: 'Veröffentlichung über Netlify', en: 'Deployment on Netlify', fr: 'Mise en ligne sur Netlify' },
    ],
    result: {
      de: 'Eine online nutzbare Anwendung. Als Nächstes: Umstellung auf TypeScript und Supabase.',
      en: 'A live, usable app. Next step: migrating to TypeScript and Supabase.',
      fr: 'Une application en ligne et utilisable. Prochaine étape : passage à TypeScript et Supabase.',
    },
    tech: ['React', 'JavaScript', 'CSS', 'Netlify'],
    image: '',
    links: [{ label: { de: 'Live ansehen', en: 'View live', fr: 'Voir en ligne' }, url: 'https://cambridge-rentals.netlify.app/' }],
  },
]

// ---------- Autres projets (avec captures d'écran dans /public/projects) ----------
export const projectsIntro = {
  title: { de: 'Weitere Projekte', en: 'More projects', fr: 'Autres projets' } satisfies T,
  text: {
    de: 'Kleinere Projekte, mit denen ich JavaScript, React und UI-Design geübt habe.',
    en: 'Smaller projects I built to practise JavaScript, React and UI design.',
    fr: 'Des projets plus petits, réalisés pour pratiquer JavaScript, React et le design d’interface.',
  } satisfies T,
}

export const projects: Project[] = [
  {
    title: { de: 'Landingpage-Entwurf „homecode“', en: '“homecode” landing page concept', fr: 'Maquette de landing page « homecode »' },
    category: 'Design',
    text: {
      de: 'Entwurf einer Landingpage für eine React-Lernplattform, gestaltet in Figma.',
      en: 'Landing page concept for a React learning platform, designed in Figma.',
      fr: 'Maquette de landing page pour une plateforme d’apprentissage React, conçue dans Figma.',
    },
    tech: ['Figma', 'UI Design'],
    image: '/projects/figma-homecode.png',
    demo: 'https://www.figma.com/design/Umf6GjIWpgRrp2Cqlcn7qn/platform?node-id=0-1&p=f&t=HBKuPJkmyAKUJoEF-0',
    code: '',
  },
  {
    title: { de: 'Countries API', en: 'Countries API', fr: 'Countries API' },
    category: 'React',
    text: {
      de: 'Länderinformationen aus einer öffentlichen API, durchsuchbar in React.',
      en: 'Country data from a public API, searchable in React.',
      fr: 'Des informations sur les pays depuis une API publique, consultables en React.',
    },
    tech: ['React', 'API', 'Axios', 'CSS'],
    image: '/projects/countries.png',
    demo: 'https://react-countries-api-11.netlify.app/',
    code: 'https://github.com/Kolie11/countriesAPI-ReactJs',
  },
  {
    title: { de: 'Tenzies', en: 'Tenzies', fr: 'Tenzies' },
    category: 'React',
    text: {
      de: 'Würfelspiel: so lange würfeln, bis alle Würfel dieselbe Zahl zeigen.',
      en: 'Dice game: roll until every die shows the same number.',
      fr: 'Jeu de dés : lancer jusqu’à ce que tous les dés affichent le même chiffre.',
    },
    tech: ['React', 'Tailwind CSS'],
    image: '/projects/tenzies.png',
    demo: 'https://tenzies-game-11.netlify.app/',
    code: '',
  },
  {
    title: { de: 'Cat-API-Galerie', en: 'Cat API gallery', fr: 'Galerie Cat API' },
    category: 'JavaScript',
    text: {
      de: 'Bildergalerie, die Katzenfotos aus einer öffentlichen API lädt.',
      en: 'Image gallery loading cat photos from a public API.',
      fr: 'Galerie d’images qui charge des photos de chats depuis une API publique.',
    },
    tech: ['JavaScript', 'API'],
    image: '/projects/cat-api.png',
    demo: 'https://cat-api1121.netlify.app/',
    code: 'https://github.com/Kolie11/CatAPI',
  },
  {
    title: { de: 'Tag-Könner', en: 'Day Knower', fr: 'Day Knower' },
    category: 'JavaScript',
    text: {
      de: 'Kleine App rund um das eigene Geburtsdatum.',
      en: 'A small app built around your date of birth.',
      fr: 'Une petite application autour de sa date de naissance.',
    },
    tech: ['JavaScript', 'HTML', 'CSS'],
    image: '/projects/tag-koenner.png',
    demo: 'https://day-knower1121.netlify.app/',
    code: 'https://github.com/Kolie11/DayKnower1121',
  },
  {
    title: { de: 'Online-Rechner', en: 'Online calculator', fr: 'Calculatrice en ligne' },
    category: 'JavaScript',
    text: {
      de: 'Taschenrechner im Browser mit Grundrechenarten und Restwert.',
      en: 'In-browser calculator with basic operations and remainder.',
      fr: 'Calculatrice dans le navigateur avec les opérations de base et le reste.',
    },
    tech: ['JavaScript', 'HTML', 'CSS'],
    image: '/projects/rechner.png',
    demo: 'https://kolie11.github.io/online-calculator/',
    code: '',
  },
  {
    title: { de: 'Helium-Landingpage', en: 'Helium landing page', fr: 'Landing page Helium' },
    category: 'HTML/CSS',
    text: {
      de: 'Nachbau einer Landingpage mit Mauseffekt in Vanilla JavaScript.',
      en: 'Recreated landing page with a mouse effect in vanilla JavaScript.',
      fr: 'Reproduction d’une landing page avec effet de souris en JavaScript natif.',
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/helium.png',
    demo: 'https://kolie11.github.io/mouse-effect-project/',
    code: '',
  },
  {
    title: { de: 'CSS Grid', en: 'CSS Grid', fr: 'CSS Grid' },
    category: 'HTML/CSS',
    text: {
      de: 'Layout-Übung mit CSS Grid.',
      en: 'Layout exercise with CSS Grid.',
      fr: 'Exercice de mise en page avec CSS Grid.',
    },
    tech: ['HTML', 'CSS'],
    image: '/projects/css-grid.png',
    demo: 'https://css-grid-project-11.netlify.app/',
    code: 'https://github.com/Kolie11/GRID_CSS',
  },
]

// ---------- Méthode (schéma de flux) ----------
export const processIntro = {
  title: { de: 'Wie ich arbeite', en: 'How I work', fr: 'Ma façon de travailler' } satisfies T,
}

export const process: { title: T; text: T }[] = [
  {
    title: { de: 'Verstehen', en: 'Understand', fr: 'Comprendre' },
    text: {
      de: 'Wer nutzt die Oberfläche, und was soll sie leisten?',
      en: 'Who uses the interface, and what does it need to do?',
      fr: 'Qui utilise l’interface, et que doit-elle permettre ?',
    },
  },
  {
    title: { de: 'Entwerfen', en: 'Design', fr: 'Concevoir' },
    text: {
      de: 'Wireframes und Prototypen in Figma machen Ideen früh testbar.',
      en: 'Wireframes and prototypes in Figma make ideas testable early.',
      fr: 'Wireframes et prototypes dans Figma rendent les idées testables tôt.',
    },
  },
  {
    title: { de: 'Entwickeln', en: 'Build', fr: 'Développer' },
    text: {
      de: 'Umsetzung in wiederverwendbare React-Komponenten, responsiv für alle Geräte.',
      en: 'Building reusable React components, responsive on every device.',
      fr: 'Réalisation en composants React réutilisables, responsive sur tous les écrans.',
    },
  },
  {
    title: { de: 'Prüfen', en: 'Review', fr: 'Vérifier' },
    text: {
      de: 'Code Reviews und Git – auch Code aus KI-Werkzeugen prüfe ich selbst.',
      en: 'Code reviews and Git – I review code from AI tools myself too.',
      fr: 'Revues de code et Git – je relis aussi moi-même le code des outils IA.',
    },
  },
]

export const aiNote: T = {
  de: 'Ich nutze Claude Code und Claude Design gezielt, um schneller zu arbeiten. Die Entscheidungen und die Prüfung des Codes bleiben bei mir.',
  en: 'I use Claude Code and Claude Design deliberately to work faster. The decisions and the code review stay with me.',
  fr: 'J’utilise Claude Code et Claude Design de façon ciblée pour aller plus vite. Les décisions et la relecture du code restent les miennes.',
}

// ---------- Parcours ----------
export const jobs: Job[] = [
  {
    title: { de: 'Werkstudent Frontend-Entwicklung', en: 'Working Student, Frontend Development', fr: 'Werkstudent développement frontend' },
    company: 'Medizintechnik Kaasen GmbH',
    period: '09/2026 – 11/2026',
    points: [
      {
        de: 'Relaunch der Unternehmenswebsite in React als alleiniger Entwickler',
        en: 'Rebuilt the company website in React as the sole developer',
        fr: 'Refonte du site de l’entreprise en React, en tant que seul développeur',
      },
      {
        de: 'UX/UI-Konzeption und Umsetzung in wiederverwendbare Komponenten',
        en: 'UX/UI concept and implementation as reusable components',
        fr: 'Conception UX/UI et réalisation en composants réutilisables',
      },
    ],
  },
  {
    title: { de: 'Praktikant Frontend-Entwicklung', en: 'Frontend Development Intern', fr: 'Stagiaire développement frontend' },
    company: 'Think3DDD',
    period: '05/2026 – 08/2026',
    points: [
      {
        de: 'Neue Features, Komponenten und UI-Elemente für eine Webanwendung in React',
        en: 'New features, components and UI elements for a React web app',
        fr: 'Nouvelles fonctionnalités, composants et éléments d’interface pour une application React',
      },
      {
        de: 'Code Reviews und Versionsverwaltung mit Git im Team',
        en: 'Code reviews and version control with Git in a team',
        fr: 'Revues de code et gestion de versions avec Git en équipe',
      },
    ],
  },
  {
    title: { de: 'Freiberuflicher Frontend-Entwickler', en: 'Freelance Frontend Developer', fr: 'Développeur frontend freelance' },
    company: 'Gestguinee & Exam224',
    period: '01/2024 – 12/2025',
    points: [
      { de: 'Unternehmenswebsites mit React und Tailwind CSS', en: 'Company websites with React and Tailwind CSS', fr: 'Sites d’entreprise avec React et Tailwind CSS' },
      { de: 'Wireframes und Prototypen in Figma', en: 'Wireframes and prototypes in Figma', fr: 'Wireframes et prototypes dans Figma' },
    ],
  },
  {
    title: { de: 'IT-Techniker & Bankkassierer', en: 'IT Technician & Bank Teller', fr: 'Technicien informatique & caissier' },
    company: 'BSIC, Conakry',
    period: '02/2019 – 01/2021',
    points: [
      {
        de: 'Installation und Wartung von Windows-Arbeitsplätzen, First-Level-Support',
        en: 'Installed and maintained Windows workstations, first-level support',
        fr: 'Installation et maintenance de postes Windows, support de premier niveau',
      },
    ],
  },
]

export const education: { title: T; school: string; period: T }[] = [
  {
    title: { de: 'M.Sc. Mensch-Technik-Interaktion', en: 'M.Sc. Human-Technology Interaction', fr: 'Master Interaction humain-technologie' },
    school: 'Hochschule Ruhr West',
    period: { de: '09/2025 – voraussichtlich Ende 2027', en: '09/2025 – expected end of 2027', fr: '09/2025 – fin prévue : fin 2027' },
  },
  {
    title: {
      de: 'Bachelor Elektronikingenieur (in Deutschland anerkannt)',
      en: 'Bachelor in Electronic Engineering (recognised in Germany)',
      fr: 'Licence d’ingénieur en électronique (reconnue en Allemagne)',
    },
    school: 'Universität Gamal Abdel Nasser, Conakry',
    period: { de: '2013 – 2017', en: '2013 – 2017', fr: '2013 – 2017' },
  },
  {
    title: { de: 'Deutschkurse A2–C1', en: 'German courses A2–C1', fr: 'Cours d’allemand A2–C1' },
    school: 'Conakry, ÖSW Bochum & Hochschule Ruhr West',
    period: { de: '2021 – 2024', en: '2021 – 2024', fr: '2021 – 2024' },
  },
]

// ---------- Compétences : nomenclature ("Stückliste") ----------
const g = {
  design: { de: 'UX/UI Design', en: 'UX/UI design', fr: 'Design UX/UI' },
  front: { de: 'Frontend', en: 'Frontend', fr: 'Frontend' },
  ai: { de: 'KI-Werkzeuge', en: 'AI tools', fr: 'Outils IA' },
  tools: { de: 'Werkzeuge', en: 'Tools', fr: 'Outils' },
  data: { de: 'Daten & Backend', en: 'Data & backend', fr: 'Données & backend' },
} satisfies Record<string, T>

export const skillsIntro = {
  title: { de: 'Stückliste', en: 'Bill of materials', fr: 'Nomenclature' } satisfies T,
  text: {
    de: 'Wie auf einem technischen Plan: alle Bauteile, mit denen ich arbeite.',
    en: 'As on a technical drawing: every part I work with.',
    fr: 'Comme sur un plan technique : toutes les pièces avec lesquelles je travaille.',
  } satisfies T,
  cols: {
    pos: { de: 'Pos.', en: 'Item', fr: 'Rep.' },
    name: { de: 'Bezeichnung', en: 'Part', fr: 'Désignation' },
    group: { de: 'Gruppe', en: 'Group', fr: 'Groupe' },
    status: { de: 'Status', en: 'Status', fr: 'Statut' },
  },
  status: {
    use: { de: 'Im Einsatz', en: 'In use', fr: 'Utilisé' },
    learn: { de: 'Lerne ich gerade', en: 'Learning now', fr: 'En apprentissage' },
  },
}

export const skills: SkillRow[] = [
  { name: 'Figma (Wireframes, Prototyping)', group: g.design, status: 'use' },
  { name: 'Responsive Design', group: g.design, status: 'use' },
  { name: 'Photoshop · Canva', group: g.design, status: 'use' },
  { name: 'React', group: g.front, status: 'use' },
  { name: 'JavaScript (ES6+)', group: g.front, status: 'use' },
  { name: 'HTML5 · CSS3', group: g.front, status: 'use' },
  { name: 'Tailwind CSS', group: g.front, status: 'use' },
  { name: 'REST-APIs', group: g.front, status: 'use' },
  { name: 'Claude Code · Claude Design', group: g.ai, status: 'use' },
  { name: 'GitHub Copilot', group: g.ai, status: 'use' },
  { name: 'Git · GitHub · VS Code · Netlify', group: g.tools, status: 'use' },
  { name: 'TypeScript', group: g.front, status: 'learn' },
  { name: 'SQL · Supabase', group: g.data, status: 'learn' },
  { name: 'Full Stack Open (Universität Helsinki)', group: g.front, status: 'learn' },
]

// ---------- À propos ----------
export const aboutIntro = {
  title: { de: 'Über mich', en: 'About me', fr: 'À propos' } satisfies T,
}

export const about: T[] = [
  {
    de: 'Ich habe Elektronik in Conakry (Guinea) studiert und dort als IT-Techniker gearbeitet. Danach habe ich Deutsch bis C1 gelernt und studiere heute Mensch-Technik-Interaktion an der Hochschule Ruhr West.',
    en: 'I studied electronics in Conakry, Guinea, and worked there as an IT technician. I then learned German to C1 level, and today I study Human-Technology Interaction at Hochschule Ruhr West.',
    fr: 'J’ai étudié l’électronique à Conakry (Guinée) et j’y ai travaillé comme technicien informatique. J’ai ensuite appris l’allemand jusqu’au niveau C1, et j’étudie aujourd’hui l’interaction humain-technologie à la Hochschule Ruhr West.',
  },
  {
    de: 'Aus der Elektronik kenne ich Schaltpläne: Jedes Bauteil hat einen Zweck, nichts ist zufällig. So gehe ich auch an Oberflächen heran – vom Entwurf in Figma bis zur letzten Zeile Code.',
    en: 'Electronics taught me to read circuit diagrams: every part has a purpose, nothing is accidental. That is how I approach interfaces too – from the Figma draft to the last line of code.',
    fr: 'L’électronique m’a appris à lire des schémas : chaque composant a une raison d’être, rien n’est laissé au hasard. J’aborde les interfaces de la même façon – de la maquette Figma jusqu’à la dernière ligne de code.',
  },
]

// ---------- Contact ----------
export const contact = {
  title: { de: 'Kontakt', en: 'Contact', fr: 'Contact' } satisfies T,
  text: {
    de: 'Ich suche eine Werkstudentenstelle im UX/UI-Design oder in der Frontend-Entwicklung – im Ruhrgebiet oder remote. Am schnellsten erreichen Sie mich per E-Mail.',
    en: 'I’m looking for a working student role in UX/UI design or frontend development – in the Ruhr area or remote. Email is the fastest way to reach me.',
    fr: 'Je cherche un poste de Werkstudent en design UX/UI ou en développement frontend – dans la Ruhr ou à distance. Le plus rapide pour me joindre, c’est l’e-mail.',
  } satisfies T,
}
