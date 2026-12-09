# ADR 0005 — Pas de profilage ; journalisation sans contenu

- **Statut** : proposé
- **Contexte** : PLUS s'engage sur « aucune exploitation des données, ni publicité ciblée, ni pistage » ; SysWoe sur le respect des données ; HubCity sur la souveraineté des communautés.
- **Décision** : Communalis ne construit aucun profil d'utilisateur et ne personnalise pas ses réponses à partir de l'historique. Les journaux contiennent une empreinte de la question, la solution, le nombre de sources et un `trace_id`, jamais le texte des questions ni l'identité de la personne.
- **Conséquences** :
  - (+) Compatible avec les chartes des solutions ; surface d'attaque réduite.
  - (−) Pas de recommandations « sur mesure » ; le contexte est fourni par la question et le filtre de zone.
  - Le contenu des questions de test n'est conservé qu'avec consentement explicite, anonymisé.
- **Alternatives écartées** : mémoire de conversation persistante par utilisateur.
