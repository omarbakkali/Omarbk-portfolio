#!/usr/bin/env bash
#
# Publie les README professionnels (et les captures) dans les dépôts GitHub.
#
#   bash docs/repo-readmes/publish.sh --dry-run   # simulation : montre ce qui serait publié
#   bash docs/repo-readmes/publish.sh             # publication réelle
#
# Prérequis : git configuré avec un compte qui a le droit d'écrire sur les dépôts
# (sur votre machine, vos identifiants habituels ; rien n'est stocké par ce script).
#
set -uo pipefail

OWNER="${GITHUB_OWNER:-omarbakkali}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
ASSETS="$ROOT/portfolio_omar_pro_v22/assets"
WORK="${TMPDIR:-/tmp}/readme-publish"
MSG="docs: README professionnel avec captures d'écran, fonctionnalités et installation"
AUTHOR_NAME="${GIT_AUTHOR_NAME:-Omar El Bakkali}"
AUTHOR_EMAIL="${GIT_AUTHOR_EMAIL:-bakkaliomar26@gmail.com}"

DRY=0
[ "${1:-}" = "--dry-run" ] && DRY=1

ok=0
fail=0

shot() { # $1 = source, $2 = dossier de destination, $3 = nom du fichier
  mkdir -p "$2"
  cp "$1" "$2/$3"
}

publish() { # $1 = dépôt, $2 = fichier README source
  local repo="$1"
  local readme="$2"
  local dir
  local rc

  dir="$WORK/$repo"

  printf '\n\033[1m→ %s\033[0m\n' "$repo"

  if [ ! -f "$HERE/$readme" ]; then
    echo "   ❌ fichier source introuvable : $readme"
    fail=$((fail + 1))
    return
  fi

  rm -rf "$dir"
  if ! git clone --depth 1 -q "https://github.com/$OWNER/$repo.git" "$dir" 2>/dev/null; then
    if [ "$repo" = "omarbakkali." ] && git clone --depth 1 -q "https://github.com/$OWNER/omarbakkali.git" "$dir" 2>/dev/null; then
      :
    else
      echo "   ❌ clone impossible (dépôt absent, privé ou renommé)"
      fail=$((fail + 1))
      return
    fi
  fi

  cp "$HERE/$readme" "$dir/README.md"

  case "$repo" in
    Dar-Anfa-Palace)
      shot "$ASSETS/projects/daranfa/1.jpg" "$dir/docs/screenshots" 01-accueil.jpg
      shot "$ASSETS/projects/daranfa/2.jpg" "$dir/docs/screenshots" 02-chambres-et-suites.jpg
      shot "$ASSETS/projects/daranfa/3.jpg" "$dir/docs/screenshots" 03-suite-junior.jpg
      shot "$ASSETS/projects/daranfa/4.jpg" "$dir/docs/screenshots" 04-details-du-sejour.jpg
      shot "$ASSETS/projects/daranfa/5.jpg" "$dir/docs/screenshots" 05-restaurant.jpg
      shot "$ASSETS/projects/daranfa/6.jpg" "$dir/docs/screenshots" 06-spa-hammam.jpg
      shot "$ASSETS/projects/daranfa/7.jpg" "$dir/docs/screenshots" 07-galerie.jpg
      shot "$ASSETS/projects/daranfa/8.jpg" "$dir/docs/screenshots" 08-version-arabe.jpg
      ;;
    zone-des-jeux)
      shot "$ASSETS/projects/zonedejeux/1.jpg" "$dir/docs/screenshots" 01-accueil.jpg
      shot "$ASSETS/projects/zonedejeux/2.jpg" "$dir/docs/screenshots" 02-a-la-une.jpg
      shot "$ASSETS/projects/zonedejeux/3.jpg" "$dir/docs/screenshots" 03-offres.jpg
      shot "$ASSETS/projects/zonedejeux/4.jpg" "$dir/docs/screenshots" 04-catalogue.jpg
      shot "$ASSETS/projects/zonedejeux/5.jpg" "$dir/docs/screenshots" 05-fiche-jeu.jpg
      shot "$ASSETS/projects/zonedejeux/6.jpg" "$dir/docs/screenshots" 06-panier.jpg
      shot "$ASSETS/projects/zonedejeux/7.jpg" "$dir/docs/screenshots" 07-commande.jpg
      shot "$ASSETS/projects/zonedejeux/8.jpg" "$dir/docs/screenshots" 08-version-arabe.jpg
      ;;
    NETTOCAR)
      shot "$ASSETS/project-previews/nettocar/1.jpg" "$dir/docs/previews" maquette-tableau-de-bord.jpg
      shot "$ASSETS/project-previews/nettocar/2.jpg" "$dir/docs/previews" maquette-agences.jpg
      shot "$ASSETS/project-previews/nettocar/5.jpg" "$dir/docs/previews" maquette-stock-statistiques.jpg
      ;;
  esac

  (
    cd "$dir" || exit 1
    git add -A
    if git diff --cached --quiet; then
      echo "   = déjà à jour"
      exit 0
    fi
    git status --short | sed 's/^/     /'
    if [ "$DRY" = "1" ]; then
      echo "   (dry-run) commit + push simulés"
      exit 0
    fi
    git -c user.name="$AUTHOR_NAME" -c user.email="$AUTHOR_EMAIL" commit -qm "$MSG" || exit 1
    if git push -q origin HEAD 2>/dev/null; then
      echo "   ✅ publié"
      exit 0
    fi
    echo "   ❌ push refusé — vérifiez vos droits sur $OWNER/$repo"
    exit 2
  )
  rc=$?

  if [ "$rc" = "0" ]; then ok=$((ok + 1)); else fail=$((fail + 1)); fi
}

echo "Publication des README — propriétaire : $OWNER"
[ "$DRY" = "1" ] && echo "MODE SIMULATION (--dry-run) : aucun envoi vers GitHub"

publish SyndicPro            SyndicPro.md
publish TECHSOL              TECHSOL.md
publish Dar-Anfa-Palace      Dar-Anfa-Palace.md
publish zone-des-jeux        zone-des-jeux.md
publish NETTOCAR             NETTOCAR.md
publish daruma-construction  daruma-construction.md
publish jeux-catalogue       jeux-catalogue.md
publish "omarbakkali."       github-profile.md

printf '\n──────────────────────────────\n'
echo "Terminé : $ok dépôt(s) à jour, $fail en échec."
echo "MOREA-Concierge : dépôt non accessible depuis l'environnement de l'agent."
echo "Publiez-le manuellement (copier/coller de MOREA-Concierge.md dans README.md)."

if [ "$fail" -gt 0 ]; then
  exit 1
fi
