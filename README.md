# Portfolio – Fassou Mathias Kolie

Portfolio en **React + TypeScript + Tailwind CSS** (Vite), en allemand, anglais et français, avec thème clair et sombre.
Le concept visuel (« plan technique ») et les couleurs sont décrits dans [`DESIGN.md`](DESIGN.md).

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
| Nom, e-mail, GitHub, LinkedIn, WhatsApp, date « Stand » | `profile` |
| Titre, introduction, annotations autour du portrait | `hero` |
| Le cartouche sous le haut de page | `titleBlock` |
| Les 3 études de cas | `caseStudies` |
| Les autres projets (avec captures) | `projects` |
| La méthode de travail | `process`, `aiNote` |
| Parcours, formation | `jobs`, `education` |
| Compétences (nomenclature) | `skills` |
| À propos, contact | `about`, `contact` |

**Ajouter un projet :** mets la capture dans `public/projects/` puis copie un bloc `{ ... }` dans `projects`.
Pour une étude de cas, mets la capture dans `public/projects/` et écris son chemin dans `image`
(ex. `image: '/projects/kaasen.png'`). Tant que `image` est vide, des hachures s'affichent.

**Ton CV :** remplace `public/Lebenslauf_Fassou_Kolie.pdf` par la nouvelle version, avec le même nom.

**Ton portrait :** `public/portrait.jpg`.

**Les couleurs et polices :** dans `src/index.css` (`@theme` = clair, `[data-theme='dark']` = sombre).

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
  portrait.jpg
  projects/         ← captures des projets
```
