# Changelog

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [1.0.0] - 2026-11-29

### Ajouté
- 8 pages : accueil, histoire, chef, menu, galerie, événements, contact, réservation
- Menu dynamique chargé depuis `data/menu.json`
- Formulaires de réservation et de contact avec validation côté client (envoi simulé)
- Affichage responsive (1024, 768 et 480 px) et respect de `prefers-reduced-motion`
- Lien d'évitement, `aria-current`, rôles ARIA des onglets du menu
- Documentation : README, architecture

### Modifié
- Scripts migrés de JavaScript vers TypeScript (mode strict)
- Menu construit avec `createElement` et `textContent` plutôt qu'avec `innerHTML`
- Pages déplacées à la racine du dépôt
- Styles en ligne remplacés par des classes dans `components.css`
- Coordonnées, noms et adresses remplacés par des données fictives
