# Design system — Portfolio Fassou Mathias Kolie

## Idée directrice : le plan technique

Fassou vient de l'électronique (schémas, plans) et étudie l'interaction humain-technologie.
Le site reprend donc le langage d'un **plan technique** plutôt que les codes des modèles de
portfolio vus partout (cartes arrondies, néons, dégradés) :

- une **grille de papier millimétré** discrète en fond ;
- des **traits fins de 1 px** au lieu des ombres ;
- des **annotations en police mono** (index de section, cotes, légendes) ;
- un **cartouche** (le tableau d'identification en bas des plans) pour les infos clés ;
- des **hachures** pour les emplacements d'image vides, comme les coupes en dessin technique ;
- une **nomenclature** (« Stückliste ») pour les compétences ;
- un **schéma de flux** pour la méthode de travail ;
- le **portrait au crayon** avec repères de coupe et lignes de rappel.

Les couleurs : bleu (l'encre du plan), blanc, noir, gris. Pas d'autre teinte.

## Tokens (src/index.css)

| Token | Clair | Sombre | Usage |
|---|---|---|---|
| `--color-bg` | `#ffffff` | `#0a0c10` | Fond de page |
| `--color-surface` | `#f6f7f9` | `#11141a` | Zones secondaires, cartes |
| `--color-ink` | `#0b0c0e` | `#eceef2` | Texte principal |
| `--color-muted` | `#5b616e` | `#9aa1ad` | Texte secondaire, annotations |
| `--color-line` | `#d9dce2` | `#262b35` | Traits, bordures |
| `--color-grid` | `#eef0f4` | `#141821` | Grille de fond |
| `--color-blue` | `#1d4ed8` | `#7aa2ff` | Texte et traits bleus (contraste ≥ 4.5:1) |
| `--color-blue-fill` | `#1d4ed8` | `#2f5bea` | Fonds bleus (boutons) |
| `--color-on-blue` | `#ffffff` | `#ffffff` | Texte sur fond bleu |

Typographie : **IBM Plex Sans** (texte, titres) et **IBM Plex Mono** (annotations, chiffres, étiquettes).
Une famille d'origine ingénierie, cohérente avec le concept.

Rayons : `0` partout (plan technique), sauf le bouton de thème et les pastilles de langue (`999px`).

## Composants

| Composant | Fichier | Notes |
|---|---|---|
| En-tête de section (`§ 01 — Titre` + trait) | `components/ui.tsx` → `SectionHead` | Un seul `h2` par section |
| Bouton principal / secondaire | `ui.tsx` → `Button` | Hauteur min. 48 px, focus visible bleu |
| Sélecteur de langue | `Header.tsx` | `role="group"`, `aria-pressed` |
| Bouton de thème | `Header.tsx` | `aria-label` traduit |
| Cartouche | `Hero.tsx` → `TitleBlock` | `<dl>` |
| Feuille d'étude de cas | `CaseStudies.tsx` | Image ou hachures |
| Schéma de flux | `Process.tsx` | Liste ordonnée, flèches décoratives `aria-hidden` |
| Nomenclature | `Skills.tsx` | Vrai `<table>` avec `<caption>` |

## Règles

- Contraste texte ≥ 4.5:1 dans les deux thèmes, cibles tactiles ≥ 44 px.
- Les animations se limitent aux transitions de survol ; tout est désactivé avec `prefers-reduced-motion`.
- Aucun chiffre ni avis inventé : seulement des faits vérifiables.
