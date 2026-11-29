# okami-restaurant

Site vitrine d'un restaurant fictif : 8 pages, menu chargé depuis un fichier JSON, deux formulaires validés côté client. TypeScript, HTML et CSS, sans framework.

**Projet de démonstration** : le restaurant, les personnes, les adresses et les coordonnées sont inventés. Les photos sont des images d'illustration.

[Changelog](CHANGELOG.md) · [Architecture](docs/architecture.md)


## Pages

| Page | Contenu |
|---|---|
| `index.html` | Accueil : présentation, chef, galerie, appel à la réservation |
| `about.html` | Histoire, philosophie, chronologie, engagements |
| `chef.html` | Portrait du chef et de la brigade |
| `menu.html` | Menu par catégories, chargé depuis `data/menu.json` |
| `gallery.html` | Galerie de photos |
| `events.html` | Privatisation et événements |
| `contact.html` | Coordonnées, horaires, formulaire de contact |
| `reservation.html` | Formulaire de réservation |

## Fonctionnalités

- Navigation fixe, menu mobile, page courante marquée (`aria-current`)
- Menu dynamique : lecture de `menu.json` avec `fetch()`, onglets par catégorie
- Deux formulaires avec validation champ par champ, messages d'erreur liés aux champs
- Date minimale du jour sur la réservation, couverts limités à 6
- Notification (toast), apparition au scroll, parallax léger sur l'accueil
- Affichage adapté à 1024, 768 et 480 px
- `prefers-reduced-motion` respecté en CSS et en JavaScript

## Stack

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique, ARIA |
| Style | CSS (variables, grid, flexbox) |
| Logique | TypeScript strict, compilé en JavaScript |
| Données | JSON |
| Polices / images | Google Fonts / Unsplash |

Aucun framework. Seule dépendance de développement : TypeScript.

## Lancer le projet

Prérequis : Node.js 18 ou plus récent, Python 3.

```bash
git clone https://github.com/AnthonyTurpinDev/okami-restaurant.git
cd okami-restaurant
npm install
npm run build
npm run serve
```

Ouvre http://localhost:8080. Un serveur local est nécessaire : `fetch()` et les modules ne fonctionnent pas en `file://`.

| Commande | Rôle |
|---|---|
| `npm run build` | Compile `src/*.ts` vers `js/*.js` |
| `npm run watch` | Recompile à chaque modification |
| `npm run serve` | Serveur local sur le port 8080 |

## Structure

```
okami-restaurant/
├── *.html        # 8 pages
├── src/          # sources TypeScript (à modifier)
├── js/           # JavaScript compilé (versionné pour GitHub Pages)
├── css/          # style, layout, components, responsive
├── data/         # menu.json
├── docs/         # capture d'écran, architecture
├── package.json
└── tsconfig.json
```

## Limites connues

- Les deux formulaires n'envoient rien : la soumission est simulée, aucune donnée n'est enregistrée.
- Dans la réservation, un échec d'envoi est simulé exprès une fois sur vingt.
- Le créneau du déjeuner (samedi uniquement) n'est pas contrôlé par le code.
- Le menu est statique, sans back-office.
- La navigation et le pied de page sont recopiés dans les 8 pages.
- Les images viennent d'Unsplash et nécessitent une connexion.
- Pas de tests automatisés, pas d'audit d'accessibilité : aucune conformité n'est revendiquée.

## Crédits

Photos : [Unsplash](https://unsplash.com). Polices : Google Fonts.

## Auteur

Anthony Turpin · [GitHub](https://github.com/AnthonyTurpinDev) · [LinkedIn](https://www.linkedin.com/in/anthony-turpin-16918a269)
