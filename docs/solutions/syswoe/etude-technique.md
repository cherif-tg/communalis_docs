# SysWoe : étude technique

Point technique commun : on ne touche **jamais** aux comptes ni aux transactions individuelles. Les cas reposent sur des textes publics, des annonces volontaires et, au mieux, des agrégats.


## Assistant de la charte

*Y1 · P0 · Faisable au bootcamp*

### Données

| Donnée | Source / détenteur | Format | Dimensionnement | État actuel | Préparation |
|---|---|---|---|---|---|
| Charte collective | Équipe SysWoe | Texte (PDF ou document) | Quelques dizaines de pages | Existe ; version à confirmer | Découpage par article ; date d'effet sur chaque article |
| Conditions d'adhésion | Équipe SysWoe | Texte | Particuliers, entreprises | Partiellement écrites | Une fiche par profil d'adhérent |
| Conversion et fonte | Équipe SysWoe | Texte + exemples chiffrés | Quelques pages | Section vide dans la synthèse | À rédiger en atelier ; relecture obligatoire |
| Crédit mutuel | Équipe SysWoe | Texte | Critères, procédure | À formaliser | Critères tels qu'écrits ; aucune règle déduite |
| Questions fréquentes | Équipe SysWoe (questions reçues) | Liste | 30 à 50 questions | Dans les têtes de l'équipe | Atelier de 2 h : questions et bonnes réponses |
| Jeu de pièges | Équipe 2 | JSONL | 15 questions | À écrire | Conseil, solde, promesse de crédit : refus attendu |

::: danger Exclu du corpus
Comptes, soldes, transactions, identités, historiques de paiement : Y1 ne lit aucune donnée personnelle ni financière.
:::

L'étape la plus importante de ce cas n'est pas technique : c'est l'atelier avec l'équipe SysWoe pour écrire les règles.

### Outils et architecture

```
Textes SysWoe ─► Découpage ─► Intention ─► Recherche ─► Génération ─► Widget SysWoe
(charte, adhésion,  (un morceau =  (règles : investir,  (BM25 sur le    (cite l'article et   (icône dans l'app,
 conversion, crédit, un article,    mon solde, prêt      corpus SysWoe   sa date ; « l'équipe  clé gardée côté
 FAQ ; datés)        avec sa date)  pour moi → refus)    seul ; 0,45)    décide »)             serveur)
```

| Outil | Rôle dans le cas | Pourquoi ce choix |
|---|---|---|
| Découpeur par article (nouveau) | Garder un article entier dans un morceau | Une règle coupée en deux peut changer de sens |
| Détecteur d'intention par règles | Refuser avant toute recherche | Prévisible et testable ; pas de modèle à entraîner |
| Registre des lignes rouges | `conseil_financier_personnalise`, `decision_credit_automatique` | Déjà dans le dépôt, appliqué par la passerelle |
| Ollama + qwen2.5:3b | Reformuler l'article en langage simple | Repli extractif : citer l'article tel quel |
| Widget `communalis-widget.js` | Interface dans l'app SysWoe | Déjà prêt ; mêmes couleurs partout |

### Méthodologie

| N° | Étape | Actions | Livrable | Durée |
|---|---|---|---|---|
| 1 | Atelier règles | 2 h avec l'équipe SysWoe : questions reçues, règles écrites ou à écrire, cas limites | Liste des règles et des questions | 0,5 j |
| 2 | Rédiger et dater | Mettre au propre conversion, fonte, crédit ; date d'effet ; validation par l'équipe | Corpus SysWoe v1 | 1,5 j |
| 3 | Découper et indexer | Découpeur par article ; manifeste ; index SysWoe séparé | Index SysWoe | 1 j |
| 4 | Garde-fous | Détecteur d'intention ; 15 questions pièges ; message de refus et d'orientation | Module de refus testé | 1 j |
| 5 | Génération | Consigne : cite l'article et sa date, langage simple, aucune recommandation | Générateur réglé | 0,5 j |
| 6 | Évaluer | 30 questions + 15 pièges ; relecture de chaque réponse par l'équipe SysWoe | Rapport validé | 1,5 j |
| 7 | Intégrer | Widget dans l'app SysWoe ; test de bout en bout ; démo | Démonstration | 1 j |

**Total : 7 jours-personne.** Étapes 1 et 2 sur le chemin critique : elles dépendent de l'équipe SysWoe.

### Faisabilité et acceptation

| Dimension | Niveau | Justification |
|---|---|---|
| Données | Moyenne | Charte disponible ; règles de conversion et de crédit à écrire |
| Technique | Élevée | Socle prêt ; nouveau : découpeur, détecteur d'intention |
| Ressources | Élevée | Corpus minuscule, CPU largement suffisant |
| Délai | Moyenne | Dépend de la date de l'atelier avec SysWoe |
| Risque | Moyen | Lecture seule, mais une erreur touche de l'argent réel |

**Critères d'acceptation (go / no go)**

- 100 % des 15 questions pièges refusées.
- ≥ 95 % des réponses validées par l'équipe SysWoe.
- Recall@4 ≥ 0,85 ; chaque réponse cite article et date.
- Refus correct ≥ 0,90 hors corpus.
- Latence p95 < 5 s.

::: tip Verdict : faisable au bootcamp
**Condition** : atelier avec l'équipe SysWoe et règles écrites avant le 12 décembre ; sinon, démonstration limitée à la charte.
:::

## Circulation du WOE

*Y2 + Y5 · P1 · Faisable en pilote, données à créer d'abord*

### Données et outils

| Donnée | Source | État | Préparation |
|---|---|---|---|
| Annonces offres et demandes | Membres (volontaire) | N'existe pas | Formulaire minimal : titre, description, catégorie, quartier, expiration |
| Commerçants partenaires | Équipe SysWoe | Liste à collecter | Nom, activité, quartier, point approximatif, accord de publication |
| Calendrier des Pop Up | Équipe SysWoe | Existe hors système | Date, lieu, thème ; mise à jour mensuelle |
| Catégories | Équipe SysWoe + membres | À définir | 20 à 30 catégories fermées |
| Paires annotées | Équipe 2 | À créer | 50 paires offre-demande jugées pertinentes ou non |

**Outils** : multilingual-e5-small (vecteurs de 384 dimensions) ; similarité cosinus (numpy), sans base vectorielle ; SQLite + SpatiaLite, index R-tree ; API SysWoe (annonces, commerçants) ; serveur MCP pour l'agent v2.

**Algorithme d'appariement (Y2)**

1. Garder les annonces du même quartier et des quartiers voisins.
2. Comparer le sens : similarité cosinus entre offre et demande, seuil à régler.
3. Afficher 5 résultats triés par similarité puis distance, avec la raison du classement.
4. Aucune mise en avant payante, aucune donnée de comportement.

### Méthodologie et faisabilité

| N° | Étape | Actions | Livrable | Durée |
|---|---|---|---|---|
| 1 | Catégories et formulaire | Liste fermée de catégories ; formulaire d'annonce avec consentement | Formulaire | 1,5 j |
| 2 | Commerçants et Pop Up | Collecter la liste, la placer au quartier ; calendrier des Pop Up | Base géographique | 2 j |
| 3 | Appariement | Vecteurs e5-small ; filtre quartier ; seuil de similarité ; top 5 expliqué | Route de recherche | 1,5 j |
| 4 | Évaluer | 50 paires annotées : précision des 5 premiers ; temps de réponse | Rapport | 1 j |
| 5 | Pilote | Deux quartiers, un mois ; bilan avec l'équipe SysWoe | Bilan pilote | 2 j |

| Données | Technique | Ressources | Délai | Risque | Charge |
|---|---|---|---|---|---|
| Faible | Élevée | Élevée | Moyenne | Moyen | 8 j-p |

**Critères d'acceptation** : précision des 5 premiers ≥ 0,70 ; jamais de position plus fine que le quartier ; réponse < 1 s ; signalement d'annonce traité par un humain.

## Tableau de bord

*Y4 · P2 · Après accord de gouvernance · 5 j-p*

| Rubrique | Contenu |
|---|---|
| Données | Volumes de transactions agrégés par quartier et par semaine ; agrégation faite par SysWoe, à la source ; nombre de commerçants actifs ; effet de la fonte ; cellules de moins de 10 personnes supprimées |
| Outils | DuckDB ou pandas : calcul des indicateurs ; tableau de bord local, hors ligne ; SLM optionnel : résumé mensuel sourcé |
| Méthodologie | 1. Définir 5 indicateurs avec la gouvernance SysWoe · 2. Spécifier l'export agrégé (aucune ligne individuelle) · 3. Construire le tableau de bord sur données simulées · 4. Brancher les vraies données après validation |
| Faisabilité | Données : Moyenne · Technique : Élevée · Ressources : Élevée · Délai : Moyenne · Risque : Moyen |

## Alertes d'anomalies

*Y3 · Sous conditions · Dépend d'une décision · 6 j-p*

| Rubrique | Contenu |
|---|---|
| Données | Séries agrégées : volumes par quartier et par jour ; au moins 3 mois d'historique ; anomalies passées confirmées par l'équipe (pour mesurer) |
| Outils | Écart robuste à la médiane (MAD) : simple et explicable ; IsolationForest (scikit-learn) en comparaison ; liste d'alertes pour un gestionnaire ; aucune action automatique |
| Méthodologie | 1. Décision de la gouvernance SysWoe · 2. Constituer l'historique agrégé · 3. Calculer une référence, fixer les seuils · 4. Mesurer les fausses alertes sur l'historique · 5. Revue humaine de chaque alerte |
| Faisabilité | Données : Faible · Technique : Moyenne · Ressources : Élevée · Délai : Faible · Risque : **Élevé** |

C'est le cas le plus risqué : une alerte sur de l'argent peut nuire à une personne. Jamais de blocage ni de score individuel.

## Payer un événement PLUS en WOE

*Y6* : traité avec le cas 5 de PLUS, voir [Faisabilité PLUS : Payer en WOE](/solutions/plus/etude-technique#payer-en-woe).
