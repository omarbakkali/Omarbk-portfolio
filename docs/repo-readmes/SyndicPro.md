# SyndicPro V5 — Gestion de copropriété

**Portail web complet pour la gestion d'une copropriété : trois espaces (administrateur, syndic, copropriétaire),
cotisations, impayés et relances, dépenses, bilan financier, assemblées générales, annonces et réclamations.**

[![PHP](https://img.shields.io/badge/PHP-5.2%20%E2%86%92%208.x-777BB4?style=flat-square&logo=php&logoColor=white)](https://www.php.net)
[![MySQL](https://img.shields.io/badge/MySQL-MariaDB-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com)
[![Frontend](https://img.shields.io/badge/HTML5%20%C2%B7%20CSS3%20%C2%B7%20JS-E34F26?style=flat-square&logo=html5&logoColor=white)](#)
[![Sécurité](https://img.shields.io/badge/s%C3%A9curit%C3%A9-CSRF%20%C2%B7%20requ%C3%AAtes%20pr%C3%A9par%C3%A9es%20%C2%B7%20r%C3%B4les-2ea44f?style=flat-square)](#sécurité)
[![Licence](https://img.shields.io/badge/licence-MIT-green?style=flat-square)](syndicpro/LICENSE)

**[Démo en ligne](https://omar.gt.tc/SyndicPro/syndic-app-php5/login.php)** · **[Guide d'hébergement](syndicpro/GUIDE_HEBERGEMENT.md)**

> **English summary** — Property-management web app (PHP / MySQL) with three role-based spaces: administrator,
> managing agent (*syndic*) and co-owner. Monthly dues calls, payments and receipts, unpaid tracking with reminder
> letters, expenses and annual balance sheet, general meetings, announcements and complaints. Passwords hashed,
> CSRF protection, prepared statements, brute-force lockout and strict data isolation between managers.

---

## Sommaire

- [Aperçu](#aperçu)
- [Le besoin](#le-besoin)
- [Les trois espaces](#les-trois-espaces)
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

| Connexion | Tableau de bord du syndic |
|---|---|
| ![Connexion](syndicpro/docs/screenshots/01-connexion.jpg) | ![Tableau de bord du syndic](syndicpro/docs/screenshots/02-tableau-de-bord-syndic.jpg) |

| Cotisations & paiements | Bilan financier |
|---|---|
| ![Cotisations & paiements](syndicpro/docs/screenshots/03-cotisations.jpg) | ![Bilan financier](syndicpro/docs/screenshots/04-bilan-financier.jpg) |

| Réclamations & maintenance | Espace copropriétaire |
|---|---|
| ![Réclamations & maintenance](syndicpro/docs/screenshots/05-reclamations.jpg) | ![Espace copropriétaire](syndicpro/docs/screenshots/06-espace-coproprietaire.jpg) |

<sub>Captures réelles prises sur l'application lancée en local, avec des données de démonstration.</sub>

---

## Le besoin

Un syndic de copropriété jongle en permanence entre plusieurs registres : qui doit quoi, quels appartements sont à
jour, quelles dépenses ont été engagées, quelles décisions ont été votées en assemblée. La plupart du temps, ces
informations vivent dans des tableurs et des conversations WhatsApp.

SyndicPro centralise tout cela dans un seul portail, avec **un espace par rôle** : le syndic gère, le copropriétaire
consulte et déclare ses paiements, l'administrateur supervise les comptes et la base. Chaque acteur ne voit que ce
qui le concerne.

---

## Les trois espaces

### Espace syndic
- Résidences, appartements et fiches copropriétaires (tantièmes, cotisation mensuelle).
- **Appels de cotisation** mensuels générés en série, avec suivi des montants dus et encaissés.
- Encaissements et **reçus** téléchargeables, validation des paiements déclarés en ligne par les copropriétaires.
- Suivi des **impayés** et génération de la lettre de relance.
- **Dépenses et factures** par catégorie, avec justificatifs.
- **Bilan financier** annuel : recettes, dépenses, taux de recouvrement, graphiques, export CSV et impression.
- **Assemblées générales** et procès-verbaux, annonces, réclamations et demandes de paiement.

### Espace copropriétaire
- Situation financière personnelle : total dû, total payé, solde, historique des cotisations.
- Déclaration d'un paiement avec justificatif, téléchargement des reçus.
- Suivi des annonces, des assemblées générales et des réclamations, modification du profil.

### Espace administrateur
- Comptes utilisateurs, résidences et affectation des syndics.
- Journal d'activité, sauvegarde de la base, diagnostic de sécurité.

---

## Sécurité

Le projet a été conçu avec les réflexes de sécurité d'une application métier réelle :

| Risque | Mesure en place |
|---|---|
| Mots de passe | Hachage, politique de robustesse, mot de passe actuel exigé pour toute modification sensible |
| Injection SQL | Requêtes préparées partout, couche d'accès aux données compatible PDO / mysqli / `mysql_*` |
| XSS | Échappement systématique des sorties |
| CSRF | Jeton par formulaire, vérifié côté serveur |
| Force brute | Blocage temporaire après 5 échecs (table `tentatives_connexion`) |
| Session | Expiration après inactivité, régénération, compte revalidé à chaque requête |
| Fuite entre syndics | Cloisonnement strict ; pièces jointes servies uniquement après contrôle des droits |
| Fuite d'informations | Erreurs techniques jamais affichées en production, journalisation dans `logs/erreurs.log` |
| Transport | HTTPS forçable (`FORCER_HTTPS`), en-têtes de sécurité HTTP |

Le mot de passe oublié passe par un **jeton à usage unique d'une heure** envoyé par e-mail.

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Backend** | PHP 5.2 → 8.x (compatible hébergements mutualisés), architecture par inclusion |
| **Base de données** | MySQL / MariaDB, `utf8mb4`, 13 tables, clés étrangères, jeu de données de démonstration |
| **Frontend** | HTML5, CSS3 (`assets/css/style.css`), JavaScript (`assets/js/app.js`) — sans framework |
| **Serveur** | Apache (`.htaccess`), `robots.txt`, dossier `logs/` non exposé |
| **Outils** | Assistant d'installation `install.php`, migrations automatiques, sauvegarde depuis l'interface admin |

---

## Architecture du dépôt

```
.
├── README.md                    ← ce fichier
└── syndicpro/                   ← application
    ├── index.php                redirection selon le rôle
    ├── login.php  logout.php    authentification
    ├── mot_de_passe_oublie.php  réinitialisation par e-mail
    ├── install.php              assistant d'installation (à supprimer après usage)
    ├── admin/                   espace administrateur
    ├── syndic/                  espace syndic
    ├── proprietaire/            espace copropriétaire
    ├── includes/                auth, fonctions, migrations, gabarits, sidebar
    ├── config/                  configuration (config.local.php non versionné)
    ├── assets/                  css, js, images
    ├── sql/                     schema.sql · structure.sql · demo_data.sql
    ├── docs/screenshots/        captures utilisées dans ce README
    ├── logs/  uploads/          journalisation et justificatifs (accès direct interdit)
    └── GUIDE_HEBERGEMENT.md     mise en ligne pas à pas
```

---

## Installation locale

**Prérequis** : PHP ≥ 5.2 avec l'extension MySQL, MySQL ou MariaDB, Apache (XAMPP, WAMP, MAMP…).

1. Copier le dossier `syndicpro/` dans le répertoire web (`htdocs/`, `www/`), par exemple sous le nom
   `syndic-app-php5`.
2. Créer la base et importer le jeu complet (structure + démonstration) dans phpMyAdmin :

   ```sql
   -- importer syndicpro/sql/schema.sql
   -- crée la base gestion_syndic, ses 13 tables et les données de démonstration
   ```

3. Ouvrir `http://localhost/syndic-app-php5/` — la page de connexion s'affiche.

**Comptes de démonstration** — mot de passe `password123` :

| Rôle | Identifiant |
|---|---|
| Administrateur | `admin@syndic.ma` |
| Syndic | `ahmed.syndic@syndic.ma` |
| Copropriétaire | `karim.b@mail.com` |

> ⚠️ Ces comptes et ces données servent uniquement à la démonstration locale. Pour un serveur réel, utilisez
> `install.php` (il crée la base et le compte administrateur) puis **supprimez le fichier**.

---

## Configuration

Aucun identifiant n'est écrit en dur dans le code versionné :

```bash
cd syndicpro
cp config/config.local.php.example config/config.local.php   # réglages locaux
```

| Paramètre | Rôle | Valeur par défaut |
|---|---|---|
| `DB_HOST` / `DB_NAME` / `DB_USER` / `DB_PASS` | Connexion MySQL | `localhost` / `gestion_syndic` / `root` / vide |
| `APP_ENV` | `production` (aucun détail technique affiché) ou `dev` | `production` |
| `APP_URL` | URL publique sans slash final | détection automatique |
| `MAIL_FROM` | Expéditeur des e-mails (mot de passe oublié) | vide |
| `SESSION_DUREE_MIN` | Déconnexion après inactivité (minutes) | `120` |
| `FORCER_HTTPS` | Redirection HTTPS | `false` |

Les mêmes valeurs peuvent être fournies par variables d'environnement : `SYNDIC_DB_HOST`, `SYNDIC_DB_NAME`,
`SYNDIC_DB_USER`, `SYNDIC_DB_PASS`, `SYNDIC_ENV`.

---

## Base de données

13 tables :

`utilisateurs` · `residences` · `appartements` · `cotisations` · `paiements` · `demandes_paiement` · `depenses` ·
`assemblees` · `reclamations` · `annonces` · `journal_activite` · `tentatives_connexion` · `reinitialisations_mdp`

| Fichier | Usage |
|---|---|
| `sql/structure.sql` | Structure seule (utilisée par `install.php`) |
| `sql/demo_data.sql` | Données de démonstration |
| `sql/schema.sql` | Tout-en-un pour XAMPP (base + structure + démonstration) |

Les évolutions de schéma sont appliquées automatiquement via `includes/migrations.php`, ce qui permet de mettre à
jour une installation existante sans manipulation manuelle.

---

## Mise en production

1. Importer `sql/structure.sql` sur la base de l'hébergeur (ou laisser `install.php` le faire).
2. Renseigner `config/config.local.php` avec les identifiants de l'hébergeur.
3. Passer `APP_ENV` à `production` et `FORCER_HTTPS` à `true` dès que le certificat SSL est actif.
4. Renseigner `MAIL_FROM` pour que la réinitialisation de mot de passe fonctionne.
5. Lancer `install.php`, créer le compte administrateur, **puis supprimer `install.php`**.
6. Vérifier que `logs/` et `uploads/` ne sont pas accessibles depuis le navigateur.

Le détail pas à pas (droits, `.htaccess`, sauvegardes) se trouve dans
[`GUIDE_HEBERGEMENT.md`](syndicpro/GUIDE_HEBERGEMENT.md).

---

## Feuille de route

- [ ] Envoi automatique des relances d'impayés par e-mail (aujourd'hui générées puis envoyées manuellement).
- [ ] Tableau de bord propriétaire avec échéancier prévisionnel.
- [ ] Export PDF natif du bilan et des procès-verbaux.
- [ ] Notifications temps réel sur les nouvelles réclamations.

---

## Auteur

**Omar El Bakkali** — Développeur web & logiciel, étudiant en cycle ingénieur à l'ISGI Tétouan.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com

---

## Licence

Distribué sous licence **MIT** — voir [`LICENSE`](syndicpro/LICENSE).
