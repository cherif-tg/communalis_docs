# ADR 0007 — Intégration : un noyau, trois formes (widget, API, MCP)

- **Statut** : proposé (4 décembre 2026)
- **Contexte** : Communalis doit apparaître dans toutes les solutions HubCity (web, Android, Bubble) avec la même identité, et à terme servir d'outil à des agents.
- **Décision** :
  1. L'**API REST `/v1/ask`** reste le contrat unique (ADR 0004). Tout client passe par elle.
  2. Le **widget** (icône flottante + panneau, Shadow DOM) est un client léger de cette API pour les solutions web.
  3. Un **serveur MCP** expose `ask`, `search_knowledge`, `list_solutions`, `get_document` en lecture seule dans la v1.
  4. Une **interface web indépendante** partage les mêmes jetons de design (`docs/brand/tokens.css`).
  5. La **version avancée** (agent à outils, geo-RAG, artefacts) est une feuille de route : écriture uniquement avec confirmation humaine, outils déclarés dans le registre des solutions.
- **Conséquences** : un seul chemin de sécurité ; changer la charte = changer des variables ; la clé d'API dans un navigateur impose un proxy côté solution ou des clés à portée réduite ; l'agent n'est activé qu'après évaluation de la v1.
- **Alternatives écartées** : un widget par solution (dérive de charte) ; un agent dès la v1 (risque, dépendances non prêtes).
