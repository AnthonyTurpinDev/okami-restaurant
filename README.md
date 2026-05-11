# ŌKAMI — Restaurant Gastronomique · Site Vitrine

> Site vitrine premium pour un restaurant gastronomique deux étoiles Michelin.  
> Construit avec rigueur, pensé comme un produit.

---

## Aperçu

![ŌKAMI Preview](assets/images/preview.png)

Un site vitrine de restaurant haut de gamme développé avec une approche **produit** : chaque décision de design sert l'expérience utilisateur, chaque ligne de code est justifiée.

---

## Objectif

Créer une présence web qui reflète l'identité d'un établissement d'exception :
- **Convaincre** en moins de 5 secondes
- **Informer** sans surcharger
- **Convertir** vers la réservation

---

## Technologies utilisées

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique (ARIA, rôles, landmarks) |
| Style | CSS3 (custom properties, grid, flexbox, clamp) |
| Interactivité | JavaScript ES6+ (DOM, events, IntersectionObserver, Fetch API) |
| Données | JSON (menu dynamique) |
| Fonts | Google Fonts — Cormorant Garamond + Jost |
| Images | Unsplash (CDN, lazy loading) |

Aucun framework, aucune dépendance. Vanilla only.

---

## Structure du projet

```
restaurant-website/
│
├── index.html            # Page d'accueil (hero, concept, chef, galerie)
├── menu.html             # Page menu (chargement JSON dynamique + tabs)
├── reservation.html      # Page réservation (formulaire validé)
│
├── assets/
│   ├── images/           # Visuels locaux (screenshots, favicon)
│   └── icons/            # Icônes SVG éventuelles
│
├── css/
│   ├── style.css         # Variables CSS, base, typographie, utilitaires
│   ├── layout.css        # Navbar, hero, sections, grilles, footer
│   ├── components.css    # Boutons, cartes menu, formulaire, toast
│   └── responsive.css    # Breakpoints 1024px / 768px / 480px
│
├── js/
│   ├── main.js           # Scroll, navbar, reveal (IntersectionObserver), toast
│   ├── menu.js           # Fetch JSON, rendu dynamique, switch tabs
│   └── reservation.js    # Validation formulaire, gestion erreurs, feedback
│
├── data/
│   └── menu.json         # Données menu structurées (4 catégories)
│
└── README.md
```

---

## Fonctionnalités

### Navigation
- Navbar fixe avec effet de fond au scroll (`scrolled` class)
- Lien actif mis en évidence selon la section visible (IntersectionObserver)
- Menu hamburger animé pour mobile (CSS transitions)
- Smooth scroll sur tous les liens d'ancre

### Page d'accueil
- Hero full-screen avec image parallax au scroll
- Animation de zoom-out au chargement de la page
- Stats bar (4 indicateurs clés)
- Section Concept avec image + piliers de valeurs
- Section Chef avec citation, biographie, récompenses
- Galerie asymétrique CSS Grid (6 images, 2 rangées)
- CTA Réservation final

### Page Menu
- Chargement des données via `fetch()` depuis `menu.json`
- Rendu dynamique des catégories et plats
- Tabs avec switch animé et ARIA (`tablist`, `tabpanel`)
- Tags visuels (Signature, Végétarien, Coup de cœur)
- Reveal progressif à l'affichage de chaque panel

### Page Réservation
- Validation complète côté client (champ par champ)
- Validation live au `blur` sur chaque champ
- Messages d'erreur accessibles (`role="alert"`)
- Date minimum = aujourd'hui (attribut dynamique)
- Simulation de soumission asynchrone (Promise + setTimeout)
- Feedback succès/erreur avec toast notification
- Bloc engagements (confirmation, flexibilité, personnalisation)

### Accessibilité
- Structure HTML sémantique (`main`, `nav`, `header`, `footer`, `section`)
- Attributs ARIA sur éléments interactifs
- Focus visible sur tous les éléments clavier
- `prefers-reduced-motion` respecté
- Contrastes conformes WCAG AA

### Performance
- Images avec `loading="lazy"`
- Fonts avec `preconnect`
- Transitions GPU (`transform`, `opacity`)
- `passive: true` sur tous les listeners de scroll

---

## Installation

```bash
# Cloner le projet
git clone https://github.com/username/okami-restaurant.git

# Ouvrir dans le navigateur
# (un serveur local est nécessaire pour fetch() sur menu.json)

# Option 1 — VS Code Live Server
# Clic droit sur index.html → Open with Live Server

# Option 2 — Python
python -m http.server 8080

# Option 3 — Node.js
npx serve .
```

---

## Commits (exemple de convention)

```
feat: create responsive navbar with scroll behavior
feat: add hero section with parallax and fade animations
feat: implement menu JSON loading and dynamic tab rendering
feat: add reservation form with full client-side validation
fix: correct gallery grid on tablet breakpoint
style: refine spacing and typography scale
refactor: extract reveal logic to IntersectionObserver utility
docs: update README with project structure and setup
```

---

## Design System

| Token | Valeur |
|---|---|
| `--color-gold` | `#c9a84c` |
| `--color-black` | `#0a0a0a` |
| `--color-white` | `#f5f0eb` |
| `--font-display` | Cormorant Garamond |
| `--font-body` | Jost |
| Breakpoint tablet | 1024px |
| Breakpoint mobile | 768px |
| Breakpoint small | 480px |

---

## Auteur

Développé dans le cadre d'un projet personnel.  
Approche : **produit avant tout** — penser utilisateur, construire propre, livrer sobre.

---

*"La perfection naît du dépouillement."*
