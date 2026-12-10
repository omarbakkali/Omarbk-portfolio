# NettoCar 1.0 — Gestion d'agences de lavage automobile

**Application desktop Windows (VB.NET / WinForms) pour piloter l'activité quotidienne d'un réseau d'agences de
lavage auto : agences, clients, employés, services, produits, fournisseurs, sorties de stock et statistiques.**

[![VB.NET](https://img.shields.io/badge/VB.NET-WinForms-512BD4?style=flat-square&logo=dotnet&logoColor=white)](https://learn.microsoft.com/dotnet/visual-basic/)
[![.NET Framework](https://img.shields.io/badge/.NET%20Framework-4.0-5C2D91?style=flat-square&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com)
[![Access](https://img.shields.io/badge/base-Microsoft%20Access%20%C2%B7%20OleDb-A4373A?style=flat-square&logo=microsoft&logoColor=white)](#)
[![Plateforme](https://img.shields.io/badge/plateforme-Windows-0078D6?style=flat-square&logo=windows&logoColor=white)](#)
[![Licence](https://img.shields.io/badge/licence-MIT-green?style=flat-square)](nettocar/LICENSE)

> **English summary** — Windows desktop application (VB.NET / WinForms, .NET Framework 4.0) backed by a Microsoft
> Access database, used to run a car-wash business: agencies, customers, employees, services, products, suppliers,
> stock movements and a statistics dashboard with low-stock alerts. French UI, modular forms, OleDb data access.

---

## Sommaire

- [Aperçu](#aperçu)
- [Le besoin](#le-besoin)
- [Modules](#modules)
- [Stack technique](#stack-technique)
- [Architecture du dépôt](#architecture-du-dépôt)
- [Lancer le projet](#lancer-le-projet)
- [Base de données](#base-de-données)
- [Choix techniques](#choix-techniques)
- [Pistes d'amélioration](#pistes-damélioration)
- [Auteur](#auteur)
- [Licence](#licence)

---

## Aperçu

| Vue d'ensemble | Gestion des agences |
|---|---|
| ![Vue d'ensemble](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/project-previews/nettocar/1.jpg) | ![Gestion des agences](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/project-previews/nettocar/2.jpg) |

| Stock & statistiques |
|---|
| ![Stock et statistiques](https://raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/portfolio_omar_pro_v22/assets/project-previews/nettocar/5.jpg) |

> ℹ️ **Aperçus illustratifs** : ces visuels sont des maquettes construites à partir des modules réels de
> l'application, avec des données d'exemple — ce ne sont pas des captures de l'exécutable. Les captures réelles
> seront ajoutées prochainement (l'application nécessite Windows + Visual Studio).

---

## Le besoin

Un centre de lavage fonctionne avec peu d'outils : un cahier pour les clients, un tableur pour le stock, un autre
pour les salaires. Résultat : les produits d'entretien tombent en rupture sans que personne ne s'en aperçoive, et
personne ne sait quelle agence tourne réellement.

NettoCar rassemble les données d'exploitation dans **une seule application de bureau** : le responsable saisit,
consulte et imprime, et le tableau de bord signale immédiatement les produits sous le seuil d'alerte.

---

## Modules

| Module | Ce que l'application permet |
|---|---|
| **Menu principal** | Accès direct à chaque module, interface homogène en français |
| **Agences** | Liste des agences et fiche détaillée (adresse, téléphone, responsable) |
| **Clients** | Ajout, modification, suppression et recherche |
| **Employés** | Gestion du personnel : poste, date d'embauche, photo |
| **Services** | Catalogue des prestations avec durée estimée et prix |
| **Produits** | Stock des produits d'entretien avec seuil d'alerte |
| **Fournisseurs** | Coordonnées et interlocuteurs |
| **Sorties de stock** | Enregistrement, modification, recherche et impression des sorties |
| **Statistiques** | Compteurs par entité et liste des produits en alerte (quantité < 5) |

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Langage** | VB.NET, programmation orientée objet, modules partagés |
| **Interface** | Windows Forms (.NET Framework 4.0), thème commun via `modUI.vb` |
| **Accès aux données** | OleDb, chaîne de connexion `Microsoft.ACE.OLEDB.12.0` |
| **Base de données** | Microsoft Access (`nettocar.mdb`), 9 tables, données de démonstration |
| **IDE** | Visual Studio (solution `NETTOCAR10.sln`) |
| **Plateforme** | Windows (x86 recommandé, pilote Access correspondant) |

---

## Architecture du dépôt

```
.
├── README.md                       ← ce fichier
└── nettocar/                       ← solution Visual Studio
    ├── NETTOCAR10.sln              solution
    ├── NETTOCAR10.vbproj           projet
    ├── frmMenu.vb                  menu principal
    ├── frmAgences.vb               liste des agences
    ├── frmAgenceDetail.vb          fiche d'une agence
    ├── frmClients.vb               clients (CRUD + recherche)
    ├── frmEmployes.vb              employés
    ├── frmServices.vb              catalogue des services
    ├── frmProduits.vb              produits et stock
    ├── frmFournisseurs.vb          fournisseurs
    ├── frmSorties.vb               sorties de stock
    ├── frmStatistiques.vb          tableau de bord et alertes
    ├── modDatabase.vb              accès aux données (OleDb)
    ├── modUI.vb                    style et composants communs
    ├── nettocar.mdb                base Access (données de démonstration)
    └── database/schema_reference.sql   schéma des tables (référence)
```

---

## Lancer le projet

**Prérequis**

- Windows 10 / 11
- Visual Studio 2010 ou plus récent (avec la charge de travail « .NET desktop development »)
- **Microsoft Access Database Engine** (ACE.OLEDB.12.0) — installer la version 32 bits ou 64 bits **correspondant à
  la plateforme cible du projet**, faute de quoi l'application lèvera une erreur de fournisseur OleDb.

**Étapes**

```bash
git clone https://github.com/omarbakkali/NETTOCAR.git
cd NETTOCAR/nettocar
# ouvrir NETTOCAR10.sln dans Visual Studio, puis F5
```

1. Ouvrir la solution `NETTOCAR10.sln`.
2. Compiler puis lancer (`F5`) : `nettocar.mdb` est copié automatiquement dans le dossier de sortie, à côté de
   l'exécutable.
3. L'application démarre sur le menu principal (`frmMenu`).

> La base fournie contient uniquement des **données de démonstration** ; elle peut être remplacée par une base
> Access réelle de même structure.

---

## Base de données

| Table | Rôle |
|---|---|
| `agence` | agences du réseau (adresse, téléphone, responsable) |
| `client` | clients du centre de lavage |
| `employe` | personnel (poste, date d'embauche) |
| `service` | prestations proposées (durée, prix) |
| `produit` | produits d'entretien et quantités en stock |
| `entreestock` / `sortiestock` | mouvements de stock |
| `fournisseur` | fournisseurs et contacts |
| `Voiture` | véhicules traités |

Le fichier `database/schema_reference.sql` documente la structure (types, clés, relations) pour faciliter une
migration future vers SQL Server.

---

## Choix techniques

- **Séparation interface / données** : les formulaires ne construisent pas leurs requêtes, tout passe par
  `modDatabase.vb`, ce qui centralise la chaîne de connexion et les écritures.
- **Style homogène** : `modUI.vb` applique la même charte (couleurs, boutons, grilles) à tous les formulaires.
- **Modules courts et spécialisés** : un formulaire par entité, plus les deux écrans transversaux (sorties, statistiques).
- **Base fichier assumée** : Access permet un déploiement mono-poste immédiat, sans serveur à administrer.

---

## Pistes d'amélioration

- [ ] Généraliser les **requêtes paramétrées** (déjà en place sur une partie des écritures) pour supprimer toute
      concaténation SQL.
- [ ] Ajouter une **authentification** et une gestion des droits par profil.
- [ ] Migrer vers **SQL Server** pour un usage multi-postes et un vrai contrôle d'accès concurrent.
- [ ] Ajouter la saisie des entrées de stock et l'historique des lavages par véhicule.
- [ ] Exporter les statistiques en PDF / Excel.

---

## Auteur

**Omar El Bakkali** — Développeur web & logiciel, étudiant en cycle ingénieur à l'ISGI Tétouan.

[GitHub](https://github.com/omarbakkali) · [LinkedIn](https://www.linkedin.com/in/omar-bakkali/) · [Portfolio](https://omarbk-portfolio.vercel.app) · bakkaliomar26@gmail.com

---

## Licence

Distribué sous licence **MIT** — voir [`LICENSE`](nettocar/LICENSE).
