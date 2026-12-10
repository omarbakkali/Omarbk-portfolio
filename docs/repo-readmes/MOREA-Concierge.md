# MOREA — Conciergerie & plateforme de réservation

**Site vitrine et plateforme de réservation pour une conciergerie premium de location courte durée au nord du Maroc,
adressée à deux publics : les voyageurs qui cherchent un séjour et les propriétaires qui veulent confier leur bien.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![i18n](https://img.shields.io/badge/i18n-FR%20%C2%B7%20EN%20%C2%B7%20ES%20%C2%B7%20AR%20(RTL)-4c9aff?style=flat-square)](#multilingue--rtl)
[![Responsive](https://img.shields.io/badge/responsive-mobile%20first-21b6a2?style=flat-square)](#)

**[Site en ligne](https://moreaconcierge.com/)**

> **English summary** — Showcase website and booking platform for a premium short-term rental concierge in northern
> Morocco. Two audiences: travellers (search with filters on dates, guests, rooms and price, then a booking request
> in one click via WhatsApp or Airbnb) and owners (an estimate form whose submission goes straight to WhatsApp).
> Fully multilingual — FR / EN / ES / AR with right-to-left support — and responsive.

---

## Sommaire

- [Aperçu](#aperçu)
- [Le projet](#le-projet)
- [Deux parcours, deux publics](#deux-parcours-deux-publics)
- [Fonctionnalités](#fonctionnalités)
- [Multilingue & RTL](#multilingue--rtl)
- [Stack technique](#stack-technique)
- [Organisation du site](#organisation-du-site)
- [Prévisualiser en local](#prévisualiser-en-local)
- [Points d'attention](#points-dattention)
- [Auteur](#auteur)

---

## Aperçu

| Accueil | Univers « Expérience » |
|---|---|
| ![Accueil](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/morea/1.jpg) | ![Expérience](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/morea/2.jpg) |

| Appartements & villas (filtres) | Fiche d'un logement |
|---|---|
| ![Appartements et villas](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/morea/3.jpg) | ![Fiche logement](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/morea/4.jpg) |

| Estimation pour propriétaires | Parcours expérience |
|---|---|
| ![Estimation propriétaires](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/morea/5.jpg) | ![Parcours expérience](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/projects/morea/6.jpg) |

<sub>Captures réelles du site déployé, avec des biens et des données de démonstration.</sub>

---

## Le projet

Une conciergerie de location courte durée ne vend pas seulement un logement : elle vend une **expérience** et une
**tranquillité** aux propriétaires. Le site devait donc parler aux deux publics sans les mélanger, et convertir
sans passer par un moteur de réservation lourd.

Le parti pris éditorial est assumé : une identité visuelle sobre et haut de gamme (grandes typographies, photos
plein cadre, palette naturelle) et un parcours de contact **sans formulaire à remplir en dix étapes** — la demande
part directement sur WhatsApp, là où la conversation commerciale se déroule réellement au Maroc.

---

## Deux parcours, deux publics

### Voyageur
```
Choix de la langue (FR / EN / ES / AR)
        │
        ▼
Découverte des quatre univers : réservation · expérience · gestion · valorisation
        │
        ▼
Recherche d'un logement : dates · nombre de voyageurs · chambres · prix
        │
        ▼
Fiche du bien ──► demande de réservation en un clic (WhatsApp ou Airbnb)
```

### Propriétaire
```
Univers « valorisation »
        │
        ▼
Formulaire d'estimation (bien, localisation, surface, type de gestion souhaité)
        │
        ▼
La demande part directement sur WhatsApp ──► prise de contact et visite
```

---

## Fonctionnalités

- **Multilingue complet** : FR, EN, ES et AR, avec bascule automatique en écriture de droite à gauche pour l'arabe.
- **Quatre univers de services** : réservation, expérience, gestion locative, valorisation du bien.
- **Recherche de logement avec filtres** : dates d'arrivée et de départ, nombre de voyageurs, nombre de chambres,
  fourchette de prix.
- **Fiches de biens** : galerie photo, équipements, capacité, tarif à la nuit et boutons de réservation.
- **Demande de réservation en un clic** via WhatsApp (message pré-rempli) ou Airbnb.
- **Formulaire d'estimation propriétaire** dont l'envoi arrive directement sur WhatsApp.
- **Responsive** du mobile au grand écran, navigation collante, transitions douces.
- **Référencement** : structure sémantique, métadonnées par page, images optimisées.

---

## Multilingue & RTL

| Langue | Interface | Direction |
|---|---|---|
| **Français** (défaut) | ✅ | `ltr` |
| **English** | ✅ | `ltr` |
| **Español** | ✅ | `ltr` |
| **العربية** | ✅ | **`rtl`** |

L'interface entière (navigation, formulaires, filtres, fiches) change de langue, et le passage en arabe inverse la
mise en page sans casser les grilles ni les galeries. Le choix du visiteur est conservé d'une visite à l'autre.

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Structure** | HTML5 sémantique, pages dédiées par univers |
| **Styles** | CSS3, mise en page responsive, animations légères au défilement |
| **Interactions** | JavaScript natif : filtres de recherche, formulaires, bascule de langue |
| **Internationalisation** | Jeu de traductions FR / EN / ES / AR et gestion du sens d'écriture (RTL) |
| **Intégrations** | Liens WhatsApp pré-remplis, Airbnb |
| **Hébergement** | Site statique servi en HTTPS sur domaine propre — [moreaconcierge.com](https://moreaconcierge.com/) |

---

## Organisation du site

```
Accueil
 ├── Réservation      recherche filtrée, liste des biens, fiche d'un bien
 ├── Expérience       séjours et services (préparation, accueil, conciergerie)
 ├── Gestion          gestion locative pour propriétaires
 └── Valorisation     formulaire d'estimation → WhatsApp

Pages transverses : contact, à propos, mentions légales, politique de confidentialité
Sélecteur de langue : FR · EN · ES · AR (RTL)
```

---

## Prévisualiser en local

Le site est statique : aucun build, aucune base de données.

```bash
git clone https://github.com/omarbakkali/MOREA-Concierge.git
cd MOREA-Concierge
python3 -m http.server 8000   # puis http://localhost:8000
```

Les numéros WhatsApp et les liens de réservation sont centralisés dans la configuration du site : pensez à les
adapter si vous réutilisez cette base pour un autre établissement.

---

## Points d'attention

- Le site **ne traite aucun paiement** : la demande de réservation ouvre une conversation WhatsApp ou renvoie vers
  Airbnb, et la confirmation se fait avec l'équipe.
- Les photos et les textes des biens doivent être remplacés avant toute réutilisation commerciale.
- Dans le formulaire d'estimation, ne collectez que les informations réellement nécessaires (nom, coordonnées,
  type de bien) et vérifiez la conformité avec la réglementation sur les données personnelles.

---

## Auteur

**Omar El Bakkali** — Développeur web & logiciel, étudiant en cycle ingénieur à l'ISGI Tétouan.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com
