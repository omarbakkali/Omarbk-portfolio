# Zone de Jeux — Boutique gaming en ligne

**Boutique de jeux vidéo complète : catalogue de 13 jeux avec recherche, filtres et tri, panier en tiroir, favoris,
code promo, commande enregistrée côté serveur et espace d'administration protégé — le tout en trois langues.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![GSAP](https://img.shields.io/badge/GSAP%20%C2%B7%20Lenis-animations-88CE02?style=flat-square)](https://gsap.com)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A518-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Redis](https://img.shields.io/badge/Upstash%20Redis-stockage-DC382D?style=flat-square&logo=redis&logoColor=white)](https://upstash.com)
[![Vercel](https://img.shields.io/badge/d%C3%A9ploiement-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://zone-de-jeux.vercel.app)

**[Site en ligne](https://zone-de-jeux.vercel.app/)** · **[Guide technique](zone-de-jeux/LISEZ-MOI.txt)**

> **English summary** — Online video-game store (demo project): 13-game catalogue with search, genre filters and
> sorting, side-drawer cart with quantities, platform choice and promo code, wishlist, and a checkout whose prices
> are **recalculated server-side** before the order is stored in Redis. Trilingual UI (FR / EN / AR, RTL),
> GSAP + Lenis motion, password-protected admin page. No online payment is processed.

---

## Sommaire

- [Aperçu](#aperçu)
- [Le projet](#le-projet)
- [Fonctionnalités](#fonctionnalités)
- [Comment fonctionne une commande](#comment-fonctionne-une-commande)
- [Stack technique](#stack-technique)
- [Architecture du dépôt](#architecture-du-dépôt)
- [Lancer le projet en local](#lancer-le-projet-en-local)
- [Variables d'environnement](#variables-denvironnement)
- [Déploiement sur Vercel](#déploiement-sur-vercel)
- [Sécurité](#sécurité)
- [Multilingue & RTL](#multilingue--rtl)
- [Avant une mise en ligne commerciale](#avant-une-mise-en-ligne-commerciale)
- [Auteur](#auteur)

---

## Aperçu

| Accueil | À la une cette saison |
|---|---|
| ![Accueil](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/1.jpg) | ![À la une](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/2.jpg) |

| Offres du moment | Catalogue & filtres |
|---|---|
| ![Offres](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/3.jpg) | ![Catalogue](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/4.jpg) |

| Fiche d'un jeu | Panier en tiroir |
|---|---|
| ![Fiche jeu](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/5.jpg) | ![Panier](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/6.jpg) |

| Finaliser la commande | Version arabe (RTL) |
|---|---|
| ![Commande](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/7.jpg) | ![Interface arabe](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/zonedejeux/8.jpg) |

<sub>Captures réelles du site déployé, avec des données de démonstration.</sub>

---

## Le projet

L'objectif était de dépasser le catalogue statique : construire un **vrai parcours d'achat**, avec un panier qui
survit au rechargement, des prix qui ne peuvent pas être falsifiés depuis le navigateur et un back-office permettant
de consulter les commandes reçues.

Trois principes ont guidé l'architecture :

1. **Le navigateur ne décide pas du prix.** Le panier affiche un total calculé côté client pour le confort, mais la
   commande est **recalculée côté serveur** à partir du catalogue de référence (`lib/shop.js`) avant d'être
   enregistrée.
2. **Le même code en local et en production.** `server.js` et les fonctions `api/*.js` s'appuient sur la même
   bibliothèque `lib/` ; seule la couche de stockage change (fichier JSON en local, Redis sur Vercel).
3. **Aucune dépendance de build.** Le site est statique, GSAP et Lenis sont vendorisés : pas de bundler, pas
   d'étape de compilation, déploiement immédiat.

---

## Fonctionnalités

### Catalogue & navigation
- **13 jeux** avec couverture et captures, quatre genres, plateformes et dates de sortie.
- Recherche par titre, filtre par genre et tri (prix, nom, promotion).
- Fiche jeu : visuel, description, plateformes, date de sortie, mode de jeu, ajout au panier ou aux favoris.
- Pages secondaires : accueil, à propos, contact, CGV, mentions légales, politique de confidentialité, 404.

### Panier & commande
- Panier en **tiroir latéral** : quantités, plateforme choisie, code promo (`ZONE10` → −10 %), total recalculé.
- Panier et favoris conservés dans le navigateur (`localStorage`).
- Tunnel de commande : coordonnées, mode de paiement souhaité, récapitulatif, validation.
- La commande est envoyée à l'API : **prix et promotions vérifiés côté serveur**, commande horodatée et stockée.
- Limitation de débit sur les endpoints pour éviter le spam.

### Administration
- Page `/admin` protégée par mot de passe (`ADMIN_PASSWORD`, utilisateur optionnel `ADMIN_USER`).
- Liste des commandes enregistrées, avec détail des lignes et des coordonnées client.
- Notification e-mail facultative des nouvelles commandes via Resend.

---

## Comment fonctionne une commande

```
Navigateur                                     Serveur (Vercel / Node.js local)
    │                                                       │
    │  panier (localStorage) ── POST /api/orders ──────────► │
    │                                                       │  1. valide le corps (taille, champs, e-mail)
    │                                                       │  2. recharge les prix depuis lib/shop.js
    │                                                       │  3. applique le code promo côté serveur
    │                                                       │  4. limite le débit par IP
    │                                                       │  5. enregistre : Redis (Vercel) ou fichier JSONL (local)
    │  ◄── numéro de commande + total définitif ──────────── │
    │                                                       │
    │  /admin ── mot de passe ─────────────────────────────► │  liste des commandes
```

Le catalogue `lib/shop.js` et le catalogue client `public/assets/js/data.js` doivent rester alignés :
`npm test` vérifie automatiquement que les prix et les identifiants correspondent.

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Frontend** | HTML5, CSS3, JavaScript natif (modules `home.js`, `game.js`, `checkout.js`, `about.js`, `contact.js`) |
| **Animations** | GSAP (`ScrollTrigger`, `Flip`) et Lenis, vendorisés dans `public/assets/vendor/` |
| **Typographie** | Unbounded (titres) et Manrope (texte), polices auto-hébergées en `.woff2` |
| **Backend** | Node.js ≥ 18 — `lib/shop.js` (métier), `lib/store.js` (stockage + débit), `api/*` (serverless Vercel) |
| **Stockage** | Upstash Redis via API REST en production, fichier `server-data/orders.jsonl` en local |
| **E-mail** | Resend (facultatif) pour notifier les commandes et les messages de contact |
| **Déploiement** | Vercel, `vercel.json` (en-têtes de sécurité, rewrite `/admin`) |

---

## Architecture du dépôt

```
.
├── README.md                ← ce fichier
└── zone-de-jeux/
    ├── public/              site servi tel quel
    │   ├── index.html  game.html  checkout.html  about.html  contact.html
    │   ├── cgv.html  mentions-legales.html  confidentialite.html
    │   ├── assets/css/style.css
    │   ├── assets/js/       app.js · home.js · game.js · checkout.js · data.js · locales.js
    │   ├── assets/img/      visuels et couvertures de jeux
    │   └── assets/vendor/   gsap · ScrollTrigger · Flip · lenis
    ├── api/                 fonctions serverless : orders.js · contact.js · admin.js
    ├── lib/                 shop.js (métier) · store.js (Redis / fichier)
    ├── scripts/             check-catalog.js (npm test)
    ├── server.js            serveur local uniquement
    ├── server-data/         commandes locales (exclu du dépôt)
    ├── package.json
    └── vercel.json
```

---

## Lancer le projet en local

**Prérequis** : Node.js ≥ 18 (aucune dépendance à installer).

```bash
git clone https://github.com/omarbakkali/zone-des-jeux.git
cd zone-des-jeux/zone-de-jeux

# 1) créer le fichier .env
printf 'ADMIN_PASSWORD=%s\n' "$(openssl rand -base64 18)" > .env

# 2) démarrer
npm start        # → http://127.0.0.1:3000
```

- Les commandes sont écrites dans `server-data/orders.jsonl` et consultables sur `/admin`.
- `npm test` vérifie la cohérence des prix entre le catalogue client et le catalogue serveur.

---

## Variables d'environnement

| Variable | Obligatoire | Rôle |
|---|---|---|
| `ADMIN_PASSWORD` | ✅ (pour `/admin`) | mot de passe de l'espace d'administration |
| `ADMIN_USER` | — | identifiant d'administration (si vous en voulez un) |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | ✅ sur Vercel | connexion Upstash Redis (ajoutée automatiquement par l'intégration Vercel) |
| `RESEND_API_KEY` | — | envoi des e-mails de notification |
| `ORDER_NOTIFICATION_EMAIL` | — | destinataire des notifications de commande |
| `RESEND_FROM_EMAIL` | — | expéditeur vérifié chez Resend |
| `PORT` / `HOST` | — | port du serveur local (3000 par défaut) |

Le fichier `.env` et le dossier `server-data/` ne doivent **jamais** être versionnés.

---

## Déploiement sur Vercel

1. Pousser le dépôt sur GitHub.
2. Vercel → **Add New → Project** → importer le dépôt. **Root Directory** : `zone-de-jeux`.
   Aucune commande de build : `public/` est servi statiquement, `api/` devient des fonctions serverless.
3. **Storage → Upstash Redis** : créer une base gratuite et la connecter au projet. Vercel injecte
   `KV_REST_API_URL` et `KV_REST_API_TOKEN`.
4. **Settings → Environment Variables** : ajouter `ADMIN_PASSWORD` (obligatoire), puis éventuellement
   `ADMIN_USER`, `RESEND_API_KEY`, `ORDER_NOTIFICATION_EMAIL`, `RESEND_FROM_EMAIL`.
5. **Redeploy** : les variables ne s'appliquent qu'aux nouveaux déploiements.
6. Tester une commande, puis ouvrir `https://votre-projet.vercel.app/admin`.

---

## Sécurité

- **Prix recalculés côté serveur** : un panier modifié dans le navigateur ne peut pas changer le montant enregistré.
- Catalogue serveur de référence + test de cohérence (`npm test`).
- Validation stricte des entrées (longueur du corps limitée à 16 Ko, contrôle des champs, e-mail, nettoyage des
  caractères de contrôle).
- Limitation de débit par IP sur les endpoints publics.
- Espace `/admin` protégé par mot de passe, comparaison à temps constant, cookie de session `HttpOnly`.
- Aucun secret dans le dépôt : `.env` ignoré, identifiants fournis par l'environnement.
- En-têtes de sécurité dans `vercel.json` : `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`.
- Aucune donnée de paiement manipulée : le site n'encaisse pas en ligne.

---

## Multilingue & RTL

- Trois langues : **FR**, **EN**, **AR** — traductions centralisées dans `public/assets/js/locales.js`.
- L'arabe bascule le document en `dir="rtl"` : navigation, grilles de jeux, tiroir de panier et récapitulatif
  s'inversent proprement.
- Le choix de langue est mémorisé ; les textes dynamiques (panier, totaux) suivent la langue active.

---

## Avant une mise en ligne commerciale

- [ ] Retirer `Disallow: /` de `public/robots.txt` pour être indexé.
- [ ] Remplacer l'image de partage par une URL absolue.
- [ ] Brancher un vrai moyen de paiement (Stripe, PayPal…) : aujourd'hui la commande est seulement enregistrée.
- [ ] Compléter les CGV et les mentions légales avec les informations de la société.
- [ ] Ajouter un envoi d'e-mail de confirmation automatique au client.

---

## Auteur

**Omar El Bakkali** — Développeur web & logiciel, étudiant en cycle ingénieur à l'ISGI Tétouan.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com
