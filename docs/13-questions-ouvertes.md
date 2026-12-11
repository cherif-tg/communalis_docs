# 13 — Questions ouvertes (à poser aux organisateurs et aux équipes)

Ces points ne sont **pas** établis par les documents et conditionnent la suite. Cocher au fur et à mesure et reporter la réponse dans le dossier.

## Infrastructure
- [ ] Quelle est la **machine cible** (OS, CPU, RAM, GPU, stockage, réseau) ? Qui l'administre ?
- [ ] Le WoeLab offre-t-il un réseau local accessible depuis des téléphones ?
- [ ] Sur quel support se fait la démonstration publique du 22 décembre ?
- [ ] Où sont les dépôts de code des 4 solutions et qui y a accès ?

## Données
- [ ] **PLUS** : comment accéder à la base (export, API, lecture directe) ? combien de fiches ? dans quel format ?
- [ ] **SCoPE** : existe-t-il des relevés réels des kits connectés ? un historique des collectes et d'EcoBeep ? Les chiffres du document (47 utilisateurs, 10 ou 12 kg) sont-ils à jour ?
- [ ] **SysWoe** : quelles données de la plateforme sont exploitables (offres, événements) hors données financières ? Quels sont les **taux et règles de conversion** points SCoPE → WOE ?
- [ ] **Kiosk** : existe-t-il un catalogue chiffré et des fiches d'usage ? Qui peut valider les consignes de **sécurité** ?
- [ ] Quels corpus d'**éwé / kabiyè** sont disponibles dans la communauté ?

## Gouvernance et droit
- [ ] Qui est propriétaire de chaque corpus et peut consentir à son usage ?
- [ ] Les corpus peuvent-ils être partagés entre solutions (cas transversaux) ?
- [ ] Quelle licence pour le code et pour les données ?
- [ ] Quel cadre légal (protection des données personnelles au Togo) s'applique-t-il, et qui le valide ?
- [ ] PLUS souhaite-t-il une aide quelconque à la modération (P5) ? (par défaut : non)
- [ ] SysWoe : quelles formulations sont autorisées pour parler de la monnaie (pas de conseil financier) ?

## Programme
- [ ] Quelles dates sont « accompagnées » (la couleur n'est pas lisible dans le document) ?
- [ ] Le sprint est annoncé « 18, 21 et 22 décembre » mais le programme détaille aussi le 19 : le 19 est-il bien travaillé ?
- [ ] Comment les prototypes sont-ils évalués (jury, critères) ?
- [ ] Quels partenaires (Amini, AISCA) peuvent réellement fournir du calcul ou de l'expertise pendant le bootcamp ?
- [ ] Les **liens** de certaines solutions (pitch decks, plateforme, charte graphique) sont-ils disponibles ?

## Produit
- [ ] Une application Communalis autonome (maquette) est-elle souhaitée, ou seulement des intégrations ?
- [ ] Quelles langues pour l'interface au-delà du français ?
- [ ] Voix (audio) souhaitée pour les utilisatrices peu lectrices ?

## Design et intégration (4 déc.)
- [ ] Validation par la coordination de l'identité reprise du document du bootcamp (couleurs, polices, symbole dérivé du « C » de l'affiche)
- [ ] Vouvoiement ou tutoiement dans l'interface ?
- [ ] Quelles solutions peuvent héberger le widget (web) ; Android (PLUS) et Bubble (Kiosk) passent par l'API ?
- [ ] Qui détient et valide les géodonnées (points de collecte, lieux, conteneurs) pour le geo-RAG ?
- [ ] Quel modèle de génération la machine cible permet-elle (impacte la latence promise) ?

## Kiosk Kollectif (11 déc.)
- [ ] Un `Tool` est-il un exemplaire physique ou un modèle en plusieurs exemplaires ? (décide de la table `WarehouseStock`)
- [ ] Accord pour ne pas enregistrer `userId` dans `SearchLog` et arrondir la position (vie privée)
- [ ] Qui rédige et valide les fiches de bonnes pratiques et de sécurité ?
- [ ] Combien de semaines d'historique de réservations existent déjà ? (UC5 en dépend)

## SCoPE (11 déc.)
- [ ] Accès aux relevés réels des kits connectés (format, fréquence, passerelle) ou autorisation de simuler
- [ ] Règles de points et conversion en WOE, écrites et datées
