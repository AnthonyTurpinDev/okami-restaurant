# Architecture

## Du TypeScript au navigateur

Les sources sont dans `src/`. `npm run build` (tsc) les compile vers `js/`, chargé par les pages avec `<script type="module">`. Le dossier `js/` est versionné, car GitHub Pages ne compile pas le TypeScript. Le `tsconfig.json` active `strict` : un build en erreur ne doit pas être commité.

## Modules

| Fichier | Rôle | Exporte |
|---|---|---|
| `src/config.ts` | Constantes : URL du menu, durées, seuils, limites des formulaires | `CONFIG` |
| `src/main.ts` | Navigation, menu mobile, apparition au scroll, parallax, toast, transitions | `Reveal`, `Toast` |
| `src/menu.ts` | Chargement de `menu.json`, rendu des catégories, onglets | |
| `src/reservation.ts` | Validation et envoi simulé de la réservation | |
| `src/contact.ts` | Validation et envoi simulé du message de contact | |

## Scripts par page

| Page | Scripts chargés |
|---|---|
| `menu.html` | `main.js`, `menu.js` |
| `reservation.html` | `main.js`, `reservation.js` |
| `contact.html` | `main.js`, `contact.js` |
| Autres pages | `main.js` |

## Flux du menu

1. `menu.js` appelle `fetch(CONFIG.MENU_URL)`.
2. La forme des données est vérifiée (`categories` doit être un tableau).
3. Onglets et panneaux sont créés avec `createElement` et `textContent` : le contenu du JSON n'est jamais interprété comme du HTML.
4. En cas d'échec, un message d'erreur remplace le menu.

## Flux des formulaires

1. Chaque champ est validé au `blur`, puis tous à l'envoi.
2. Une erreur affiche un message sous le champ et donne le focus au premier champ invalide.
3. Si tout est valide, l'envoi est simulé (`Promise` et `setTimeout`), puis le formulaire est vidé.
4. Réservation : échec simulé une fois sur vingt. Contact : succès systématique.

## CSS

| Fichier | Contenu |
|---|---|
| `style.css` | Variables, reset, typographie, utilitaires, révélation au scroll |
| `layout.css` | Navigation, hero, grilles de sections, pied de page |
| `components.css` | Boutons, cartes, formulaires, encadrés, grilles propres aux pages |
| `responsive.css` | Breakpoints 1024, 768 et 480 px, `prefers-reduced-motion` |

## Choix

- Pas de framework : le site est statique et les besoins sont simples.
- Données fictives (`example.com`, numéro en `01 99 00`) pour ne désigner aucun établissement ni aucune personne réels.
