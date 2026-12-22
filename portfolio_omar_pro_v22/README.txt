PORTFOLIO OMAR EL BAKKALI — V25

Nouveautés :
- Le bouton "Voir les détails" fonctionne maintenant : le script se chargeait avant la fenêtre dans la page, donc le clic ne faisait rien. Corrigé (script.js est chargé à la fin de index.html).
- Nouvelle fenêtre de détails pour chaque projet (MOREA, SyndicPro, TECHSOL, NETTOCAR) :
  galerie d'images (flèches, miniatures, clic pour agrandir), description, étapes "Comment ça fonctionne",
  fonctionnalités, technologies et lien du site. Contenu en FR / EN / AR (avec RTL).

AJOUTER VOS VRAIES CAPTURES D'ÉCRAN :
Déposez-les dans assets/projects/<projet>/ sous les noms 1.jpg, 2.jpg, 3.jpg ... (jusqu'à 10).
  assets/projects/morea/    assets/projects/syndicpro/
  assets/projects/techsol/  assets/projects/nettocar/
Elles s'affichent automatiquement, avant l'aperçu illustratif, avec l'étiquette "CAPTURE RÉELLE".
Sans captures, la galerie montre l'aperçu illustratif (étiqueté comme tel).

Le dossier Pictures/ n'est pas utilisé par le site et n'est pas inclus.
Déploiement : remplacer les fichiers du site par ce dossier en conservant assets/.

V11 : chaque projet a maintenant 5 écrans (6 pour MOREA) dans "Voir les détails" :
assets/project-previews/<projet>/1.jpg ... Ce sont des ÉCRANS ILLUSTRATIFS créés à partir des fonctionnalités décrites,
avec des données d'exemple, et ils sont étiquetés comme tels dans le site. Ce ne sont pas de vraies captures.
Dès que vous ajoutez de vraies captures dans assets/projects/<projet>/ (1.jpg, 2.jpg, ...), elles REMPLACENT automatiquement
les écrans illustratifs pour ce projet, avec l'étiquette "CAPTURE RÉELLE".

V12 : chaque projet a sa PAGE DÉDIÉE (project-morea.html, project-syndicpro.html, project-techsol.html, project-nettocar.html).
Un clic sur la carte du projet (ou sur "Voir les détails") ouvre la page : présentation, défilement par étapes avec images,
fonctionnalités, technologies, galerie plein écran, projet suivant. FR / EN / AR (la langue choisie est conservée).
Fichiers : projects-data.js (textes + images), project-page.js, project-page.css.
Vraies captures : déposez-les dans assets/projects/<projet>/ (1.jpg, 2.jpg, ...) : elles remplacent automatiquement
les écrans illustratifs sur la page du projet.

V13 :
- Page projet : la très grande image de couverture est remplacée par un aperçu compact à côté du titre (cliquable pour agrandir), sans zoom ni parallaxe ; titre plus raisonnable.
- Correction : sur la page projet, les étapes "Comment ça fonctionne" restaient toutes visibles ; seule l'étape active est maintenant mise en avant pendant le défilement.
- Accueil, section Projets : défilement professionnel par empilement (chaque projet se superpose au précédent). Image et texte côte à côte, alternés, sans zoom. Sur mobile / petits écrans : cartes simples sans empilement. Le filtre Tous / Web / Desktop fonctionne toujours.

V14 :
- Section Projets (accueil) : cartes plus petites, affichées UN SEUL projet à la fois dans un carrousel horizontal.
  Pour passer au projet suivant : flèches ← →, points, glissement (trackpad / téléphone) ou touches du clavier. Compteur "01 / 04".
  Les filtres Tous / Web / Desktop mettent à jour le carrousel. Tout le reste est identique à V13.

V15 :
- Section Projets : la molette (scroll vertical) fait maintenant défiler les projets latéralement. La section reste épinglée au centre de l'écran pendant que les projets 1 → 4 défilent, puis la page continue normalement. Flèches / points / clavier restent actifs. Sur téléphone et petits écrans : carrousel classique (glissement).
- Portrait (À propos) : photo agrandie (230 px) et agrandie en meilleure résolution, cadre élégant avec nom et titre en légende (traduit FR / EN / AR).
- Correction : les chiffres animés affichaient "007%" pendant l'animation ; corrigé.

V16 :
- Les projets MOREA, SyndicPro et TECHSOL utilisent maintenant de VRAIES captures d'écran des applications (prises sur les projets lancés en local, avec des données de démonstration) :
  assets/projects/morea/1-6.jpg, assets/projects/techsol/1-9.jpg, assets/projects/syndicpro/1-9.jpg. Elles remplacent automatiquement les écrans illustratifs sur les pages projets (étiquette "CAPTURE RÉELLE").
- Les images des cartes de l'accueil (assets/project-previews/<projet>-preview.jpg) sont aussi de vraies captures.
- NettoCar : projet non fourni, ses écrans restent illustratifs. Pour le remplacer, déposez 1.jpg, 2.jpg... dans assets/projects/nettocar/.

V17 — animations et défilement (fichiers fx.css + fx.js, chargés sur toutes les pages) :
- Titre du hero qui se dévoile à l'ouverture, puis apparition en fondu du texte, des boutons et du visuel.
- Apparition échelonnée des cartes / blocs d'une même section (un après l'autre).
- Transition douce entre les pages (accueil <-> pages projets) : fondu à la sortie et à l'arrivée.
- Bouton "retour en haut" avec anneau de progression du défilement (apparaît après le hero).
- Curseur suiveur (anneau vert qui grossit sur les liens, boutons et cartes) ; boutons légèrement "magnétiques" ; parallaxe discrète du visuel du hero.
- Ancres : les sections s'arrêtent sous l'en-tête fixe (scroll-margin).
- Tout est désactivé si l'utilisateur a "réduire les animations" ; curseur et effets souris uniquement sur ordinateur (pas sur téléphone).

V18 :
- Supprimés (effets liés à la souris) : curseur suiveur, boutons "magnétiques", parallaxe du hero.
- Ajoutés sur l'accueil : intro avec logo "O." + barre de chargement puis rideau qui se lève (1 seule fois par session, ~2,5 s) ;
  titre du hero révélé mot par mot (sans couper l'arabe) ; réseau de points animé derrière le hero (se met en pause hors écran).
- Conservés : transitions entre pages, apparition échelonnée, bouton retour en haut avec progression.
- Tout est désactivé si "réduire les animations" est actif.

V19 : NETTOCAR utilise une base Microsoft Access (.mdb) : stack corrigée (accueil + page projet) ; CV mis à jour.

V20 : liens GitHub ajoutés : bouton "GitHub" sur chaque carte projet de l'accueil et bouton "Code source" sur chaque page projet (MOREA-Concierge, SyndicPro, TECHSOL, NETTOCAR).

V21 : CV mis à jour (projet "Gestion des réservations" retiré).

V22 : ajout du projet DAR ANFA PALACE (site d'hôtel, Vercel + GitHub) : carte 05/05 sur l'accueil, page project-daranfa.html, 8 vraies captures dans assets/projects/daranfa/.

V23 :
- Nouvelle section "Parcours" (formation, expérience, langues) en FR / EN / AR ; numérotation des sections mise à jour (01 → 07).
- Pied de page complet (présentation, navigation, contact, CV).
- Image de partage assets/og-image.jpg + balises og:image / twitter:image. IMPORTANT : une fois le site hébergé, remplacer "assets/og-image.jpg" par l'URL complète (https://votre-domaine/assets/og-image.jpg) dans index.html pour que LinkedIn / WhatsApp affichent l'aperçu.
- Page 404.html (FR / EN / AR), robots.txt, vercel.json (en-têtes de sécurité et cache).
- Lien "Aller au contenu" (accessibilité clavier).
- CV en anglais (assets/CV_Omar_El_Bakkali_EN.pdf) : le bouton "Télécharger mon CV" choisit automatiquement le CV selon la langue du site (EN -> anglais, FR / AR -> français).
- CV français mis à jour avec DAR ANFA PALACE.

V24 : section "Parcours" supprimée (section, styles, traductions et lien du pied de page) ; numérotation des sections revenue à 01 → 06. Tout le reste de V23 est inchangé (pied de page complet, CV FR/EN, page 404, image de partage, etc.).


V25 : ajout du projet ZONE DE JEUX (boutique gaming, Vercel + GitHub) : carte 06/06 sur l'accueil, page project-zonedejeux.html,
8 vraies captures dans assets/projects/zonedejeux/ + aperçu assets/project-previews/zonedejeux-preview.jpg.
Compteurs 05 -> 06, textes FR / EN / AR mis à jour (intro, note des visuels, meta description).

V28 — REFONTE TOTALE DU DESIGN (fichiers theme.css + fx2.js, chargés sur toutes les pages) :
- Nouvelle identité : fond encre profonde, texte ivoire, accent corail (remplace le vert), titres en serif éditorial (Fraunces) avec mots clés en italique corail.
- En-tête flottant en pilule, qui se cache en descendant et revient en remontant ; boutons arrondis ; cartes plus aérées avec survol corail.
- Animations au défilement : texte qui s'allume mot par mot, lignes de section qui se tracent, portrait dévoilé, parallaxe douce, bandeau qui accélère avec le défilement, repère de sections à droite, grand nom en pied de page.
- Carrousel des projets (molette) conservé, relooké ; pages projet reliées au même thème.
- Image de partage regénérée aux nouvelles couleurs. Tout est désactivé si « réduire les animations ».

V29 :
- Couleurs d'origine rétablies (vert lime sur fond sombre) dans tout le site, image de partage comprise ; le nouveau design V28 (serif éditorial, en-tête flottant, animations) est conservé.
- Section Projets : défilement épinglé à la molette, un projet à la fois. Le projet 1 entre par la DROITE, le projet 2 par la GAUCHE, le projet 3 par la droite, etc. (le précédent repart du côté d'où il est arrivé). Image et texte alternent de côté, l'image glisse en parallaxe, le texte apparaît ligne par ligne. Flèches / points / clavier conservés ; petits écrans : liste de cartes simple.

V30 : section Projets sans épinglage, en défilement normal.
- Cartes compactes (≈ 320 px de haut au lieu d'un grand écran) : image + titre + courte description + boutons (Voir les détails, GitHub, Voir le site).
- Animation liée au défilement : la carte 1 glisse depuis la DROITE, la carte 2 depuis la GAUCHE, la 3 depuis la droite, etc., avec fondu et léger glissement de l'image. Fonctionne sur toutes les tailles d'écran (plus de dépendance à la hauteur de la fenêtre).
- Filtres Tous / Web / Desktop conservés. Les points détaillés restent sur la page de chaque projet.

V31 : nouveau design des cartes projet (étude de cas), même animation au défilement (droite / gauche) :
- Capture dans une fenêtre de navigateur, posée dans un panneau sombre à halo vert ; grand numéro 01, 02… en filigrane (numérotation automatique, aussi avec les filtres) ; technologies affichées en pastilles ; bouton principal « Voir les détails » en vert, boutons GitHub / site en contour.

V32 : menu déroulant « Projets » dans l'en-tête (sur toutes les pages).
- Au survol de « Projets » (ou au focus clavier), un panneau s'ouvre avec les 7 projets : miniature, nom, type, flèche ; un clic ouvre la page du projet ; « Voir tous les projets » mène à la section Projets. Se ferme en quittant la zone, avec Échap ou au défilement.
- Noms et types traduits automatiquement (FR / EN / AR) à partir de projects-data.js ; miniatures légères dans assets/thumbs/ (≈ 86 Ko au total).
- Fonctions : fx2.js (bloc « Menu Projets »), theme.css (bloc V32). Masqué sur téléphone / petits écrans (le menu mobile garde le lien normal vers Projets).

V33 : la section Projets (accueil) est revenue exactement à sa version d'origine (carrousel épinglé : un projet à la fois, la molette fait défiler latéralement, flèches / points / clavier, filtres Tous / Web / Desktop). Tout le reste de V32 est inchangé : thème, animations, en-tête flottant, menu déroulant « Projets », CV, pages projets, etc.
Seul changement de style sur les projets : le titre des cartes a retrouvé sa police d'origine (sans-serif).

V34 : contenu qui renforce le portfolio.
- Pages projets SyndicPro, TECHSOL, MOREA et Dar Anfa : section « Étude de cas » (chiffres clés + Le défi / Ma solution / Ce que j'ai appris), en FR / EN / AR. Les chiffres viennent du code des projets (rôles, tables, pages, langues). À RELIRE : les textes « défi / solution / appris » ont été rédigés à partir du code, adaptez-les avec vos mots.
- SyndicPro et TECHSOL : encadré « Tester en direct » avec comptes de démonstration (clic = copie). Comptes affichés : SyndicPro syndic (ahmed.syndic@syndic.ma) et copropriétaire (karim.b@mail.com) / password123 ; TECHSOL client (jean.dupont@example.com) / 111. Aucun compte administrateur affiché. VÉRIFIER que ces comptes fonctionnent sur les sites en ligne et les modifier dans projects-data.js (champ "demo") si besoin.
- Section Contact : bouton « Prendre rendez-vous » (WhatsApp, message prérempli dans la langue du site) et « Ajouter à mes contacts » (assets/Omar_El_Bakkali.vcf).

V35 : correction NETTOCAR — la page projet utilisait par erreur les images d'OptiCloud ; elle utilise de nouveau ses propres images (assets/project-previews/nettocar/1-5.jpg). Pour de vraies captures : les déposer dans assets/projects/nettocar/ (1.jpg, 2.jpg...), elles remplacent automatiquement les aperçus.

V36 : titre et texte du hero remplacés par une présentation simple et directe (FR / EN / AR) : « Bonjour, je suis Omar. Je développe des sites web et des logiciels. » + paragraphe factuel (ISGI Tétouan, PHP / JavaScript / VB.NET) ; taille du titre ajustée (theme.css).

V37 : nouveau CV (le meme fichier pour FR / EN / AR, ancien CV anglais retire) ; le projet s appelle desormais "SyndicPro" partout (site et CV).
V38 : etablissement corrige : Supisi Informatique (FR / EN / AR).
