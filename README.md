# Portfolio – Fassou Mathias Kolie

Portfolio en **React + TypeScript + Tailwind CSS** (Vite), en allemand, anglais et français, avec thème clair et sombre.
Le concept visuel et les couleurs sont décrits dans [`DESIGN.md`](DESIGN.md).

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvre ensuite l'adresse affichée (en général http://localhost:5173).

## Modifier le contenu

**Tout le texte du site est dans `src/content.ts`.** Tu n'as pas besoin de toucher aux composants.

Chaque texte existe en trois langues :

```ts
title: { de: 'Projekte', en: 'Work', fr: 'Projets' },
```

Si tu oublies une langue, TypeScript affiche une erreur au build : c'est voulu, pour qu'aucun texte ne manque.

| Quoi | Où, dans `src/content.ts` |
|---|---|
| Nom, e-mail, GitHub, LinkedIn, X, WhatsApp, photos | `profile` |
| Haut de page : salutation, nom, introduction | `hero` |
| Les chiffres et la rangée d'outils | `stats`, `toolbelt` |
| Les 3 études de cas | `caseStudies` |
| Les autres projets (avec captures) | `projects` |
| La phrase sur l'IA | `aiNote` |
| Parcours, formation | `jobs`, `education` |
| Compétences | `skills` |
| À propos (texte et infos clés), contact | `about`, `aboutIntro`, `contact` |

**Ajouter un projet :** mets la capture dans `public/projects/` puis copie un bloc `{ ... }` dans `projects`.
Pour une étude de cas, mets la capture dans `public/projects/` et écris son chemin dans `image`
(ex. `image: '/projects/kaasen.png'`). Tant que `image` est vide, un grand numéro s'affiche.

**Ton CV :** remplace `public/Lebenslauf_Fassou_Kolie.pdf` par la nouvelle version, avec le même nom.

**Tes photos :** `public/photo.jpg` (haut de page) et `public/portrait.jpg` (dessin, section À propos).

**Les couleurs et polices :** dans `src/index.css` (`@theme` = sombre, `[data-theme='light']` = clair).

**L'ordre des sections :** dans `src/App.tsx`.

## Mettre en ligne sur Netlify

Le fichier `netlify.toml` est prêt (`npm run build`, dossier `dist`).
Le fichier `public/_redirects` renvoie toutes les adresses vers la page, pour que les anciens liens
(`/portfolio`, `/kontakt`…) ne donnent pas d'erreur 404.

Si ton site Netlify est relié à ce dépôt, il se met à jour à chaque `git push` sur `main`.

## Structure

```
src/
  content.ts        ← tout le contenu (à modifier)
  types.ts          ← la forme des données
  lang.tsx          ← la langue DE/EN/FR
  theme.tsx         ← le thème clair/sombre
  App.tsx           ← l'ordre des sections
  components/       ← une section par fichier
public/
  Lebenslauf_Fassou_Kolie.pdf
  photo.jpg
  portrait.jpg
  projects/         ← captures des projets
```

## Animations (GSAP)

Toutes les animations sont dans `src/motion/usePageMotion.ts` (et celle des cartes de projets dans `src/components/Projects.tsx`).
Elles s'accrochent à des attributs posés dans les composants :

- `data-reveal` : le bloc monte en fondu quand il arrive à l'écran. Ajoute-le à n'importe quel élément.
- `data-rule` : un petit trait bleu qui se dessine.
- `data-count="10"` : un chiffre qui compte jusqu'à sa valeur.
- `data-clip` : une capture de projet qui se dévoile.

Si quelqu'un a activé « réduire les animations » sur son appareil, rien ne bouge et tout s'affiche directement.
La rangée d'outils qui défile se règle dans `src/index.css` (classe `.marquee`, vitesse `38s`).
