# ADR 0003 — Recherche lexicale (BM25) par défaut, dense en option

- **Statut** : proposé
- **Contexte** : corpus petit et riche en noms propres locaux (EcoBeep, WOE, Pop Up, SysWoe) ; machine cible peut-être modeste ; besoin d'un score lisible pour refuser de répondre.
- **Décision** : le retriever BM25 sans dépendance est le défaut. Le retriever dense (embeddings multilingues) est un extra `[rag]`. La fusion hybride (RRF) est prévue en P1.
- **Conséquences** :
  - (+) Démarre partout, instantané, explicable ; bon sur les termes locaux.
  - (−) Mauvais sur les reformulations ; le seuil de refus est à recalibrer pour chaque corpus.
  - Les deux retrievers partagent la même interface (`search(question, k, allowed)`).
- **Mesure de remplacement** : passer au dense/hybride si le Recall@4 reste < 85 % sur le jeu d'évaluation réel.
