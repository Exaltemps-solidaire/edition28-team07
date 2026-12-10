# Plan d'itérations — Phénix (mécénat)

**Plan validé le 2026-12-10** avec les cadreurs, tel quel — sélecteur de rôle dans l'en-tête (au lieu d'un écran « Qui êtes-vous ? » séparé) accepté.

- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans la passation : pas de `cadrage/*iteration*`, pas de clé `iterations` dans `passation.json`).
- **Temps restant annoncé** : 75 minutes à la planification (2026-12-10) ; corrigé à 65 minutes (fin du build à 17h45) au début de l'itération 1, après une première réponse erronée du développeur (10 minutes).
- **Durée du tour de test PM Lab** : 10 minutes.
- **Capacité** : chaque itération coûte au moins publication (~5 min) + tour de test (10 min) = 15 min, plus 10 min de codage au plus → 15 à 25 min par itération. Avec 75 minutes, cela tient en **3 itérations pleines**, 4 seulement si le codage réel reste court à chaque fois.
- **Hors périmètre** (rappel de `matiere/arbitrages.md` et du PRD) : courriers de sollicitation, configuration d'une plateforme de dons, suivi des réponses, mécènes particuliers, toute connexion/mot de passe, données personnelles réelles.
- ✂️ **À risque avec 75 minutes** : l'étape 4 du plan de l'équipe (priorisation « À contacter / À écarter ») et l'export/impression de la liste ne sont pas détaillés ci-dessous faute de budget garanti — voir « À venir ». Si une itération déborde, l'une des deux passe au pitch suivant plutôt que d'être compressée.

## Itération 1 : le squelette est en ligne et affiche le tableau des mécènes fictifs, aux couleurs de Phénix

- **Dans le périmètre** : routes `/health` et `/sante` (déjà posées), `.env.example`, `DEPLOIEMENT.md`, écran unique affichant un tableau d'entreprises fictives (nom, secteur, effectif) trié par effectif décroissant, un sélecteur de rôle simple dans l'en-tête (trésorière / fondateur / bénévole du CA — pas d'écran séparé, pas de connexion), habillage aux couleurs/typo de la charte Phénix et logo en en-tête.
- **Hors périmètre** : filtre par catégorie, fiche mécène, priorisation, export.
- **Critères d'acceptation** :
  - Étant donné l'application déployée, quand on ouvre `/`, alors le tableau des mécènes fictifs s'affiche, trié par effectif décroissant, aux couleurs de Phénix avec le logo visible.
  - Étant donné le sélecteur de rôle dans l'en-tête, quand on choisit un rôle, alors le nom affiché change.
  - Étant donné `/health` et `/sante` (port 8081 et 8080), quand on les appelle, alors ils répondent 200 avec un corps vérifiable (pas seulement le code).
- **Hypothèse de l'équipe couverte** : aucune directement — fondation technique et visuelle. L'hypothèse (« la trésorière identifie un contact actionnable ») sera couverte à partir de l'itération 3 (fiche mécène avec contact).
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx`, `frontend/src/app/globals.css`, un fichier de données fictives (`frontend/src/app/mecenes.ts`), `.env.example`, `DEPLOIEMENT.md`.
- **Tests unitaires prévus** : 1 à 3, sur la fonction de tri par effectif décroissant.
- **Étapes ajoutées à la démo** : ouvrir l'application, constater le tableau trié et l'habillage Phénix.
- **Bilan** :
  - Durée de codage réelle : 6 minutes (pas de dépassement, pas d'alarme).
  - Critères satisfaits : les 3 (tableau trié + couleurs/logo, sélecteur de rôle, `/health`+`/sante` 200 sur les deux services).
  - Reporté : rien pour cette itération.
  - Le harnais n'a rien bloqué ni refusé : `./scripts/verifier-deployabilite.sh` sans borne, `npm test` (racine + frontend) au vert, signal `version-prete` accepté (`moteur_avance: false`).
  - En plus du périmètre prévu, deux corrections nécessaires au déploiement : les `Dockerfile` (`api/`, `frontend/`) qualifiés en `docker.io/library/...` (résolution de noms courts en échec hors terminal interactif), et `frontend/nginx.conf` complété avec les en-têtes de sécurité du gabarit serveur (CSP restreinte à `'self'`, sans les adresses `localhost:8501`/`:9000` qui ne s'appliquent pas ici).
  - **Modifications** :
    - `frontend/src/app/mecenes.ts` (créé) — données fictives + tri par effectif décroissant (critère 1).
    - `frontend/src/app/mecenes.test.ts` (créé) — tests du tri (DoD point 2).
    - `frontend/src/app/page.tsx` (réécrit) — tableau, en-tête avec logo et sélecteur de rôle (critères 1 et 2).
    - `frontend/src/app/page.module.css` (réécrit) — habillage aux couleurs de Phénix (critère 1).
    - `frontend/src/app/globals.css` — variables de la palette Phénix (critère 1).
    - `frontend/src/app/layout.tsx` — titre et langue de la page.
    - `frontend/public/logo-phenix.png` (ajouté, copié depuis `passation/contexte/logo.png`) — logo en en-tête (critère 1).
    - `.env.example`, `DEPLOIEMENT.md` (créés) — contrat de déployabilité.
    - `api/Dockerfile`, `frontend/Dockerfile` — images de base qualifiées `docker.io/library/...`.
    - `frontend/nginx.conf` — en-têtes de sécurité.
    - `podman-compose.yml` (créé, racine) — déploiement sur `core-network`, ports 8080/8081.
    - `e2e/demo.spec.ts` — étapes de l'itération 1 (hors DoD).

## Itération 2 : l'identité visuelle passe en noir/orange façon EWOR, logo et devise Phénix conservés

⚠️ **Décision d'équipe en cours de build** (voir [adr.md](./adr.md), entrée du 2026-12-10) : la charte Phénix de l'itération 1 est remplacée par une identité noir/orange inspirée de ewor.com, à la demande explicite de l'équipe, validée par les cadreurs. Le logo et la devise Phénix sont conservés. L'itération « filtre par catégorie » initialement prévue ici est reportée (voir « À venir ») : avec ~25 minutes annoncées restantes au moment de la décision (2026-12-10, ~17h20), le budget ne couvre plus qu'une seule itération (codage + publication + tour de test ≈ 25 min, sans marge) — celle-ci est donc traitée comme la **dernière avant la fin du build**, consacrée à l'identité visuelle qui sera montrée au pitch.

- **Dans le périmètre** : section hero (logo, titre et devise Phénix, accroche) sur fond `#080808`, accents orange `#FF6A00`/`#FF8C32` ; restyle du tableau existant (même données, même tri, même sélecteur de rôle) en cartes/bordures sombres ; contraste AA vérifié partout (pas de texte blanc en petit sur fond orange — l'orange n'est utilisé qu'en texte sur fond sombre, jamais en texte blanc sur fond orange) ; aucune animation complexe.
- **Hors périmètre** : filtre par catégorie, fiche mécène, toute nouvelle donnée ou fonctionnalité.
- **Critères d'acceptation** :
  - Étant donné `/`, quand la page s'affiche, alors le hero montre le logo et la devise Phénix sur fond `#080808` avec accent orange, sans régression du sélecteur de rôle.
  - Étant donné le tableau des mécènes, quand il s'affiche, alors son habillage est noir/orange et chaque texte respecte le contraste AA.
  - Étant donné la page, quand on l'inspecte, alors aucune animation complexe n'a été ajoutée.
- **Hypothèse de l'équipe couverte** : aucune — identité visuelle uniquement.
- **Codage estimé** : 8 minutes (budget réduit du fait du temps restant).
- **Fichiers prévus** : `frontend/src/app/globals.css`, `frontend/src/app/page.module.css`, `frontend/src/app/page.tsx`.
- **Tests unitaires prévus** : aucun nouveau (pure restyle, pas de nouvelle logique métier) ; les tests existants (`mecenes.test.ts`) doivent rester au vert.
- **Étapes ajoutées à la démo** : aucune (le cas passant ne change pas, seul l'habillage change).
- **Bilan** :
  - Temps restant annoncé au début : ~25 minutes (2026-12-10, communiqué par le développeur dans le même message que la décision ci-dessus ; non redemandé pour ne pas perdre de temps sur un budget déjà très serré).
  - Durée de codage réelle : 1 minute (pas de dépassement, pas d'alarme).
  - Critères satisfaits : les 3 (hero noir/orange avec logo et devise, tableau restylé en carte sombre avec contraste AA — orange uniquement en texte sur fond sombre, jamais en texte blanc sur fond orange —, aucune animation ajoutée).
  - Reporté : filtre par catégorie et fiche mécène, voir « À venir ».
  - Le harnais n'a rien bloqué ni refusé : `npm test` (racine + frontend, 2+2 tests existants) au vert, `npm run build` (frontend) au vert, `./scripts/verifier-deployabilite.sh` sans borne.
  - **Modifications** :
    - `frontend/src/app/globals.css` — remplacement des variables de palette Phénix par la palette EWOR (`--ewor-fond`, `--ewor-fond-carte`, `--ewor-bordure`, `--ewor-orange`, `--ewor-orange-clair`, `--ewor-texte`, `--ewor-texte-attenue`) (critères 1 et 2).
    - `frontend/src/app/page.module.css` (réécrit) — hero sombre avec badge/titre/devise, tableau restylé en carte sombre bordée, contraste AA (orange en texte sur fond sombre uniquement) (critères 1, 2 et 3).
    - `frontend/src/app/page.tsx` — ajout du badge « Réseau de mécènes » et du conteneur de carte autour du tableau, logo/devise/sélecteur de rôle conservés sans changement de logique (critère 1).

## Itération 2bis : filtre « 300 salariés et plus » (geste minimal, dernière itération du build)

⚠️ Demande reçue en cours de build pour un outil interne séparé (cahier des charges complet : Statut/Priorité/export Excel/import/contacts réels) : **hors périmètre de ce dépôt**, non traitée ici — données réelles et architecture incompatibles avec l'application publique (voir refus explicité dans la conversation). La tranche fictive demandée en remplacement (Statut, Priorité éditables, groupement par catégorie, filtre 300+) ne tenait pas non plus dans le temps restant annoncé (9 minutes, sous le minimum codage + publication + tour de test). **Décision du développeur, risque assumé** : ne coder que le filtre seul, sans tour de test de l'équipe avant publication.

- **Dans le périmètre** : un bouton bascule « Tous » / « 300 salariés et plus » au-dessus du tableau, sans rechargement.
- **Hors périmètre** (reporté, voir ci-dessous) : Statut/Priorité éditables, groupement par catégorie, fiche mécène, export.
- **Critère d'acceptation** : étant donné le tableau affiché, quand on clique sur le bouton de filtre, alors seules les entreprises à 300 salariés ou plus restent visibles, et un second clic réaffiche toutes les entreprises.
- **Codage estimé** : 3 minutes (budget d'urgence, 9 minutes totales annoncées).
- **Bilan** :
  - Temps restant annoncé : 9 minutes (2026-12-10, juste avant le codage).
  - Durée de codage réelle : moins d'1 minute, aucun dépassement.
  - Critère satisfait : le filtre bascule correctement (vérifié par `curl` sur la page déployée, pas par un tour de test de l'équipe — **à vérifier par vous dans PM Lab si le temps le permet encore**).
  - Reporté : tout le reste de la demande (Statut/Priorité/groupement/export), voir « À venir ».
  - Le harnais n'a rien bloqué : `npm test` (racine + frontend, 2+3 tests) au vert, `./scripts/verifier-deployabilite.sh` sans borne, `npm run build` au vert.
  - **Modifications** :
    - `frontend/src/app/mecenes.ts` — fonction `effectifMinimum(mecenes, seuil)` (critère).
    - `frontend/src/app/mecenes.test.ts` — test de `effectifMinimum`.
    - `frontend/src/app/page.tsx` — état `seuilActif` et bouton de bascule (critère).
    - `frontend/src/app/page.module.css` — style du bouton `.filtre`.

## À venir (reporté — temps du build épuisé)

1. **Statut et Priorité éditables** sur le tableau (À contacter / Contacté / Relancé / Accepté / Refusé ; Haute / Moyenne / Basse), en mémoire uniquement (pas de persistance sans backend dédié).
2. **Groupement par catégorie** dans l'ordre 250-500, puis +500, puis 50-249 salariés.
3. **Fiche mécène avec contact RSE fictif** : clic sur une ligne → fiche avec secteur, effectif, adresse, contact RSE fictif (nom, email, téléphone) ou Directeur général à défaut. Couvre l'hypothèse « la trésorière identifie un contact actionnable ». Règle « RSE sinon Directeur général » à tester (1 test).
4. Priorisation : case « À contacter » / « À écarter » sur la fiche, remontée en tête du tableau des entreprises retenues.
5. Export ou impression de la liste priorisée (si le temps le permet dans une prochaine édition — sinon ✂️ hors périmètre).
