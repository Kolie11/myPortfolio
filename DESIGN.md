# Design system — Portfolio Fassou Mathias Kolie

## Idée directrice : un portrait éditorial en noir et blanc

Inspiré des portfolios « portrait » sobres (grand nom, photo noir et blanc, index numéroté) :
le visiteur voit d'abord **la personne et son nom**, puis le travail.

- Mode sombre : fond noir pur, la photo (fond noir) se fond dans la page.
- Mode clair : fond gris très clair, la photo est posée dans un grand cadre arrondi.
- **Un seul accent : le bleu** (trait sous le rôle, numéros, bouton principal, focus). Tout le reste est noir, blanc, gris.
- Index numéroté 01–05 à droite (grand écran) qui suit la section visible.
- Menu plein écran avec les sections numérotées en grand.
- E-mail en bas à gauche du premier écran, réseaux en bas à droite.
- Chiffres uniquement vérifiables (pas de « 120+ clients » inventés).

## Tokens (src/index.css)

| Token | Sombre | Clair | Usage |
|---|---|---|---|
| `--color-bg` | `#000000` | `#f3f4f6` | Fond de page |
| `--color-surface` | `#0f0f11` | `#ffffff` | Cartes, sections alternées |
| `--color-surface-2` | `#18181b` | `#e7e8ec` | Zones d'image |
| `--color-ink` | `#f4f4f5` | `#0b0b0c` | Texte principal |
| `--color-muted` | `#9d9da5` | `#5b5e67` | Texte secondaire |
| `--color-line` | `#27272b` | `#d8dae0` | Traits, bordures |
| `--color-blue` | `#6b97ff` | `#1d4ed8` | Bleu pour texte et traits (≥ 4.5:1) |
| `--color-blue-fill` | `#2563eb` | `#1d4ed8` | Fond des boutons bleus, texte blanc |

Typographie : **Jost** (titres, géométrique façon Futura) et **Inter** (texte).
Rayons : boutons et pastilles `999px`, cartes `1.5–2rem`.

## Composants

| Composant | Fichier |
|---|---|
| En-tête (statut, langues, thème, menu) + menu plein écran | `components/Header.tsx` |
| Index latéral 01–05 | `components/SideIndex.tsx` |
| Haut de page (nom, rôle, photo, chiffres, e-mail, réseaux, outils) | `components/Hero.tsx` |
| Titre de section (numéro + trait bleu + titre) | `components/ui.tsx` → `SectionHead` |
| Bouton (principal bleu / contour) | `components/ui.tsx` → `Button` |

## Règles

- Contraste texte ≥ 4.5:1 dans les deux thèmes ; cibles tactiles ≥ 44 px.
- Le menu se ferme avec Échap et rend le focus au bouton.
- Animations limitées aux survols, désactivées avec `prefers-reduced-motion`.
