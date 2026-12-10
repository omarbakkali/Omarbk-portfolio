# Dar Anfa Palace — Site vitrine & réservation

**Site web haut de gamme pour un hôtel de luxe à Casablanca : chambres et suites avec tarifs, spa & hammam,
restaurant, expériences, galerie, parcours de réservation et réservation directe — en français, anglais et arabe.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![i18n](https://img.shields.io/badge/i18n-FR%20%C2%B7%20EN%20%C2%B7%20AR%20(RTL)-4c9aff?style=flat-square)](#multilingue--rtl)
[![Vercel](https://img.shields.io/badge/d%C3%A9ploiement-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://dar-anfa-palace.vercel.app/)

**[Site en ligne](https://dar-anfa-palace.vercel.app/)**

> **English summary** — Luxury hotel website (static HTML / CSS / JS) for Dar Anfa Palace in Casablanca: rooms and
> suites with prices, photo galleries and amenities, spa & hammam, restaurant, experiences, seasonal offers, a stay
> search bar with price estimate, and direct booking through WhatsApp or e-mail. Fully trilingual (FR / EN / AR) with
> right-to-left support, motion design and hardened HTTP headers.

---

## Sommaire

- [Aperçu](#aperçu)
- [Le projet](#le-projet)
- [Pages & parcours](#pages--parcours)
- [Multilingue & RTL](#multilingue--rtl)
- [Stack technique](#stack-technique)
- [Architecture du dépôt](#architecture-du-dépôt)
- [Lancer le site en local](#lancer-le-site-en-local)
- [Configuration](#configuration)
- [Déploiement](#déploiement)
- [Performance & accessibilité](#performance--accessibilité)
- [Auteur](#auteur)
- [Licence](#licence)

---

## Aperçu

| Accueil | Chambres & suites |
|---|---|
| ![Accueil](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/1.jpg) | ![Chambres et suites](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/2.jpg) |

| Suite Junior | Détails du séjour |
|---|---|
| ![Suite Junior](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/3.jpg) | ![Détails du séjour](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/4.jpg) |

| Restaurant Le Cèdre | Spa & hammam |
|---|---|
| ![Restaurant](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/5.jpg) | ![Spa Anfa](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/6.jpg) |

| Galerie | Version arabe (RTL) |
|---|---|
| ![Galerie](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/7.jpg) | ![Interface arabe](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/daranfa/8.jpg) |

<sub>Captures réelles du site déployé, avec des contenus de démonstration.</sub>

---

## Le projet

Un hôtel de luxe se vend d'abord par l'image et par la fluidité du parcours : le visiteur doit ressentir le lieu en
quelques secondes, comprendre l'offre (chambres, spa, restaurant, expériences) puis réserver sans friction.

Le site a été construit autour de trois idées :

1. **Immersion** — visuels plein écran, animations discrètes au défilement, typographie éditoriale.
2. **Clarté de l'offre** — chaque univers a sa page, les chambres affichent surfaces, capacités, équipements et
   tarifs réels.
3. **Réservation directe** — pas de moteur de réservation tiers : une barre de séjour estime le prix et le visiteur
   envoie sa demande par WhatsApp ou e-mail, ce qui supprime les commissions et les abandons de formulaire.

---

## Pages & parcours

| Page | Contenu |
|---|---|
| `index.html` | Hero, barre de recherche de séjour, mise en avant des univers, offres |
| `room.html` | Fiche chambre / suite : galerie, équipements, tarif, disponibilité |
| `reserver.html` | Parcours de réservation : dates, voyageurs, estimation du séjour |
| `offres.html` | Offres et séjours à thème |
| `spa.html` | Spa Anfa : soins, hammam, rituels |
| `restaurant.html` | Restaurant Le Cèdre : cartes et horaires |
| `experiences.html` | Expériences (excursions, découvertes) |
| `engagement.html` | Démarche et engagements de la maison |
| `galerie.html` | Galerie photographique |
| `contact.html` | Coordonnées et accès |
| `account.html` | Espace de suivi de la demande |
| `404.html` | Page d'erreur soignée |

**Parcours de réservation**

```
Accueil ──► barre de séjour (dates · voyageurs · chambre)
   │
   ├──► Fiche chambre ──► Détails du séjour (prix estimé par nuit)
   │
   └──► Envoi de la demande ──► WhatsApp (message pré-rempli) ou e-mail
```

---

## Multilingue & RTL

| Langue | Interface | Direction |
|---|---|---|
| **Français** (défaut) | ✅ | `ltr` |
| **English** | ✅ | `ltr` |
| **العربية** | ✅ | **`rtl`** |

Le jeu de traductions est centralisé dans `i18n-data.js` et appliqué par `i18n.js` : au passage en arabe, le
document bascule en `dir="rtl"` et toute la mise en page (barre de réservation, grilles, galeries) se réorganise.
Le choix de langue est mémorisé d'une visite à l'autre.

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Structure** | HTML5 sémantique, 13 pages statiques |
| **Styles** | CSS3 (`app.css` pour le socle, `pages.css` pour les pages internes) |
| **Interactions** | JavaScript natif — `layout.js`, `site.js`, `motion.js`, `i18n.js` |
| **Données** | `data/rooms.json` (catalogue chambres : prix, capacité, équipements, photos) |
| **Médias** | Images optimisées `.webp` (avec repli `.jpg`/`.svg`), jeux de tailles multiples par visuel |
| **Hébergement** | Vercel, en-têtes et cache déclarés dans `_headers` |

---

## Architecture du dépôt

```
.
├── README.md                 ← ce fichier
└── site/                     ← le site (racine déployée)
    ├── index.html
    ├── room.html  reserver.html  offres.html  account.html
    ├── spa.html  restaurant.html  experiences.html  engagement.html
    ├── galerie.html  contact.html  404.html
    ├── app.css  pages.css
    ├── layout.js  site.js  motion.js
    ├── i18n.js  i18n-data.js
    ├── config.js             coordonnées de réservation directe (WhatsApp, e-mail)
    ├── data/rooms.json       catalogue des chambres et suites
    ├── img/                  visuels optimisés (webp, jpg, svg)
    ├── _headers              en-têtes de sécurité et de cache
    ├── robots.txt
    └── favicon.*
```

---

## Lancer le site en local

Le site est entièrement statique : aucun build, aucune dépendance. Servez le dossier `site/` :

```bash
cd site
python3 -m http.server 8000
```

Puis ouvrir **http://localhost:8000**. Un serveur local est nécessaire (et suffisant) pour que le chargement de
`data/rooms.json` fonctionne comme en production.

---

## Configuration

Les coordonnées de réservation directe sont regroupées dans `site/config.js` :

```js
window.SITE = {
  whatsapp: '212XXXXXXXXX',          // numéro WhatsApp (format international, sans +)
  email: 'reservation@exemple.com',  // adresse de contact
  phone: '+212 ...',
  static: true                       // true : les chambres viennent de data/rooms.json
};
```

Passer `static` à `false` permet de brancher une API (`/api/rooms`) sans toucher au reste du code : la fonction
`window.getRooms()` bascule automatiquement avec un repli sur le fichier JSON.

Pour ajouter ou modifier une chambre, il suffit d'éditer `data/rooms.json` (nom, type, surface, capacité, prix,
équipements, galerie).

---

## Déploiement

1. Importer le dépôt sur Vercel.
2. **Root Directory** : `site` — Framework preset : *Other* — Build command : *aucune*.
3. Déployer : `_headers` applique `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
   `Permissions-Policy`, un cache de 24 h sur `/img/*` et une revalidation des `.js` / `.css`.

---

## Performance & accessibilité

- Visuels en `.webp` redimensionnés, images de fond en plusieurs tailles selon le point de rupture.
- Animations désactivées si l'utilisateur a activé « réduire les animations ».
- Navigation clavier, focus visibles, alternatives textuelles sur les images.
- Métadonnées de partage (Open Graph), `robots.txt`, page 404 dédiée.
- Cache et en-têtes de sécurité gérés par l'hébergement.

---

## Auteur

**Omar El Bakkali** — Développeur web & logiciel, étudiant en cycle ingénieur à l'ISGI Tétouan.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com

---

## Licence

Projet de démonstration réalisé pour un établissement hôtelier. Les textes et les visuels de marque restent la
propriété de leur titulaire ; le code peut être consulté et réutilisé à titre d'exemple.
