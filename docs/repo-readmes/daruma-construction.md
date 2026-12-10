# Daruma-Construction — Site vitrine d'entreprise

**Site vitrine statique pour une entreprise de construction et de bâtiment : présentation de la société, mot du
directeur, valeurs, réalisations et contact.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/responsive-menu%20burger-21b6a2?style=flat-square)](#)

> **English summary** — Static corporate website for a construction company: company presentation, director's word,
> values, projects and contact. Hand-written HTML / CSS / JS with an accessible burger menu (ARIA states), cards that
> fade in on scroll and a back-to-top button.

---

## Le projet

Un site vitrine simple et solide pour une entreprise du BTP : pas de CMS, pas de dépendance, juste trois fichiers
lisibles que n'importe qui peut reprendre et modifier. L'objectif était de livrer une page d'accueil crédible, avec
une navigation immédiatement compréhensible et un rendu propre sur mobile.

## Fonctionnalités

- **Menu burger accessible** : bouton avec `aria-expanded`, `aria-controls` et libellé explicite.
- **Cartes « Nos valeurs »** qui apparaissent en fondu au défilement (`IntersectionObserver` non utilisé : calcul de
  position, donc compatible avec les navigateurs anciens).
- **Bouton « retour en haut »** qui apparaît après 300 px de défilement.
- **Hero plein écran**, sections introduction / valeurs, pied de page.
- Mise en page responsive, typographie Roboto, structure HTML sémantique (`header`, `nav`, `section`, `article`, `footer`).

## Stack technique

| Couche | Technologies |
|---|---|
| **Structure** | HTML5 sémantique, attributs ARIA et `tabindex` pour la navigation clavier |
| **Styles** | CSS3 (`style.css`), mises en page responsives |
| **Interactions** | JavaScript natif (`menu.js`) : menu burger, apparition au défilement, retour en haut |
| **Dépendances** | aucune (une police Google Fonts) |

## Architecture du dépôt

```
.
├── README.md
├── index.html      page d'accueil (hero, présentation, valeurs)
├── style.css       styles du site
└── menu.js         menu burger, animations au défilement, bouton retour en haut
```

## Lancer le site en local

```bash
git clone https://github.com/omarbakkali/daruma-construction.git
cd daruma-construction
python3 -m http.server 8000    # puis http://localhost:8000
```

L'ouverture directe de `index.html` dans le navigateur fonctionne également.

## Points à finaliser

- [ ] Créer le dossier `pages/` et les pages déjà référencées par la navigation : `directeur.html`,
      `presentation.html`, `realisations.html`, `contact.html` (aujourd'hui les liens renvoient une erreur 404).
- [ ] Ajouter de vraies photos de chantier (avec texte alternatif) pour la section réalisations.
- [ ] Ajouter les métadonnées de partage (Open Graph) et un `favicon`.
- [ ] Ajouter un formulaire de contact ou un lien `mailto:` dans le pied de page.
- [ ] Compresser les images et ajouter un `robots.txt` avant la mise en ligne.

## Auteur

**Omar El Bakkali** — Développeur web & logiciel.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com
