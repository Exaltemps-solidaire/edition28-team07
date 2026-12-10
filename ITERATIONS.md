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

## Itération 2 : le filtre par catégorie fonctionne

- **Dans le périmètre** : filtre (boutons ou menu) sur les trois catégories (50-250, 250-500, +500 salariés) ; le tableau se met à jour sans rechargement.
- **Hors périmètre** : fiche mécène, priorisation.
- **Critères d'acceptation** :
  - Étant donné le tableau affiché, quand on sélectionne « +500 salariés », alors seules les entreprises de cette catégorie restent visibles.
  - Étant donné un filtre actif, quand on revient à « Toutes », alors le tableau complet réapparaît, toujours trié par effectif décroissant.
- **Hypothèse de l'équipe couverte** : aucune directement — prépare la hypothèse (la trésorière trouve vite la catégorie qui l'intéresse), mesurée qualitativement au pitch, pas par un test automatisé.
- **Codage estimé** : 6 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx`, un composant de filtre (`frontend/src/app/FiltreCategorie.tsx`), une fonction de catégorisation (`frontend/src/app/mecenes.ts`).
- **Tests unitaires prévus** : 1 à 2, sur la fonction qui classe un effectif dans une catégorie.
- **Étapes ajoutées à la démo** : sélectionner « +500 salariés », constater le filtrage.
- **Bilan** : _à remplir en fin d'itération._

## Itération 3 : la fiche mécène affiche le contact RSE fictif

- **Dans le périmètre** : clic sur une ligne du tableau → fiche avec secteur, effectif, adresse du siège, contact RSE fictif (nom, email, téléphone) ou Directeur général si pas de RSE.
- **Hors périmètre** : case à cocher « À contacter / À écarter » (reportée à l'itération 4), export.
- **Critères d'acceptation** :
  - Étant donné le tableau affiché, quand on clique sur une entreprise, alors sa fiche s'ouvre avec secteur, effectif, adresse et contact (fictifs).
  - Étant donné une entreprise sans responsable RSE dans les données, quand on ouvre sa fiche, alors le Directeur général est affiché à la place.
- **Hypothèse de l'équipe couverte** : oui — « la trésorière identifie au moins un contact actionnable dès la première utilisation » (mesure : présence d'un contact exploitable sur la fiche).
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/app/mecene/[id]/page.tsx` (ou route équivalente selon le routeur du squelette), `frontend/src/app/mecenes.ts` (ajout des champs contact), lien depuis `page.tsx`.
- **Tests unitaires prévus** : 1, sur la règle « RSE sinon Directeur général ».
- **Étapes ajoutées à la démo** : cliquer sur une entreprise, constater la fiche et son contact.
- **Bilan** : _à remplir en fin d'itération._

## À venir (non détaillé, à affiner selon le temps réellement restant après l'itération 3)

1. Priorisation : case « À contacter » / « À écarter » sur la fiche, remontée en tête du tableau des entreprises retenues.
2. Export ou impression de la liste priorisée (si le temps le permet — sinon à signaler ✂️ comme hors périmètre du build).
3. Stabilisation finale pour le pitch (si le temps restant ne permet plus qu'une itération).
