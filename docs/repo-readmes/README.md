# README professionnels — dépôts projets

Ce dossier contient un **README prêt à publier** pour chaque dépôt, avec ses captures d'écran, plus un script qui
publie tout d'un coup. Chaque fichier suit la même trame : en-tête et badges, résumé en anglais, sommaire, galerie de
captures, contexte et besoin, fonctionnalités, pile technique, arborescence, installation pas à pas, configuration,
sécurité, déploiement, feuille de route, auteur et licence.

## Contenu

| Fichier | Dépôt cible | Captures | État |
|---|---|---|---|
| [`MOREA-Concierge.md`](MOREA-Concierge.md) | [MOREA-Concierge](https://github.com/omarbakkali/MOREA-Concierge) | distantes (portfolio) | à publier à la main — dépôt non accessible depuis l'agent |
| [`SyndicPro.md`](SyndicPro.md) | [SyndicPro](https://github.com/omarbakkali/SyndicPro) | `syndicpro/docs/screenshots/` (déjà dans le dépôt) | prêt |
| [`TECHSOL.md`](TECHSOL.md) | [TECHSOL](https://github.com/omarbakkali/TECHSOL) | `techsol-reservation/docs/screenshots/` (déjà dans le dépôt) | prêt |
| [`Dar-Anfa-Palace.md`](Dar-Anfa-Palace.md) | [Dar-Anfa-Palace](https://github.com/omarbakkali/Dar-Anfa-Palace) | `docs/screenshots/` (8 captures) | prêt |
| [`zone-des-jeux.md`](zone-des-jeux.md) | [zone-des-jeux](https://github.com/omarbakkali/zone-des-jeux) | `docs/screenshots/` (8 captures) | prêt |
| [`NETTOCAR.md`](NETTOCAR.md) | [NETTOCAR](https://github.com/omarbakkali/NETTOCAR) | `docs/previews/` (3 maquettes) | prêt |
| [`daruma-construction.md`](daruma-construction.md) | [daruma-construction](https://github.com/omarbakkali/daruma-construction) | aucune | prêt |
| [`jeux-catalogue.md`](jeux-catalogue.md) | [jeux-catalogue](https://github.com/omarbakkali/jeux-catalogue) | aucune | prêt |
| [`github-profile.md`](github-profile.md) | [omarbakkali.](https://github.com/omarbakkali/omarbakkali.) | badges uniquement | prêt (voir note) |

> **README de profil** : pour que `github-profile.md` s'affiche en haut de votre profil GitHub, le dépôt doit
> s'appeler **exactement** `omarbakkali` (public) et contenir un `README.md` à la racine. Renommez le dépôt dans
> *Settings → Repository name* avant de publier (le script gère les deux noms).

---

## Publier en une commande

```bash
# 1) simulation : montre les fichiers qui seraient envoyés, sans rien pousser
bash docs/repo-readmes/publish.sh --dry-run

# 2) publication réelle
bash docs/repo-readmes/publish.sh
```

Ce que fait le script, pour chaque dépôt : clone superficiel dans un dossier temporaire, remplacement du
`README.md`, copie des captures aux bons endroits (`docs/screenshots/`, `docs/previews/`), puis **un seul commit**
`docs: README professionnel…` et un push. Rien n'est stocké : il utilise vos identifiants git habituels.

Le script affiche pour chaque dépôt ce qu'il a modifié ; il continue si un dépôt échoue et renvoie un code de sortie
non nul à la fin.

> ⚠️ **Droits d'écriture requis.** L'environnement de l'agent n'a accès en écriture qu'à ce dépôt de portfolio ; les
> autres dépôts sont lus en lecture seule (`403 Permission denied`). Deux solutions : lancer `publish.sh` depuis
> votre machine, ou reconnecter GitHub dans Arena en autorisant **tous les dépôts** — la publication peut alors être
> faite directement depuis la session.

---

## Publier à la main

### GitHub web (le plus simple)

1. Ouvrir le dépôt, cliquer sur `README.md`, puis sur l'icône crayon (**Edit**).
2. Coller le contenu du fichier correspondant de ce dossier.
3. **Commit changes** avec un message du type `docs: README professionnel (aperçu, fonctionnalités, installation)`.

### Ligne de commande

```bash
git clone https://github.com/omarbakkali/SyndicPro.git
cp docs/repo-readmes/SyndicPro.md SyndicPro/README.md
cd SyndicPro && git add README.md && git commit -m "docs: README professionnel" && git push
```

### `gh` (sans cloner)

```bash
REPO=SyndicPro
gh api --method PUT "repos/omarbakkali/$REPO/contents/README.md" \
  -f message="docs: README professionnel" \
  -f content="$(base64 -w0 docs/repo-readmes/SyndicPro.md)" \
  -f sha="$(gh api "repos/omarbakkali/$REPO/contents/README.md" --jq .sha)"
```

---

## Les images

- **Dépôts qui possèdent déjà leurs captures** (SyndicPro, TECHSOL) : chemins relatifs vers `docs/screenshots/`, rien
  à faire.
- **Dépôts enrichis par le script** (Dar-Anfa-Palace, zone-des-jeux, NETTOCAR) : les images sont copiées dans le
  dépôt et référencées en relatif — chaque dépôt devient autonome.
- **MOREA** : les liens pointent encore vers les images hébergées dans ce portfolio
  (`raw.githubusercontent.com/omarbakkali/Omarbk-portfolio/main/...`). Une fois le README publié, copiez
  `portfolio_omar_pro_v22/assets/projects/morea/` dans `docs/screenshots/` du dépôt puis remplacez les URL par
  `docs/screenshots/01-accueil.jpg`, etc.

Toutes les captures proviennent des applications réelles, avec des données de démonstration. Seul NettoCar utilise des
**maquettes** (application desktop Windows non capturable dans cet environnement) : c'est indiqué explicitement dans
son README.

---

## Vérifications avant publication

- [ ] Le lien de démonstration répond (SyndicPro, TECHSOL, Dar Anfa Palace, Zone de Jeux, MOREA).
- [ ] Les identifiants de démonstration indiqués sont toujours valides (SyndicPro, TECHSOL).
- [ ] Les captures correspondent à la version actuelle du projet.
- [ ] Le lien de licence pointe vers un fichier `LICENSE` réel (SyndicPro, TECHSOL, NettoCar).
- [ ] Le dépôt MOREA est bien public, sinon remplacer l'URL.
- [ ] Les badges s'affichent (ils nécessitent un accès réseau à `img.shields.io`, normal sur GitHub).
