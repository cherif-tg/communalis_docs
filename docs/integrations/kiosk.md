# Intégration — Kiosk Kollectif (équipe 1)

- **Équipe** : Jerry Noumonvi (chef), Claudio Ganfa, Eméric Tognon
- **Version du contrat d'API** : v1

## Scénario P0 — K1 Conseiller d'outils
> Un artisan veut savoir quel outil réserver pour un travail précis et comment l'utiliser en sécurité.

## Faits établis (synthèse projet)
Conteneur de quartier avec prêt d'outils, plateforme de réservation, dons d'outils de la diaspora avec commission sur les locations, catalogue d'équipements (bricolage, jardinage, nettoyage), projet au démarrage.

## À obtenir
- [ ] Catalogue chiffré (outil, état, tarif, disponibilité)
- [ ] **Fiches d'usage et de sécurité** par outil, rédigées et validées par une personne compétente
- [ ] Conditions de location et de caution
- [ ] Choix technique de la plateforme (Bubble ? autre) et mode d'appel de l'API

## Ce que Communalis fait ici
- Recommande les outils pour une tâche, à partir du catalogue.
- Donne les consignes d'usage **uniquement** à partir des fiches validées.
- (P1) Aide à orienter les dons de la diaspora vers les besoins du quartier.

## Lignes rouges
- Aucune consigne de sécurité sans source validée : réponse « pas d'information validée » sinon.
- Aucune donnée d'identité ni de paiement.

## Questions types (à compléter)
1. Quels outils pour poncer et repeindre une porte ?
2. Comment fonctionne la location ?
3. Comment donner mes outils depuis l'étranger ?
4. Quels équipements de jardinage sont disponibles ?
5. Que gagne un donateur ?
