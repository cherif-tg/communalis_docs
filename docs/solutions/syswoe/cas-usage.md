# SysWoe : cas d'usage

**SysWoe** est la monnaie complémentaire **WOE**, adossée au FCFA et payée par code QR. Principe de fonte : le WOE circule, il ne s'épargne pas. Adhésion libre des particuliers, partenariat pour les entreprises ; crédits mutuels réservés aux vendeurs actifs. Marchés « Pop Up géant » et charte collective.

**Ici, une erreur touche de l'argent réel.** Communalis y est un guide des règles, jamais un conseiller financier ni un décideur.

## Carte des 6 cas

| Id | Cas | Priorité | Description |
|---|---|---|---|
| Y1 | Assistant de la charte et de l'adhésion | **P0** | Comment adhérer, convertir, accéder au crédit mutuel : réponses tirées des textes officiels |
| Y2 | Mise en relation offres et demandes | P1 | Rapprocher dans un quartier ceux qui proposent un bien ou un savoir-faire et ceux qui le cherchent |
| Y5 | Où payer en WOE près de moi ? | P1 | Commerçants partenaires et prochains Pop Up, filtrés par quartier (geo-RAG) |
| Y6 | Payer un événement PLUS en WOE | P1 | Pont avec le cas 5 de PLUS : Communalis explique, SysWoe encaisse |
| Y4 | Tableau de bord de l'économie locale | P2 | Volumes et vitalité des quartiers, sur données agrégées uniquement |
| Y3 | Alertes d'anomalies sur les transactions | Sous conditions | Signaler aux gestionnaires des écarts inhabituels, jamais bloquer un compte |

Y1 à Y4 viennent de l'étude initiale ; Y5 et Y6 découlent des faits connus sur SysWoe (réseau de commerçants, Pop Up) et du cas 5 des notes PLUS. **À faire confirmer par l'équipe SysWoe.**

## Assistant de la charte et de l'adhésion (Y1) · P0

| | |
|---|---|
| **Description** | « Comment convertir mes WOE en FCFA ? Qui peut obtenir un crédit mutuel ? » Un vendeur interroge SysWoe ; Communalis répond à partir de la charte et des règles officielles, en citant le texte. |
| **Apport de l'IA** | Comprend des questions en langage courant (éwé ensuite) ; retrouve l'article de la charte concerné ; l'explique simplement ; refuse toute demande de conseil personnel. |
| **Outils** | Même noyau : FastAPI, BM25, SLM local ; corpus SysWoe sous manifeste ; widget dans l'application SysWoe ; lignes rouges déclarées côté serveur. |
| **Données** | Charte et conditions d'adhésion ; règles de conversion et de fonte ; critères du crédit mutuel, FAQ ; formulations validées par l'équipe. |
| **Valeur** | Adhésion plus simple ; moins de questions répétées à l'équipe ; confiance par des règles lisibles et citées. |
| **Risques et garde-fous** | Conseil financier implicite : refusé. Erreur de règle : textes datés et relus. Promesse de crédit : interdite. Mention : il explique, l'équipe décide. |
| **Déploiement et inférence** | Temps réel à la demande, hors ligne possible. Aucune donnée de compte ni de transaction dans le corpus. Corpus mis à jour à chaque modification de la charte. |

Point bloquant : la section qui décrit le fonctionnement de l'application est vide dans la synthèse. Il faut obtenir les règles écrites de conversion, de fonte et de crédit.

## Faire circuler le WOE dans le quartier (Y2 + Y5) · P1

| | |
|---|---|
| **Description** | Y2 rapproche une offre (« je répare des vélos ») et une demande du même quartier. Y5 répond à « où payer en WOE près de moi ? » et annonce les prochains Pop Up. |
| **Apport de l'IA** | Rapprochement par le sens, pas par mots exacts ; filtre par quartier (geo-RAG) ; résumé des Pop Up à venir. |
| **Outils** | Embeddings multilingual-e5-small ; SQLite + SpatiaLite ; API SysWoe (annonces, commerçants) ; serveur MCP pour l'agent v2. |
| **Données** | Annonces publiées volontairement : catégorie, quartier ; commerçants partenaires localisés ; calendrier des Pop Up. |
| **Valeur** | Plus d'échanges en WOE, la fonte fait circuler la monnaie ; visibilité des petits commerçants ; lien social de quartier. |
| **Risques et garde-fous** | Localisation précise : arrondie au quartier. Favoritisme dans l'ordre des résultats : classement expliqué. Annonce frauduleuse : signalement humain. |
| **Déploiement et inférence** | Recherche en temps réel ; index des annonces mis à jour toutes les heures. La position de l'utilisateur sert à la requête puis est oubliée. |

## Cas sensibles : l'IA explique et alerte, elle ne décide pas

| Id | Priorité | Cas | Règle |
|---|---|---|---|
| Y6 | P1 | Payer un événement PLUS en WOE | Communalis explique et renvoie vers le paiement QR de SysWoe. Aucune transaction initiée par l'IA. |
| Y4 | P2 | Tableau de bord de l'économie locale | Agrégats par quartier uniquement, groupes d'au moins 10 personnes, validés par la gouvernance SysWoe. |
| Y3 | Sous conditions | Alertes d'anomalies | Alerte à un gestionnaire humain, sur données agrégées. Jamais de blocage, de refus de crédit ni de score individuel. |

### Lignes rouges SysWoe

- Aucun conseil financier personnalisé.
- Aucun calcul de solde, aucune donnée de transaction individuelle.
- Aucune promesse ni attribution de crédit.
- Aucune décision automatique sur un compte.
- Toujours la mention : Communalis explique les règles, il ne remplace pas l'équipe SysWoe.

Ces lignes rouges sont déclarées dans le registre des solutions du dépôt (`src/communalis/connectors/registry.py`) et appliquées par la passerelle, pas par l'interface.

Étude technique détaillée : [Faisabilité SysWoe](/solutions/syswoe/etude-technique).
