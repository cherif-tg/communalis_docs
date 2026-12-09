# ADR 0001 — RAG avant entraînement

- **Statut** : proposé (à valider le 4 décembre 2026)
- **Contexte** : peu de données textuelles (synthèses de quelques pages), pas de GPU garanti, exigence de réponses sourcées et de retrait de documents (programme du bootcamp).
- **Décision** : le prototype repose sur une recherche documentaire et une génération contrainte par les extraits. Aucun entraînement ni fine-tuning de modèle de langage pendant le bootcamp.
- **Conséquences** :
  - (+) Réponses traçables ; un document se retire en le supprimant du manifeste.
  - (+) Fonctionne sur CPU ; effort concentré sur le corpus et l'évaluation.
  - (−) Qualité de formulation limitée en mode extractif ; dépendance à la qualité du corpus.
  - Une adaptation légère (embeddings, LoRA) est envisagée plus tard, dès que des exemples validés existent (doc 07).
- **Alternatives écartées** : fine-tuning sur le corpus actuel (surapprentissage, perte de traçabilité) ; modèle distant (contraire au principe local).
