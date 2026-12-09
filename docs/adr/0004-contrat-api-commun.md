# ADR 0004 — Un contrat d'API unique et un registre de capacités

- **Statut** : proposé (à figer le 4 décembre)
- **Contexte** : quatre solutions, quatre équipes, trois semaines ; Communalis doit être une couche commune, pas quatre moteurs.
- **Décision** : une API `/v1` unique (`POST /v1/ask`), authentification par clé d'API **par solution**, périmètre déduit de la clé. Chaque solution est déclarée dans un registre (capacités, données fournies, lignes rouges).
- **Conséquences** :
  - (+) Une intégration = un écran + une clé + un corpus ; les équipes ne divergent pas.
  - (+) Les lignes rouges de gouvernance sont du code relu en revue.
  - (−) Le contrat doit être figé tôt ; toute évolution est additive, les changements cassants passent en `/v2`.
- **Alternatives écartées** : un moteur par solution (divergence, coût) ; un SDK propriétaire (couplage).
