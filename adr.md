# Architecture Decision Record (ADR)

Journal des décisions d'architecture prises pendant le hackathon (dépendance nouvelle, stockage, pattern structurant).

Une entrée par décision, ajoutée à la fin, au format :

```
### AAAA-MM-JJ — <titre court>

- **Décision** : ce qui a été choisi
- **Contexte** : le problème à résoudre
- **Alternatives envisagées** : les autres options, et pourquoi elles sont écartées
- **Conséquences** : les compromis acceptés
```

Le fichier est un journal : on ajoute, on ne réécrit pas. Pour revenir sur une décision, une nouvelle entrée le dit explicitement.

---

## Décisions

### 2026-12-10 — Identité visuelle : abandon de la charte Phénix pour un style noir/orange (EWOR)

- **Décision** : l'identité visuelle de l'itération 1 (palette de `passation/contexte/charte.md` : jaune/orange/rouge-orangé sur fond blanc) est remplacée par une identité noir/orange inspirée de ewor.com : fond `#080808` (sombre), accents `#FF6A00`/`#FF8C32`, texte blanc/gris clair. Le logo et la devise Phénix sont conservés. Le contraste AA reste une contrainte dure (pas de texte blanc en petit sur fond orange).
- **Contexte** : demande explicite de l'équipe, validée par les cadreurs, de donner à l'application un rendu plus premium/éditorial façon EWOR, en remplacement — pas en complément — de la charte fournie par l'association.
- **Alternatives envisagées** : garder la charte Phénix et se limiter à des ajustements de mise en page (écartée : ne répond pas à la demande explicite d'un style noir/orange) ; mélanger les deux palettes (écartée : incohérent visuellement).
- **Conséquences** : la première livraison ne respecte plus la consigne initiale de la passation (« aux couleurs de Phénix, charte dans `contexte/charte.md` ») — accepté sciemment par l'équipe. Les données de contact restent strictement fictives (aucune liste de contacts réels fournie par l'équipe n'est utilisée, conformément aux règles de l'association et au contrat de déployabilité). À documenter auprès de l'association si la charte officielle est demandée en revue.
