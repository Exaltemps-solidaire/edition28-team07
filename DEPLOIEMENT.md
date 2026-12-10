# Déploiement

Application pour l'association **Phénix** (Pays d'Aix) : elle aide la trésorière à identifier
et prioriser des mécènes potentiels (entreprises de la région), classés par effectif.

## Services

- `frontend/` : Next.js en export statique, servi par nginx. **Service exposé au public**
  (port 80 du conteneur, 8080 sur le serveur).
- `api/` : Node sans dépendance, port 8081. Pas encore appelée par le front (données en dur
  côté client pour cette itération) ; `/health` et `/sante` déjà en service.

## Services externes

Aucun pour cette itération : ni IA, ni e-mail, ni carte, ni paiement. Rien ne casse en cas
de panne d'un service tiers, puisqu'il n'y en a pas encore.

## Connu comme fragile ou inachevé

- Les mécènes sont des données fictives en dur dans le front (`frontend/src/app/mecenes.ts`),
  pas encore servies par l'API ni persistées.
- Pas de filtre par catégorie, pas de fiche mécène, pas de priorisation : prévus aux itérations
  suivantes (voir `ITERATIONS.md`).

## Contact

- Équipe : Équipe 07 (hackathon eXaltemps Solidaire).
- Association : Phénix — voir `passation/contexte/association.md` pour les coordonnées de contact.
