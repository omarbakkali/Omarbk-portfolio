# TECHSOL — Portail de réservation de services

**Plateforme web de réservation (salles de réunion, bureaux privés, studio photo…) avec espace client, calendrier de
disponibilités, reçus imprimables et tableau de bord administrateur.**

[![PHP](https://img.shields.io/badge/PHP-5.2%20%E2%86%92%208.x-777BB4?style=flat-square&logo=php&logoColor=white)](https://www.php.net)
[![MySQL](https://img.shields.io/badge/MySQL-mysqli-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com)
[![Frontend](https://img.shields.io/badge/HTML5%20%C2%B7%20CSS3%20%C2%B7%20JS-E34F26?style=flat-square&logo=html5&logoColor=white)](#)
[![Sécurité](https://img.shields.io/badge/s%C3%A9curit%C3%A9-bcrypt%20%C2%B7%20CSRF%20%C2%B7%20anti--brute--force-2ea44f?style=flat-square)](#sécurité)
[![Licence](https://img.shields.io/badge/licence-MIT-green?style=flat-square)](techsol-reservation/LICENSE)

**[Démo en ligne](https://omar.gt.tc/techsol_portail_reservation_v3/)** · **[Notes d'installation](techsol-reservation/docs/INSTALLATION_V2.txt)**

> **English summary** — Service-booking portal in PHP / MySQL: service catalogue with live availability, monthly
> calendar, no double booking, request tracking with status filters, printable receipts, and an admin dashboard with
> KPIs, one-click confirmation and CSV / Excel export. bcrypt passwords, CSRF tokens, prepared statements,
> brute-force lockout and session hardening.

---

## Sommaire

- [Aperçu](#aperçu)
- [Le besoin](#le-besoin)
- [Fonctionnalités](#fonctionnalités)
- [Parcours d'une réservation](#parcours-dune-réservation)
- [Sécurité](#sécurité)
- [Stack technique](#stack-technique)
- [Architecture du dépôt](#architecture-du-dépôt)
- [Installation locale](#installation-locale)
- [Configuration](#configuration)
- [Base de données](#base-de-données)
- [Mise en production](#mise-en-production)
- [Feuille de route](#feuille-de-route)
- [Auteur](#auteur)
- [Licence](#licence)

---

## Aperçu

| Connexion | Accueil client |
|---|---|
| ![Connexion](techsol-reservation/docs/screenshots/01-connexion.jpg) | ![Accueil client](techsol-reservation/docs/screenshots/02-accueil-client.jpg) |

| Catalogue des services | Calendrier des disponibilités |
|---|---|
| ![Catalogue des services](techsol-reservation/docs/screenshots/03-catalogue-services.jpg) | ![Calendrier des disponibilités](techsol-reservation/docs/screenshots/04-calendrier-disponibilites.jpg) |

| Reçu de réservation imprimable | Tableau de bord administrateur |
|---|---|
| ![Reçu de réservation](techsol-reservation/docs/screenshots/05-recu-reservation.jpg) | ![Tableau de bord administrateur](techsol-reservation/docs/screenshots/06-tableau-de-bord-admin.jpg) |

<sub>Captures réelles prises sur l'application lancée en local, avec des données de démonstration.</sub>

---

## Le besoin

Réserver une salle ou un studio se fait souvent par téléphone, sans visibilité réelle sur ce qui est déjà pris :
double réservation, allers-retours, aucun suivi des demandes. TECHSOL répond à ce problème avec une réservation
**guidée par la disponibilité** : on choisit un service, on regarde le calendrier, on réserve une date libre, puis on
suit sa demande jusqu'à la confirmation et au reçu.

Côté gestion, l'administrateur dispose d'une vue d'ensemble : demandes à confirmer, répartition par statut, chiffre
d'affaires par service et exports.

---

## Fonctionnalités

### Espace client
- Inscription et connexion par e-mail / mot de passe.
- **Catalogue des services** avec durée, tarif et dates déjà réservées.
- **Calendrier mensuel de disponibilités** : les jours libres sont directement réservables, les jours complets sont
  bloqués — la vérification est faite côté serveur au moment de l'enregistrement, ce qui empêche toute double
  réservation.
- Suivi des demandes (en attente, confirmée, annulée) avec filtre par statut et pagination.
- Notifications de changement de statut dans le tableau de bord.
- **Reçu imprimable** (enregistrable en PDF via le navigateur) pour les réservations confirmées.
- Modification du profil et du mot de passe, statistiques personnelles.

### Espace administrateur
- Tableau de bord : chiffres clés, répartition par statut, demandes à confirmer, chiffre d'affaires par service.
- CRUD complet des services, gestion des utilisateurs.
- Confirmation / annulation d'une réservation en un clic.
- Calendrier mensuel global des réservations.
- Export **CSV / Excel** (réservations filtrées, utilisateurs, services) et impression avec total par période.
- Changement du mot de passe administrateur depuis l'application (hachage enregistré dans `app/admin_hash.php`).

---

## Parcours d'une réservation

```
1. Le client consulte le catalogue ──► 2. Il ouvre le calendrier du service
                                              │
3. Il choisit une date libre ◄────────────────┘
        │
4. Vérification serveur : la date est-elle toujours libre ?
        │            ├── oui ──► réservation enregistrée « en attente »
        │            └── non ──► message clair, retour au calendrier
        ▼
5. L'administrateur confirme la demande dans son tableau de bord
        ▼
6. Le client reçoit la notification et télécharge son reçu imprimable
```

---

## Sécurité

- Requêtes préparées (`mysqli`) pour toutes les requêtes avec paramètres.
- Mots de passe hachés en **bcrypt**, avec migration automatique des anciens hachages à la connexion.
- **Jetons CSRF** sur les formulaires sensibles, suppressions exclusivement en `POST`.
- Verrou anti force brute : 60 secondes de blocage après 5 échecs.
- Session régénérée à la connexion, déconnexion automatique après 30 minutes d'inactivité.
- Aucun détail technique affiché si la base de données est indisponible ; erreur journalisée côté serveur.
- Accès au calendrier et aux reçus réservé aux utilisateurs connectés ; un reçu ne peut être consulté que par le
  propriétaire de la réservation, et seulement si elle est confirmée.

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Backend** | PHP 5.2 → 8.x, architecture par pages et `partials/`, logique dans `app/` |
| **Base de données** | MySQL / MariaDB, base `bddreserv` (`utilisateurs`, `services`, `reservations`) |
| **Frontend** | HTML5, CSS3 (`assets/main.css`), JavaScript, Bootstrap Icons, SVG maison |
| **Sécurité** | bcrypt, CSRF, requêtes préparées, `error_log` |
| **Hébergement** | Apache / PHP mutualisé (testé sur InfinityFree), `.env` pour les identifiants |

---

## Architecture du dépôt

```
.
├── README.md                        ← ce fichier
└── techsol-reservation/             ← application
    ├── index.php                    accueil client (tableau de bord)
    ├── authentification.php         connexion
    ├── inscription.php              création de compte
    ├── services-client.php          catalogue des services
    ├── service.php                  fiche d'un service
    ├── disponibilites.php           calendrier de disponibilités
    ├── reservation.php              création / suivi d'une réservation
    ├── mesreservations.php          liste des demandes du client
    ├── recu.php  impression.php     reçu et vue imprimable
    ├── mon-profil.php               profil et mot de passe
    ├── admin.php  admin-menu.php    espace administrateur
    ├── export.php                   export CSV / Excel
    ├── user-menu.php  calendrier.php
    ├── app/                         config, session, fonctions, hash admin
    ├── partials/                    en-tête, menus, pied de page
    ├── assets/                      styles et icône
    └── docs/                        BDDRESERV.SQL · migration_v3.sql · screenshots
```

---

## Installation locale

**Prérequis** : PHP ≥ 5.2 avec `mysqli`, MySQL / MariaDB, Apache (WAMP, XAMPP, MAMP…).

1. Copier le dossier `techsol-reservation/` dans le répertoire web (`www/` ou `htdocs/`).
2. Créer la base `bddreserv` et importer `techsol-reservation/docs/BDDRESERV.SQL` dans phpMyAdmin.
   *(facultatif)* importer ensuite `techsol-reservation/docs/migration_v3.sql`.
3. Ouvrir `http://localhost/techsol-reservation/`.

**Comptes de démonstration :**

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| Administrateur | `admin` | `admin` *(mot de passe initial — à changer immédiatement)* |
| Client | `jean.dupont@example.com` | `111` |

> ⚠️ Ces identifiants servent uniquement à la démonstration. Sur un serveur réel, changez le mot de passe
> administrateur dès la première connexion depuis « Mon compte ».

---

## Configuration

Les identifiants de connexion se règlent dans `techsol-reservation/app/config.php` ou, de préférence, par variables
d'environnement :

| Variable | Valeur par défaut |
|---|---|
| `DB_HOST` | `localhost` |
| `DB_USER` | `root` |
| `DB_PASS` | *(vide)* |
| `DB_NAME` | `bddreserv` |

Le fichier `app/admin_hash.php` est créé automatiquement quand l'administrateur change son mot de passe : il ne doit
**pas** être versionné, afin que chaque déploiement conserve son propre hachage.

---

## Base de données

| Table | Contenu |
|---|---|
| `utilisateurs` | comptes clients et administrateur (nom, e-mail, mot de passe haché) |
| `services` | catalogue : intitulé, description, durée, tarif, capacité |
| `reservations` | date, créneau, service, client, statut (`en attente`, `confirmée`, `annulée`), notes |

`docs/migration_v3.sql` ajoute les colonnes nécessaires au calendrier et au suivi des statuts sur une installation
antérieure.

---

## Mise en production

1. Importer la base sur l'hébergement, renseigner les variables `DB_*`.
2. Se connecter en administrateur et **changer immédiatement le mot de passe** (`admin` / `admin` est public).
3. Supprimer les comptes de démonstration et les réservations d'essai.
4. Vérifier que `app/admin_hash.php` et les fichiers de configuration ne sont pas accessibles en direct.
5. Activer HTTPS sur le domaine.

---

## Feuille de route

- [ ] Paiement en ligne (le reçu actuel est un récapitulatif, pas une preuve de paiement).
- [ ] Notifications e-mail automatiques à la confirmation / annulation.
- [ ] Créneaux horaires en plus des journées complètes.
- [ ] Tableau de bord avec évolution mensuelle du chiffre d'affaires.

---

## Auteur

**Omar El Bakkali** — Développeur web & logiciel, étudiant en cycle ingénieur à l'ISGI Tétouan.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com

---

## Licence

Distribué sous licence **MIT** — voir [`LICENSE`](techsol-reservation/LICENSE).
