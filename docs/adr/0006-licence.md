# ADR 0006 — Licence du dépôt

- **Statut** : **provisoire — à décider avec LAA / HubCity**
- **Contexte** : le code est destiné à être réutilisé par des communautés et d'autres villes (modèle « réplicable » de PLUS, valeurs open source de HubCity). Les corpus ont des statuts variables.
- **Décision provisoire** : licence **MIT** pour le code, par défaut permissif et simple. Les données ne sont pas couvertes ; chaque document porte sa licence dans `manifest.jsonl`.
- **À trancher** :
  - Une licence **copyleft** (AGPL-3.0) empêcherait qu'un tiers ferme et commercialise des versions dérivées ; plus cohérente avec « communs », moins simple à adopter.
  - Une licence pour les **données** collectées (par exemple CC-BY-SA ou accord communautaire) distincte de celle du code.
  - Les droits de propriété intellectuelle avec les partenaires (cf. note de co-conception du Giron : droits sur plans, logiciels, méthodes).
- **Action** : décision écrite du porteur (LAA / HubCity) avant toute publication publique du dépôt ; ne pas publier sans cela.
