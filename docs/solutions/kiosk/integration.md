# Kiosk Kollectif : intégration

- **Équipe** : équipe 1 · Jerry Noumonvi (chef), Claudio Ganfa, Eméric Tognon
- **Version du contrat d'API** : v1
- **Plateforme** : PostgreSQL + Prisma ; route `POST /tool-requests` [Source : document de l'équipe Kiosk]

## Scénario P0 : UC1, chat et recherche de proximité

> « Je dois poser des tringles sur un mur en parpaing ce week-end. » Communalis propose la perceuse à percussion et les forets béton disponibles samedi et dimanche au kiosque le plus proche, avec le prix en WOE et les consignes de sécurité tirées d'une fiche validée.

## Mode de branchement

| Besoin | Branchement |
|---|---|
| Chat (UC1) et fiche déposant (UC3) | Widget Communalis dans la plateforme, ou appel de `/v1/ask` depuis le back-end Kiosk qui garde la clé |
| Disponibilité, distance, prix (UC1) | Communalis lit PostgreSQL avec un **compte en lecture seule** |
| Recherche visuelle (UC2) | Route dédiée qui reçoit une image et renvoie 3 outils ; la réservation reste dans la plateforme Kiosk |
| Création de demande de dépôt (UC3) | Communalis prépare le brouillon ; **la plateforme Kiosk** appelle `POST /tool-requests` après validation du déposant |
| Analyse et prévision (UC4, UC5) | Tâches planifiées côté Kiosk ou Communalis, sur données agrégées |

Communalis n'écrit jamais directement dans la base du Kiosk : les écritures passent par l'API de la plateforme, après accord de la personne.

## À obtenir

- [ ] Compte PostgreSQL en lecture seule et schéma Prisma à jour
- [ ] Coordonnées (latitude, longitude) de chaque kiosque
- [ ] **Fiches de bonnes pratiques et de sécurité**, rédigées et validées par une personne compétente
- [ ] Photos du catalogue (`thumbnail`, `images`) et 28 outils photographiés pour le jeu de test de UC2
- [ ] Décision sur le stock : un `Tool` = un exemplaire, ou table `WarehouseStock` ([détail](/solutions/kiosk/modele-de-donnees#warehousestock))
- [ ] Conditions de location et de caution ; règle de commission des déposants

## Lignes rouges

- Aucune consigne de sécurité sans fiche validée : réponse « pas d'information validée » sinon.
- Aucune réservation ni demande de dépôt créée sans confirmation de la personne.
- Aucune caractéristique technique inventée.
- Aucune donnée d'identité ni de paiement ; pas d'historique individuel des recherches.

## Questions types

1. Quels outils pour poser des tringles sur un mur en parpaing ce week-end ?
2. Quels outils pour poncer et repeindre une porte ?
3. Comment fonctionne la location, et combien coûte une ponceuse pour deux jours ?
4. Comment déposer mes outils depuis l'étranger ?
5. Quels équipements de jardinage sont disponibles près de chez moi ?
