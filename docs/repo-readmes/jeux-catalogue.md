# Zone de Jeux — première version du catalogue (archive)

**Première version statique du catalogue de jeux vidéo : page d'accueil, page de contact et 9 fiches de jeux, en
HTML et CSS uniquement.** Ce dépôt conserve l'archive du projet sous forme d'un fichier `projet web.zip` ; la
version maintenue et évolutive se trouve dans le dépôt [zone-des-jeux](https://github.com/omarbakkali/zone-des-jeux).

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![Statut](https://img.shields.io/badge/statut-archive%20non%20maintenue-9e9e9e?style=flat-square)](#)

> **English summary** — Archived first version of the gaming catalogue: a static HTML/CSS site with a home page, a
> contact page and nine game detail pages. No JavaScript, no build step. Superseded by the maintained
> [zone-des-jeux](https://github.com/omarbakkali/zone-des-jeux) project (cart, orders, API, multilingual).

---

## Contexte

C'est le tout premier jet du projet « Zone de Jeux », réalisé en HTML et CSS : une grille de jeux, une fiche détaillée
par titre et une page de contact. Pas de panier, pas de JavaScript, pas de base de données — l'objectif était de
travailler la mise en page, la hiérarchie visuelle et un thème sombre cohérent.

Le projet a ensuite été repris et transformé en boutique complète (catalogue dynamique, panier, favoris, code promo,
commande enregistrée côté serveur, interface FR / EN / AR) : voir **[zone-des-jeux](https://github.com/omarbakkali/zone-des-jeux)**
et la démo **[zone-de-jeux.vercel.app](https://zone-de-jeux.vercel.app/)**.

## Contenu de l'archive

Le fichier `projet web.zip` contient le dossier `projet web/` :

| Élément | Détail |
|---|---|
| `index.html` | page d'accueil « Zone de Jeux – Catalogue » |
| `contact.html` | page de contact |
| `detail-*.html` | une fiche par jeu : Call of Duty, Course, FIFA 24, Fortnite, Forza, GTA 5, Hogwarts Legacy, PUBG, Zombie |
| `cssssss.css` | feuille de styles unique (thème sombre, variables CSS `:root`) |
| images | couvertures et captures des jeux (`.webp`, `.jpg`, `.jpeg`, `.png`) |

### Stack technique

| Couche | Technologies |
|---|---|
| **Structure** | HTML5, une page par jeu |
| **Styles** | CSS3 : variables `:root`, grille de cartes, thème sombre (`--clr-bg`, `--clr-primary`…) |
| **Interactions** | aucune — site 100 % statique |
| **Dépendances** | aucune |

## Voir le site

```bash
# télécharger le dépôt puis extraire l'archive
unzip "projet web.zip"
# ouvrir le dossier extrait et double-cliquer sur index.html
```

## Limites connues (et pourquoi la refonte)

- Navigation dupliquée entre les 13 fichiers HTML (aucun gabarit partagé).
- Aucun comportement dynamique : pas de recherche, pas de filtre, pas de panier.
- Noms de fichiers non normalisés (`cssssss.css`, `htmllllll.html`) et images mélangées avec le code.
- Contenus éditoriaux non structurés : tout est écrit en dur dans chaque page.

Ces limites sont exactement ce que la version actuelle corrige : un catalogue piloté par les données, un panier
persistant, une API de commande et une interface trilingue.

## Auteur

**Omar El Bakkali** — Développeur web & logiciel.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com
