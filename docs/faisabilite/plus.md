# Faisabilité : PLUS

Socle technique de PLUS : application Android, API Express.js, base MongoDB. Communalis lit les données en **lecture seule** ; l'application appelle Communalis via un **relais côté serveur PLUS**, qui garde la clé d'API.

[[toc]]

## Guide culturel

*Cas 1 + 2 · P0 · Faisable au bootcamp*

### Données

| Donnée | Source / détenteur | Format | Dimensionnement | État actuel | Préparation |
|---|---|---|---|---|---|
| Fiches acteurs | MongoDB PLUS, équipe PLUS | JSON (export) | Prévu pour ≤ 5 000 | Publiées ; consentement à vérifier | Champs autorisés : nom, discipline, quartier, description, statut |
| Fiches lieux | MongoDB PLUS | JSON + coordonnées | Prévu pour ≤ 2 000 | Coordonnées parfois absentes | Quartier normalisé ; coordonnées arrondies à ≈ 100 m |
| Événements et expositions | MongoDB PLUS | JSON, dates ISO 8601 | Flux continu | Événements passés mêlés aux futurs | Garder date ≥ aujourd'hui ; réindexation chaque nuit |
| Référentiel des quartiers | À constituer : WoeLab, OpenStreetMap | CSV ou GeoJSON | Quartiers de Lomé | N'existe pas sous forme propre | Table des variantes d'écriture (Bè, Be, Bè-Klikamé) |
| Jeu d'évaluation | Équipe PLUS + 5 utilisateurs | JSONL | 30 questions : 20 avec réponse, 10 sans | À recueillir | Réponse attendue + fiche source pour chaque question |

::: danger Exclu du corpus
Messagerie privée, likes, abonnements, historique de navigation, comptes et données de connexion : rien de ce qui décrit un comportement individuel.
:::

### Outils et architecture

```
MongoDB PLUS ─► Export ─► Transformation ─► Ingestion ─► API Communalis ─► App Android
(lecture seule,  (pymongo,  (fiche → texte +   (manifeste,   (/v1/ask : filtres  (écran « Demander »,
 liste blanche)   chaque     métadonnées)       découpage,    solution, quartier, appel via relais
                  nuit à 2 h)                   index BM25)   seuil, génération)  Express.js)
```

| Outil | Rôle dans le cas | Pourquoi ce choix |
|---|---|---|
| pymongo | Lire les collections autorisées, sans écriture | Pilote officiel, filtre de champs à la requête |
| Relais Express.js (route `/communalis/ask`) | Ajouter la clé d'API côté serveur PLUS | La clé ne quitte jamais le serveur ; limite de débit |
| FastAPI + BM25 + seuil 0,45 | Retrouver les fiches et refuser hors corpus | Déjà dans le dépôt, testé |
| Ollama + qwen2.5:3b-instruct (4 bits) | Rédiger 2 à 4 phrases citées [n] | ≈ 2 Go de RAM ; repli extractif s'il est absent |
| cron + Docker Compose | Export, réindexation, redémarrage | Rien à installer à la main sur la machine |

### Méthodologie

| N° | Étape | Actions | Livrable | Durée |
|---|---|---|---|---|
| 1 | Cadrer les questions | Recueillir 30 vraies questions (équipe + 5 utilisateurs) ; noter la fiche qui y répond ; 10 questions sans réponse dans PLUS | Jeu d'évaluation v0 | 1 j |
| 2 | Obtenir l'export | Accord de l'équipe PLUS ; compte MongoDB en lecture seule ; liste blanche des champs ; premier export | Export JSON daté | 1 j |
| 3 | Transformer | Une fiche = un document ; normaliser le quartier ; écarter non publiés et événements passés ; manifeste | Documents + manifeste | 1,5 j |
| 4 | Indexer et tester la recherche | Ingestion ; Recall@4 sans génération ; comparer BM25 et e5-small sur les 30 questions | Index + mesure | 0,5 j |
| 5 | Configurer la génération | Consigne : réponds seulement avec les passages, cite [n], 120 mots maximum ; repli extractif | Générateur réglé | 1 j |
| 6 | Évaluer et régler | Recall@4, refus, latence ; relecture de 30 réponses par 2 personnes ; ajuster seuil et k | Rapport d'évaluation | 1,5 j |
| 7 | Intégrer | Route relais Express.js ; écran Android ou panneau web ; test de bout en bout ; répétition de démo | Démonstration | 2 j |

**Total : 8,5 jours-personne.** Étapes 2 et 3 sur le chemin critique : elles dépendent de l'équipe PLUS.

### Faisabilité et acceptation

| Dimension | Niveau | Justification |
|---|---|---|
| Données | Moyenne | Fiches existantes, mais export et consentements à obtenir |
| Technique | Élevée | Socle prêt ; nouveau : export, quartiers, relais |
| Ressources | Élevée | CPU suffit ; ≈ 2 Go pour le modèle |
| Délai | Élevée | 8,5 j-p pour 30 j-p disponibles |
| Risque | Faible | Contenus publics, lecture seule |

**Critères d'acceptation (go / no go)**

- Recall@4 ≥ 0,85 sur les 20 questions avec réponse.
- Refus correct ≥ 0,90 sur les 10 sans réponse.
- 100 % des réponses avec au moins une source.
- ≥ 90 % des réponses jugées fidèles par 2 relecteurs.
- Latence p95 < 5 s ; aucune fiche non publiée dans l'index (test automatique).

::: tip Verdict : faisable au bootcamp
**Condition** : export MongoDB et accord de l'équipe PLUS avant le 10 décembre ; sinon, démonstration sur un échantillon étiqueté « démo ».
:::

## Intempéries

*Cas 6 + 9 · P1 · Faisable en pilote*

### Données et outils

| Donnée | Source | Format | État | Préparation |
|---|---|---|---|---|
| Événements | MongoDB PLUS | JSON | Champ « plein air » absent | Ajouter `plein_air` (oui/non) au formulaire |
| Lieux couverts | MongoDB PLUS | JSON + coordonnées | Capacité, accès incomplets | Compléter capacité et couverture pour 30 lieux pilotes |
| Prévisions horaires | API Open-Meteo | JSON horaire, 7 jours | Disponible, sans clé | Probabilité et cumul de pluie, rafales, code météo |
| Seuils d'alerte | Équipe PLUS + organisateurs | YAML versionné | À définir | Atelier d'une heure ; valeurs de départ ci-dessous |
| Archives météo | Open-Meteo historique | JSON | Disponible | 3 mois rejoués pour mesurer les fausses alertes |

**Outils** : httpx (appel de l'API météo, cache local de 6 h) ; moteur de règles en Python, seuils en YAML ; calcul de distance (haversine), puis SpatiaLite ; gabarit de message, SLM seulement pour reformuler ; cron `0 */6 * * *`, plus J-2 et J-1 à 8 h ; notifications : service existant de PLUS (à identifier).

**Seuils de départ (à valider)**

- **Pluie** : probabilité ≥ 60 % et cumul ≥ 5 mm sur le créneau.
- **Vent** : rafales ≥ 50 km/h.
- **Orage** : code météo 95 à 99 (classification OMM).
- **Repli** : lieu couvert à moins de 2 km, capacité ≥ nombre d'inscrits.

On ne construit pas de modèle météo : on lit une prévision existante et on applique des règles claires. Les conditions d'utilisation d'Open-Meteo sont à vérifier pour un usage par HubCity.

### Méthodologie et faisabilité

| N° | Étape | Actions | Livrable | Durée |
|---|---|---|---|---|
| 1 | Compléter les données | Champ `plein_air` ; capacité et couverture de 30 lieux pilotes | Données pilotes | 1 j |
| 2 | Brancher la prévision | Appel API, cache, stockage horaire par événement | Module météo | 1 j |
| 3 | Écrire et rejouer les règles | Seuils YAML ; rejeu sur 3 mois d'archives ; compter alertes et fausses alertes | Rapport de rejeu | 1,5 j |
| 4 | Chercher le repli | Lieux couverts proches, capacité suffisante, triés par distance | Fonction de repli | 1 j |
| 5 | Notifier et tester | Gabarit, plafond de 2 messages par événement, mode simulation | Pilote testable | 1,5 j |

| Données | Technique | Ressources | Délai | Risque | Charge |
|---|---|---|---|---|---|
| Moyenne | Élevée | Élevée | Moyenne | Moyen | 6 j-p |

**Critères d'acceptation** : rejeu : ≥ 80 % des épisodes pluvieux détectés ; ≤ 1 fausse alerte pour 10 événements ; repli proposé dans ≥ 70 % des alertes ; hors ligne : aucune alerte inventée.

**Verdict** : faisable en pilote, après ajout du champ plein air. La méthode clé est le rejeu sur la météo passée, pour savoir avant le lancement combien d'alertes auraient été fausses.

## Assistant des créateurs

*Cas 7, 8 + 12 · P1 · Faisable en pilote*

### Données et outils

| Donnée | Source | État | Préparation |
|---|---|---|---|
| Schéma des fiches | Modèles de l'API PLUS | Existe dans le code | Traduire en schéma JSON : champs, types, obligatoires |
| Fiches exemplaires | Choisies par l'équipe PLUS | À sélectionner | 15 événements + 15 lieux bien rédigés, servant d'exemples |
| Textes libres de test | 5 créateurs volontaires | À recueillir | 20 descriptions brutes + la fiche attendue |
| Disciplines et catégories | Base PLUS | Existe, à nettoyer | Liste fermée pour éviter les catégories inventées |

**Outils** : Ollama, sortie JSON forcée (`format: json`) ; consigne à exemples (few-shot) : 3 fiches ; Pydantic : validation, au plus 2 relances ; nouvelle route `/v1/draft` (brouillon) ; API PLUS : création en statut brouillon.

**Trois fonctions, une même règle : le créateur valide.**

- **Rédiger (cas 12)** : texte libre → fiche structurée ; champs manquants signalés, jamais inventés.
- **Suggérer (cas 7)** : idées tirées des fiches proches (RAG), avec les fiches citées.
- **Annoncer (cas 8)** : message d'annonce et rappels, envoyés après accord.

### Méthodologie et faisabilité

| N° | Étape | Actions | Livrable | Durée |
|---|---|---|---|---|
| 1 | Schéma et exemples | Schéma JSON des fiches ; 30 fiches exemplaires ; liste fermée des catégories | Schéma + exemples | 1,5 j |
| 2 | Extraction | Consigne few-shot ; JSON forcé ; validation ; champs absents laissés vides | Route `/v1/draft` | 2 j |
| 3 | Mesurer champ par champ | 20 textes de test : exactitude date, lieu, tarif, catégorie ; taux de JSON valide | Rapport d'exactitude | 1 j |
| 4 | Suggestions et annonces | RAG sur fiches proches ; gabarits d'annonce et de rappel | Fonctions 7 et 8 | 1 j |
| 5 | Intégrer à l'écran | Bouton « Proposer un brouillon » ; relecture ; publication manuelle | Pilote | 1,5 j |

| Données | Technique | Ressources | Délai | Risque | Charge |
|---|---|---|---|---|---|
| Moyenne | Moyenne | Moyenne | Moyenne | Faible | 7 j-p |

**Critères d'acceptation** : date et lieu exacts dans ≥ 95 % des brouillons ; JSON valide : 100 % après relances ; 0 champ inventé sur les 20 tests ; brouillon en < 20 s ; 0 publication automatique.

**Verdict** : faisable en pilote, à tester sur la machine cible. Générer une fiche complète sur CPU peut prendre 10 à 20 secondes ; le test champ par champ dira si un modèle de 3 milliards de paramètres suffit.

## Histoire des objets

*Cas 3 · P1 · Bloqué par les données · 3 j-p + temps de rédaction des curateurs*

| Rubrique | Contenu |
|---|---|
| Données | Fiches objets : titre, origine, matériau, époque, histoire, source ; rédigées par des connaisseurs (curateurs, artisans) ; pilote : 10 à 30 objets d'une exposition ; images non indexées en v1 |
| Outils | Même noyau RAG, filtre `type = objet` ; gabarit de fiche objet (Markdown + métadonnées) ; option : lecture vocale (synthèse locale) plus tard |
| Méthodologie | 1. Gabarit de fiche validé par un curateur · 2. Rédaction de 10 à 30 fiches pilotes · 3. Indexation et 15 questions de test · 4. Relecture des réponses par le curateur |
| Faisabilité | Données : Faible · Technique : Élevée · Ressources : Élevée · Délai : Moyenne · Risque : Faible |

Techniquement simple : c'est le Guide culturel appliqué à des fiches d'objets. Le blocage est le contenu : sans fiches écrites par des connaisseurs, l'IA n'aurait rien de fiable à raconter.

## Payer en WOE

*Cas 5 de PLUS et Y6 de SysWoe · P1 · Dépend de SysWoe · 3 j-p*

| Rubrique | Contenu |
|---|---|
| Données | Prix en WOE de l'événement (nouveau champ `prix_woe`) ; procédure de paiement SysWoe documentée ; liste des organisateurs acceptant le WOE |
| Outils | RAG : expliquer comment payer ; lien profond vers l'app SysWoe ou QR de l'organisateur ; aucune route de paiement dans Communalis |
| Méthodologie | 1. Ajouter `prix_woe` à la fiche événement · 2. Documenter la procédure avec SysWoe · 3. Bouton « Payer en WOE » qui ouvre SysWoe · 4. Tester le parcours sur 3 événements |
| Faisabilité | Données : Moyenne · Technique : Élevée · Ressources : Élevée · Délai : Moyenne · Risque : Moyen |

Communalis n'encaisse rien : il explique et oriente. La faisabilité dépend de ce que SysWoe expose : un lien profond vers son app ou un QR par organisateur.

## Nouveaux profils

*Cas 4 · Sous conditions · Dépend d'une décision de la communauté PLUS · 2 j-p*

| Rubrique | Contenu |
|---|---|
| Données | Fiches acteurs publiées : discipline, quartier ; accord explicite pour figurer dans l'annuaire ; liste des disciplines validée par la communauté |
| Outils | Recherche par facettes (discipline, quartier) + RAG ; aucun modèle de recommandation ; ordre alphabétique ou aléatoire, jamais la popularité |
| Méthodologie | 1. Consulter la communauté PLUS · 2. Si accord : ajouter l'option « apparaître dans l'annuaire » · 3. Requêtes du type « qui fait de la poterie à Bè ? » · 4. Bilan après un mois |
| Faisabilité | Données : Moyenne · Technique : Élevée · Ressources : Élevée · Délai : Élevée · Risque : Moyen |

Techniquement trivial, éthiquement sensible : la version proposée est un annuaire consulté à la demande, avec accord des acteurs.

## Idées rentables

*Cas 10 · P2 · Bloqué par les données · 8 j-p, après 6 mois de collecte*

| Rubrique | Contenu |
|---|---|
| Données | Participation aux événements, agrégée par mois et par type ; revenus déclarés volontairement, agrégés ; données de population par quartier (INSEED) ; la plupart n'existent pas encore |
| Outils | pandas ou DuckDB : analyse descriptive ; tableau de bord local ; SLM pour rédiger une synthèse sourcée |
| Méthodologie | 1. Définir les indicateurs avec les créateurs · 2. Collecter 6 mois de participation agrégée · 3. Analyse exploratoire : ce qui marche, où, quand · 4. Idées présentées avec leurs chiffres, jamais en classement de personnes |
| Faisabilité | Données : Faible · Technique : Moyenne · Ressources : Élevée · Délai : Faible · Risque : Moyen |

Sans données de fréquentation et de revenus, toute idée serait une opinion de modèle. La première étape est donc la collecte.

## Contrôle des usages

*Cas 11 · Sous conditions · Dépend d'une décision · 3 j-p*

| Rubrique | Contenu |
|---|---|
| Données | Charte et règles de PLUS ; contenus publics déjà signalés par des pairs ; décisions passées des modérateurs, anonymisées |
| Outils | RAG sur la charte : quel article s'applique ? ; écran d'aide au modérateur pair ; journal des consultations ; aucun classifieur automatique |
| Méthodologie | 1. Consulter la communauté et les modérateurs · 2. Si accord : indexer la charte article par article · 3. Pour un signalement, afficher les articles pertinents · 4. Le modérateur décide ; bilan mensuel |
| Faisabilité | Données : Moyenne · Technique : Élevée · Ressources : Élevée · Délai : Élevée · Risque : **Élevé** |

La version automatique est exclue : PLUS fonde sa modération sur les pairs. Le risque reste élevé, car une suggestion peut orienter une décision : d'où la consultation préalable.
