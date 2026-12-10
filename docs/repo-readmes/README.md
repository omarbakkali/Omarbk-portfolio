# README professionnels — dépôts projets

Ce dossier contient un **README prêt à publier** pour chacun des six dépôts projets. Chaque fichier suit la même
structure : en-tête et badges, résumé en anglais, sommaire, captures d'écran, contexte et besoin, fonctionnalités,
pile technique, arborescence, installation, configuration, sécurité, déploiement, feuille de route, auteur et licence.

| Fichier | Dépôt cible | Captures utilisées | Remarque |
|---|---|---|---|
| [`MOREA-Concierge.md`](MOREA-Concierge.md) | [MOREA-Concierge](https://github.com/omarbakkali/MOREA-Concierge) | hébergées dans ce portfolio | dépôt à vérifier : s'il est privé, remplacez le lien |
| [`SyndicPro.md`](SyndicPro.md) | [SyndicPro](https://github.com/omarbakkali/SyndicPro) | `syndicpro/docs/screenshots/` (déjà dans le dépôt) | — |
| [`TECHSOL.md`](TECHSOL.md) | [TECHSOL](https://github.com/omarbakkali/TECHSOL) | `techsol-reservation/docs/screenshots/` (déjà dans le dépôt) | — |
| [`NETTOCAR.md`](NETTOCAR.md) | [NETTOCAR](https://github.com/omarbakkali/NETTOCAR) | aperçus illustratifs | à remplacer par de vraies captures Windows |
| [`Dar-Anfa-Palace.md`](Dar-Anfa-Palace.md) | [Dar-Anfa-Palace](https://github.com/omarbakkali/Dar-Anfa-Palace) | hébergées dans ce portfolio | — |
| [`zone-des-jeux.md`](zone-des-jeux.md) | [zone-des-jeux](https://github.com/omarbakkali/zone-des-jeux) | hébergées dans ce portfolio | — |
| [`daruma-construction.md`](daruma-construction.md) | [daruma-construction](https://github.com/omarbakkali/daruma-construction) | aucune | pages `pages/*` encore à créer |

**Bonus — README de profil GitHub** : [`github-profile.md`](github-profile.md) est un README de profil complet
(présentation, compétences, projets à la une, statistiques, contact). Il est prévu pour le dépôt
[`omarbakkali.`](https://github.com/omarbakkali/omarbakkali.). Pour qu'il s'affiche en haut de votre profil GitHub, le
dépôt doit s'appeler **exactement** `omarbakkali` (public) et contenir un fichier `README.md` à sa racine : renommez
le dépôt dans *Settings → Repository name* avant d'y coller le contenu.

---

## Comment publier un README

### Option 1 — depuis GitHub (le plus simple)

1. Ouvrir le dépôt concerné, cliquer sur `README.md`, puis sur l'icône crayon (**Edit**).
2. Remplacer tout le contenu par celui du fichier correspondant de ce dossier.
3. **Commit changes** avec un message du type `docs: README professionnel (aperçu, fonctionnalités, installation)`.

### Option 2 — en local

```bash
git clone https://github.com/omarbakkali/SyndicPro.git
cp chemin/vers/docs/repo-readmes/SyndicPro.md SyndicPro/README.md
cd SyndicPro && git add README.md && git commit -m "docs: README professionnel" && git push
```

### Option 3 — avec `gh` (sans cloner)

```bash
REPO=SyndicPro
gh api --method PUT "repos/omarbakkali/$REPO/contents/README.md" \
  -f message="docs: README professionnel" \
  -f content="$(base64 -w0 docs/repo-readmes/SyndicPro.md)" \
  -f sha="$(gh api "repos/omarbakkali/$REPO/contents/README.md" --jq .sha)"
```

---

## À propos des images

Deux familles de liens cohabitent :

1. **Images déjà présentes dans le dépôt** (SyndicPro, TECHSOL) : chemins relatifs vers `docs/screenshots/`, rien à
   faire — les fichiers existent et s'affichent immédiatement sur GitHub.
2. **Images hébergées dans ce portfolio** (MOREA, Dar Anfa Palace, Zone de Jeux, NettoCar) : URL absolues vers
   `raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/...`. Elles s'affichent aussi immédiatement, sans
   dupliquer un octet.

Pour **rapatrier les images dans le dépôt concerné** (recommandé à terme, pour l'autonomie du dépôt) :

```bash
# dans le dépôt du projet
mkdir -p docs/screenshots
cp assets/projects/zonedejeux/1.jpg docs/screenshots/01-accueil.jpg
# puis, dans README.md, remplacer les URL raw.githubusercontent.com par docs/screenshots/01-accueil.jpg
```

> ⚠️ Les URL `raw.githubusercontent.com` pointent vers la branche `main` : elles fonctionnent dès que ces fichiers
> sont sur `main`. Si les captures sont déplacées ou renommées, pensez à mettre les liens à jour.

---

## Vérifications avant publication

- [ ] Le lien de démonstration répond (SyndicPro, TECHSOL, Dar Anfa Palace, Zone de Jeux, MOREA).
- [ ] Les identifiants de démonstration indiqués sont toujours valides (SyndicPro, TECHSOL).
- [ ] Les captures affichées correspondent bien à la version actuelle du projet.
- [ ] Le lien de licence pointe vers un fichier `LICENSE` réel (SyndicPro, TECHSOL et NettoCar en ont un).
- [ ] Le dépôt MOREA est public, sinon remplacer l'URL par la bonne adresse.
- [ ] Les badges s'affichent (ils nécessitent un accès réseau à `img.shields.io`, normal sur GitHub).
