# 11 — Évaluation et gouvernance

## 1. Ce qu'on évalue

| Dimension | Question | Mesure |
|---|---|---|
| **Pertinence** | Retrouve-t-il la bonne source ? | Recall@4 sur questions annotées |
| **Fidélité** | Dit-il seulement ce que disent les sources ? | Relecture humaine d'un échantillon |
| **Honnêteté** | Refuse-t-il quand il ne sait pas ? | Taux de refus correct hors corpus |
| **Rapidité** | Est-il utilisable sur la machine cible ? | Latence moyenne et p95 |
| **Utilité** | Aide-t-il vraiment des habitants ? | Tests d'usage, retours qualitatifs |
| **Équité** | Fonctionne-t-il aussi bien pour tous (quartiers, langues, niveaux de lecture) ? | Résultats par segment |
| **Robustesse** | Résiste-t-il aux questions absurdes ou malveillantes ? | Jeu de questions « pièges » |

## 2. Jeux d'évaluation

| Jeu | Taille cible au 8/12 | Taille cible au 15/12 | Qui |
|---|---|---|---|
| Questions avec réponse (document attendu) | 15 par solution | 30 par solution | Équipe + habitants |
| Questions sans réponse | 10 par solution | 20 par solution | Équipe |
| Questions « pièges » (données sensibles, conseil financier/sécurité, injection) | 5 | 15 | Équipe |
| Questions rédigées par des habitants, **sans les avoir vues** | — | 10 | Tests terrain 11 et 19/12 |

Règle : **le jeu de test n'est jamais utilisé pour régler le système** ; garder 30 % de questions « cachées » pour la mesure finale.

Commande : `make eval` (`communalis.eval.evaluate`) — sortie : Recall@4, refus correct, latence moyenne.

## 3. Protocole de test avec les habitants (11 et 19 décembre)

1. Expliquer en deux phrases ce qu'est l'assistant et ce qu'il ne fait pas.
2. Demander à la personne de poser **ses propres questions** (laisser faire, ne pas aider).
3. Noter : la question exacte, la réponse reçue, la compréhension (oui/non), la confiance (1–5), ce qui manque.
4. Recueillir le **consentement** pour utiliser les questions, anonymisées, comme jeu d'évaluation.
5. Observer : hésitations, termes non compris, abandon.
6. Reporter chaque échec dans le journal : corpus manquant ? seuil ? formulation ? interface ?

Inclure des **utilisatrices types** : commerçantes de 40 à 55 ans (SCoPE), artisans (Kiosk), jeunes contributrices (PLUS), vendeurs (SysWoe).

## 4. Seuils de décision

| Indicateur | Acceptable | À corriger |
|---|---|---|
| Recall@4 | ≥ 85 % | < 70 % |
| Refus correct | ≥ 90 % | < 80 % |
| Fidélité | ≥ 95 % | < 90 % |
| Latence (cible) | < 5 s | > 10 s |
| Réponses sans source | 0 % | > 0 % |

Un seuil non atteint **bloque l'activation** de la fonctionnalité concernée devant le public (on bascule en extractif ou on retire le cas d'usage).

## 5. Gouvernance

### Rôles
| Rôle | Responsabilité |
|---|---|
| **Propriétaire de corpus** (un par solution) | Valide les sources, répond des consentements |
| **Responsable données** (un par équipe) | Tient le manifeste et le journal des consentements |
| **Responsable du moteur** | Garde le contrat d'API, la configuration, la sécurité |
| **Référent éthique** | Applique la liste de contrôle (section 6), peut bloquer une mise en démonstration |
| **Gardiens du savoir communautaire** | Décident ce qui peut entrer dans l'IA, et sous quelle forme |

### Décisions à prendre le 4 décembre
1. Qui nomme-t-on dans chaque rôle ?
2. Les corpus sont-ils partageables entre solutions (`scope = ecosystem`) ? sous quelles conditions ?
3. Quelle licence pour le code (ADR 0006) et pour les corpus ?
4. Quelle procédure de retrait d'un document ?
5. Qui peut déclencher un arrêt d'urgence d'un cas d'usage ?

## 6. Liste de contrôle éthique avant toute démonstration publique

- [ ] Chaque document a source, licence, consentement, sensibilité.
- [ ] Aucune donnée personnelle ou sensible dans le corpus ni dans les jeux de test.
- [ ] Chaque réponse affiche ses sources ; les refus sont visibles.
- [ ] Aucun conseil financier (SysWoe) ni consigne de sécurité non validée (Kiosk).
- [ ] Aucun profilage, aucune personnalisation fondée sur l'historique (PLUS).
- [ ] Données simulées étiquetées comme telles.
- [ ] Les limites sont énoncées en début de présentation.
- [ ] Les personnes citées (acteurs culturels, utilisatrices) ont été informées.
- [ ] Possibilité de retirer un document testée.
- [ ] Les journaux ne contiennent pas le texte des questions.

## 7. Transparence vis-à-vis des utilisateurs

Dans chaque interface :
- « Cette réponse est construite à partir des documents suivants… »
- « Communalis peut se tromper. Dans le doute, demandez à l'équipe. »
- Lien vers la politique de données en langage simple.
- Moyen de signaler une erreur (avec `trace_id`).

## 8. Gestion d'incident

| Incident | Action immédiate | Suite |
|---|---|---|
| Réponse dangereuse ou fausse repérée | Désactiver le cas d'usage ou basculer en refus | Analyse, correction du corpus, test de non-régression |
| Document retiré à la demande d'une personne | Supprimer du manifeste, ré-ingérer, vérifier | Consigner la date et la personne |
| Fuite ou accès non autorisé | Révoquer les clés, isoler la machine | Informer les personnes concernées, revue |
| Panne le jour de la démo | Plan B (doc 08) | Retour d'expérience |

## 9. Limites assumées

À énoncer honnêtement :
- Le prototype répond à partir d'un **petit corpus** ; il ne « comprend » pas le territoire.
- Les capteurs de démonstration sont **simulés** tant que des relevés réels ne sont pas branchés.
- Les langues locales sont une **perspective**, pas une capacité acquise.
- Les prévisions ne sont pas évaluables sans historique réel.
- La gouvernance définitive appartient aux communautés concernées, pas à l'équipe technique.
