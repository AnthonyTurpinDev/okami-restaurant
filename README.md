# okami-restaurant

Site vitrine d'un restaurant fictif : 3 pages, menu chargé depuis un fichier JSON, formulaire de réservation validé côté client. TypeScript, HTML et CSS, sans framework.

**Projet de démonstration** : le restaurant, son nom et ses contenus sont inventés.

**Démo** : https://anthonyturpindev.github.io/okami-restaurant/ · [Changelog](CHANGELOG.md)

![Aperçu du site](docs/screenshot.png)

## Pages

| Page | Contenu |
|---|---|
| `index.html` | Accueil : présentation, concept, chef, galerie, appel à la réservation |
| `menu.html` | Menu par catégories, chargé depuis `data/menu.json` |
| `reservation.html` | Formulaire de réservation avec validation |

## Fonctionnalités

- Barre de navigation fixe, lien actif selon la section visible, menu mobile
- Défilement fluide sur les liens d'ancre
- Menu dynamique : lecture de `menu.json` avec `fetch()`, rendu par catégorie, onglets
- Formulaire : validation champ par champ (au `blur` et à l'envoi), messages d'erreur, date minimale du jour
- Notification (toast) de confirmation ou d'erreur
- Affichage adapté mobile, tablette et ordinateur
- Animations d'apparition, désactivées si `prefers-reduced-motion` est activé

## Stack

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique, attributs ARIA |
| Style | CSS (variables, grid, flexbox) |
| Logique | TypeScript, compilé en JavaScript |
| Données | JSON |
| Polices | Google Fonts (Cormorant Garamond, Jost) |
| Images | Unsplash |

Aucun framework. Seule dépendance de développement : TypeScript.

## Lancer le projet

Prérequis : Node.js 18 ou plus récent, Python 3 (pour le serveur local).

```bash
git clone https://github.com/AnthonyTurpinDev/okami-restaurant.git
cd okami-restaurant
npm install
npm run build
npm run serve
```

Ouvre ensuite http://localhost:8080.

Un serveur local est nécessaire : `fetch()` et les modules JavaScript ne fonctionnent pas en ouvrant le fichier directement (`file://`).

| Commande | Rôle |
|---|---|
| `npm run build` | Compile `src/*.ts` vers `js/*.js` |
| `npm run watch` | Recompile à chaque modification |
| `npm run serve` | Serveur local sur le port 8080 |

## Structure

```
okami-restaurant/
├── index.html, menu.html, reservation.html
├── src/          # sources TypeScript (à modifier)
├── js/           # JavaScript compilé (versionné pour GitHub Pages)
├── css/          # style, layout, components, responsive
├── data/         # menu.json
├── assets/       # images locales
├── docs/         # capture d'écran, architecture
├── package.json
└── tsconfig.json
```

Les fichiers de `js/` sont générés : modifie `src/`, puis lance `npm run build`. Détails dans [docs/architecture.md](docs/architecture.md).

## Limites connues

- Le formulaire n'envoie rien : la soumission est simulée côté client, aucune donnée n'est enregistrée.
- Le menu est statique (`menu.json`), sans back-office.
- Les images viennent d'Unsplash et nécessitent une connexion.
- Pas de tests automatisés.

## Crédits

Photos : [Unsplash](https://unsplash.com), selon leur licence.

## Auteur

Anthony Turpin · [GitHub](https://github.com/AnthonyTurpinDev) · [LinkedIn](https://www.linkedin.com/in/anthony-turpin-16918a269)
