# 12 — Plan de travail du bootcamp

Calendrier officiel : 1er–22 décembre 2026. Aujourd'hui : 3 décembre. Les dates ci-dessous reprennent les jalons du programme et ajoutent les tâches **données / moteur IA** de cette étude.

## 1. Vue d'ensemble

| Semaine | Thème | Sortie attendue |
|---|---|---|
| 1 (1–5/12) | Découvrir et comprendre | Scénario P0 choisi, gouvernance, architecture validée, dépôt prêt |
| 2 (7–12/12) | Explorer et concevoir | Corpus autorisé, pipeline de recherche, première réponse citée de bout en bout |
| 3 (14–17/12) | Développer et intégrer | Version intégrée, machine cible prête, périmètre gelé |
| Sprint (18–22/12) | Finaliser et présenter | Tests avec habitants, restitution publique |

## 2. Jalons et tâches détaillées

### Jeudi 3/12 — Audit technique
- [ ] Cloner les dépôts des 4 solutions ; lister formats, API, bases de données.
- [ ] Obtenir la **machine cible** (CPU, RAM, GPU, réseau).
- [ ] Inventorier données disponibles et consentements.
- [ ] **Ce dépôt** : valider la structure avec les 4 équipes ; créer les branches.
- [ ] Écrire 20 questions réelles par solution (à partir des échanges terrain).

### Vendredi 4/12 — Scénario, gouvernance, architecture
- [ ] Défendre le scénario P0 de chaque solution (doc 03, section 4).
- [ ] Adopter la **charte de données** (doc 06, section 9) et les rôles (doc 11).
- [ ] **Figer** : format du corpus (manifeste + chunks), contrat d'API v1, identifiants communs (lieu, acteur, ressource), machine cible.
- [ ] Choisir les licences (ADR 0006).
- [ ] Planifier la semaine 2.

### Samedi 5/12 — Pistes de développement
- [ ] Premier mini-RAG sur 3–5 documents réels de la solution.
- [ ] Rédiger le **jeu d'évaluation v0** (10 questions avec réponse, 5 sans).

### Lundi 7/12 — Données / moteur / interface *(jalon : jeux de données et maquettes)*
- Groupe Données : collecte et manifeste v1 ; fiches de sécurité Kiosk à rédiger.
- Groupe Moteur IA : prise en main du noyau (`make serve`), choix du SLM à tester.
- Groupe Interface : maquette du parcours (partir de la [maquette](/ressources/maquette)).
- [ ] Brancher la première source de données réelle.

### Mardi 8/12 — Pipeline documentaire *(jalon : pipeline de recherche fonctionnel)*
- [ ] Atelier corpus autorisé et traçable : `make validate && make ingest` verts.
- [ ] Réponses **citées** de bout en bout ; seuil calibré.
- [ ] Mesurer Recall@4 et refus correct ; première mesure de latence sur la cible.

### Jeudi 10/12 — Briques v0.1 *(jalon : briques logicielles opérationnelles)*
- [ ] Nettoyage du corpus, déduplication, relecture de 20 chunks.
- [ ] Génération par SLM local **si** la latence et la fidélité sont acceptables, sinon extractif.
- [ ] Dockerfile / scripts de déploiement.

### Vendredi 11/12 — Premier bout en bout et démo intermédiaire
- [ ] Corpus → API → Interface, sources affichées et exactes.
- [ ] Confrontation du vocabulaire avec la communauté du WoeLab ; relever les termes locaux.
- [ ] Premiers tests utilisateurs (protocole doc 11, section 3).

### Samedi 12/12 — Corrections
- [ ] Journal des échecs → corrections de corpus / seuil / interface.
- [ ] Amorce du volet capteurs (SCoPE) avec **données simulées étiquetées**.

### Lundi 14/12 — Connexion complète
- [ ] Interface + API + base documentaire sur le dépôt commun ; contrat de version gelé.
- [ ] Test de contrat automatisé pour la solution.

### Mardi 15/12 — Test complet, machine cible
- [ ] Parcours de bout en bout ; liste de bugs priorisés.
- [ ] **Installation sur la machine cible hors ligne** (doc 08, section 6) ; test de redémarrage.
- [ ] Mesures : latence, mémoire, refus correct.

### Jeudi 17/12 — Gel du périmètre
- [ ] **Gel** du code, du corpus, de l'index, du modèle ; étiquette `v0.1.0`.
- [ ] Revue éthique (liste de contrôle doc 11, section 6).
- [ ] Protocole de test avec les habitants ; **kit hors ligne** prêt.

### Vendredi 18/12 — Assemblage
- [ ] Installation finale, tests internes, sauvegarde sur deux supports.

### Samedi 19/12 — Tests avec les habitants
- [ ] 8–10 personnes par solution ; questions libres ; recueil des consentements.
- [ ] Corrections **ciblées** seulement (pas de nouvelle fonctionnalité).
- [ ] Documentation de la solution (`docs/solutions/<solution>/integration.md`).

### Lundi 21/12 — Préparation
- [ ] Scénarios de démonstration, plan B (réponses pré-calculées, vidéo), répétition.

### Mardi 22/12 — Restitution publique
- [ ] Structure : besoin local → démonstration → comment ça marche → résultats chiffrés et limites → suite.

## 3. Répartition proposée dans l'équipe 2 (PLUS)

À adapter par l'équipe (3 membres : Cherif Tenga, Théophile Ehokey, Modeste Loko). Proposition fondée sur les groupes du programme :

| Fonction | Responsabilités | Livrables |
|---|---|---|
| **Données** | Accès à la base PLUS, collecte, manifeste, consentements, jeu d'évaluation | `manifest.jsonl`, corpus, `questions.jsonl` |
| **Moteur IA** | Noyau, seuil, SLM, évaluation, déploiement | API stable, rapport de mesures |
| **Interface / intégration** | Écran dans l'app ou la page web, affichage des sources, signalement | Parcours P1 intégré |

Chacun reste **suppléant** d'un autre rôle : à trois personnes, personne ne peut être indispensable.

## 4. Répartition entre équipes (noyau commun)

| Sujet transversal | Proposition |
|---|---|
| Noyau (API, pipeline, contrat) | **Un seul dépôt**, relu par une personne de chaque équipe ; les équipes n'écrivent pas quatre moteurs |
| Corpus | Un sous-dossier et un propriétaire par solution |
| Évaluation | Format commun de questions ; chaque équipe alimente son jeu |
| Déploiement machine cible | Une installation, une procédure, une personne référente |
| Interface | Composant d'affichage des sources partagé |

## 5. Hygiène de travail

- **Point quotidien de 10 minutes** (hier / aujourd'hui / blocages).
- Petites demandes de fusion, revues croisées ; `main` toujours démarrable.
- **Journal** quotidien (`docs/journal.md`) : décisions, échecs, métriques.
- Sauvegarde chaque soir.
- Après le 17/12 : correctifs seulement.

## 6. Risques du planning

| Risque | Réponse |
|---|---|
| Machine cible indisponible ou trop faible | Mode extractif ; mesurer tôt ; portable de secours |
| Données de la solution inaccessibles | Partir des synthèses et de la collecte terrain ; corpus petit mais propre |
| Quatre moteurs divergents | Dépôt unique et contrat d'API gelé le 4/12 |
| Dérive de périmètre | Un scénario P0 par solution ; le reste va au backlog |
| Fatigue avant le sprint | Prévoir repos, sauvegardes, ne rien changer après le gel |
| Consentements manquants | Les documents sans consentement restent hors de l'index |
