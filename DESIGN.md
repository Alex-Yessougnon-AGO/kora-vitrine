# KORA — Design system

**Concept : Contemporary Electrical Craftsmanship.**
Un cabinet d'ingénierie électrique contemporain, à la rigueur architecturale et à la chaleur sobre. Le site n'est pas un template d'artisan : c'est une marque éditoriale, faite de typographie, de vides et de détails techniques.

## 1. Palette officielle

| Token | Rôle | Hex | Usage |
|---|---|---|---|
| `--c-graphite` | Primary — Deep Graphite | `#202A27` | En-tête, titres, sections sombres, pied de page |
| `--c-limestone` | Background — Warm Limestone | `#F3F0E8` | Fond principal clair |
| `--c-copper` | Accent — Burnt Copper | `#A65F43` | Filets, mots en italique, index, accents rares |
| `--c-brass` | Highlight — Muted Brass | `#D5AC50` | Appels à l'action, numéros d'étape, liens WhatsApp |
| `--c-sage` | Secondary — Sage Industrial | `#66756A` | Complément, bordures, textes secondaires |
| `--c-stone` | Border — Stone | `#DDD8CC` | Séparateurs, bordures discrètes |
| `--c-white` | White — Pure White | `#FFFFFF` | Champs de formulaire, contraste ponctuel |

Déclinaisons dérivées, utilisées avec parcimonie : `--c-limestone-deep` `#E9E4D8` (fonds de section), `--c-sage-deep` `#4F5D53` (petits textes lisibles sur clair), `--c-copper-dark` `#8E4E35` (petits textes accentués sur clair), `--c-copper-light` `#E0A184` (italiques sur graphite), `--c-brass-light` `#E2BC65` (survol du laiton).

**Règles.** Le fond reste clair. Le graphite porte la navigation et les titres. Le cuivre reste un accent (filets, italiques, numéros). Le laiton est réservé aux actions principales et aux chiffres d'étape. Le vert sauge ne sert qu'à compléter. Les contrastes sont documentés dans `css/tokens.css` et `css/global.css`.

## 2. Typographie

| Famille | Fichier local | Rôle |
|---|---|---|
| **Newsreader** (300–700, romain + italique) | `assets/fonts/newsreader-*.woff2` | Titres, accroches éditoriales, mots en italique, chiffres clés |
| **IBM Plex Sans** (400, 500, 600) | `assets/fonts/ibm-plex-sans-*.woff2` | Paragraphes, boutons, navigation, formulaires |
| **IBM Plex Mono** (400, 500) | `assets/fonts/ibm-plex-mono-*.woff2` | Numéros, libellés techniques, annotations, index |

Les polices sont hébergées localement. Aucune requête n'est faite vers Google Fonts au chargement. Ne pas remplacer ces familles par Inter, Poppins, Roboto ou Montserrat.

**Échelle indicative.** H1 d'accueil : `clamp(2.7rem, 12.4vw, 6rem)`, ligne 0,9. H1 de page : `clamp(2.65rem, 7.5vw, 5.4rem)`. H2 de section : `clamp(2.35rem, 5vw, 4rem)`. Corps : 1rem, ligne 1,65. Lecture longue : 65–75 caractères. Les titres sont `text-wrap: balance`, les paragraphes `text-wrap: pretty`.

## 3. Grille et espacement

- Conteneur maximal : **1240 px**, marges latérales `clamp(1.25rem, 5vw, 3.5rem)`.
- Grille conceptuelle : 12 colonnes desktop, 4 colonnes mobile.
- Rythme vertical : `--section-y: clamp(4.25rem, 9vw, 8rem)`.
- Espacements : échelle de 4 px (`--space-1` à `--space-24`).
- Séparateurs : filets de 1 px `--c-stone` sur clair, `rgba(243,240,232,.16)` sur graphite.
- Alternance de sections claires, de fonds `limestone-deep` et de deux moments graphite (processus, pied de page).

## 4. Formes et composants

- Cartes et médias : rayon 4–8 px (`--radius-sm` à `--radius-lg`). Boutons : 4 px.
- Ombres : une seule valeur douce (`--shadow-soft`), réservée au bouton WhatsApp flottant et au message d'information.
- Aucun dégradé décoratif, aucun effet de verre, aucune icône fantaisie. Les icônes sont des SVG tracés au trait de 1,6 px.
- Boutons : laiton sur graphite (`btn--brass`) pour l'action principale ; contour graphite (`btn--outline`) pour l'action secondaire ; cuivre réservé aux cas d'urgence.
- Liens textuels : `link-arrow`, soulignés d'un filet cuivre, flèche qui se déplace au survol.
- Listes à puces : carré cuivre de 5 px, pas de puce ronde.
- Tableau de zones : lignes fines, statut en mono avec carré laiton.
- Formulaire : champs blancs, bord 1 px, focus anneau laiton, erreurs en rouge sombre #8F2F21, messages reliés en `aria-describedby`.

## 5. Mouvement

Un seul moment orchestré : l'entrée du hero et du chapeau de page (translation + opacité, courbe exponentielle). Les survols déplacent légèrement les flèches et zooment les images de 3 %. Le tiroir mobile glisse et fond. La visionneuse s'ouvre nativement. Tout est neutralisé par `prefers-reduced-motion: reduce`.

## 6. Photographie

Neuf visuels locaux, en WebP (deux largeurs) avec repli JPEG. Style documentaire : tableaux, câblage, outillage, éclairage, matières minérales. **Ces neuf visuels sont des illustrations générées par IA**, signalées comme telles dans l'interface (« Illustration », « Visuels indicatifs »). Ils ne représentent aucun chantier réel. Ils doivent être remplacés par des photographies authentiques de chantiers, avec l'accord des clients, avant la mise en ligne publique. Voir `README.md`, section « Remplacer les visuels ».

## 7. Ton et copywriting

Français clair, précis, sans jargon inutile. Phrases courtes. Pas de superlatifs invérifiables, pas de chiffres inventés. Les informations absentes sont affichées « À compléter » ou dans un encadré honnête. Les FAQ et mentions légales expliquent le fonctionnement réel : formulaire sans backend, photo non transmise automatiquement, devis non automatique.

## 8. Fichiers

- `css/tokens.css` : polices locales, couleurs, échelle, rayons.
- `css/reset.css` : remise à zéro.
- `css/global.css` : base, titres, utilitaires, focus, sélection, animations.
- `css/layout.css` : en-tête, navigation, pied de page, chapeaux, CTA, WhatsApp flottant, toast.
- `css/components.css` : boutons, liens, FAQ, formulaires, tableau de zones, visionneuse.
- `css/responsive.css` : bascules 560 / 720 / 900 / 980 / 1080 / 1280 px.
- `css/pages/*.css` : styles propres à chaque page.
