# 07 — Modèles et entraînement

## 1. Position de principe

**[Recommandation]** Pour le bootcamp, **on n'entraîne pas de modèle de langage**. On construit un système RAG autour d'un modèle existant (ou sans modèle génératif), et on prépare le terrain pour un entraînement futur en collectant des données propres. Raisons :

- Quelques pages de synthèses ne suffisent pas à entraîner ni même à affiner un modèle de façon utile. Un fine-tuning sur si peu de texte mémorise sans généraliser et dégrade la fiabilité.
- Pas de GPU garanti (doc 02).
- Le RAG offre ce que le programme exige : **réponses citées, corpus traçable, retrait possible d'un document** (impossible une fois la connaissance « gravée » dans les poids d'un modèle).
- Le risque principal est l'hallucination ; le RAG la limite, le fine-tuning la masque.

Le « SLM » de la vision (petit modèle nourri de données locales) est donc traité comme une **trajectoire** : RAG maintenant, adaptation légère plus tard, quand les données le permettent (section 5).

## 2. Les modèles du système

| Rôle | Choix pour le bootcamp | Alternatives | Entraînement |
|---|---|---|---|
| **Recherche lexicale** | BM25 maison (`retriever.py`) | Tantivy, SQLite FTS5 | Aucun |
| **Embeddings (recherche dense)** | Modèle multilingue léger, ex. `intfloat/multilingual-e5-small`, optionnel | `bge-m3` (plus lourd, meilleur) | Aucun (pré-entraîné) |
| **Génération** | Extractive par défaut ; SLM local optionnel | Famille Qwen 2.5 (1,5–3 B), Llama 3.x (1–3 B), Gemma | Aucun |
| **Reranking** (P1) | Cross-encoder multilingue léger | — | Aucun |
| **Traduction** (P1) | Modèle de traduction multilingue ouvert à évaluer pour français ↔ éwé | Dictionnaire éwé–français numérisé de la communauté | Éventuel affinage plus tard |
| **Prévision SCoPE** (P1) | Modèles classiques (régression, gradient boosting) sur séries de remplissage | Prophet, modèles simples de saisonnalité | **Oui, léger**, sur données réelles de capteurs |
| **Détection d'anomalies capteurs** (P1) | Règles + z-score robuste, puis isolation forest | — | Oui, léger |

Les noms et tailles de modèles évoluent vite : **vérifier la disponibilité, la licence et les performances au moment du choix**, et mesurer sur nos propres questions (section 4).

## 3. Comment choisir un modèle (méthode)

1. **Contrainte matérielle d'abord** : mesurer RAM, CPU, latence sur la machine cible avec 2–3 modèles candidats.
2. **Licence** : doit permettre un usage et un hébergement locaux par la communauté.
3. **Langue** : tester sur 20 questions réelles en français simple (et, plus tard, en éwé).
4. **Fidélité aux sources** : compter les réponses qui ajoutent des faits absents des extraits (hallucinations) sur le jeu d'évaluation.
5. **Choix** : le plus petit modèle qui passe les critères de fidélité et de latence. Le plus grand n'est pas le meilleur ici.

Règle de repli : si aucun modèle ne passe, **rester en extractif**. C'est un résultat acceptable et honnête.

## 4. Évaluer avant d'entraîner

| Mesure | Comment | Seuil visé |
|---|---|---|
| Recall@k de la bonne source | Jeu de questions avec document attendu (`data/eval/`) | ≥ 85 % à k = 4 |
| Refus correct hors corpus | Questions sans réponse dans le corpus | ≥ 90 % |
| Fidélité (groundedness) | Relecture humaine d'un échantillon : chaque affirmation est-elle dans les sources ? | ≥ 95 % |
| Latence | Mesure sur la machine cible | < 5 s (SLM), < 0,5 s (extractif) |
| Utilité perçue | 5–10 habitants testent (11 et 19 décembre) | Retour qualitatif |

Un modèle (ou un réglage) n'est adopté que s'il **améliore ces mesures** sur nos questions réelles.

## 5. Quand et comment entraîner (trajectoire)

### Niveau 0 — maintenant : aucun entraînement
RAG + extractif. Le travail porte sur le corpus, le découpage, le seuil, l'évaluation.

### Niveau 1 — après le bootcamp : adapter la recherche
Si le Recall@k plafonne, **affiner le modèle d'embeddings** sur des paires (question, passage) issues de questions réelles d'habitants : quelques centaines de paires suffisent pour des gains notables, sans GPU lourd.

### Niveau 2 — adapter le style et la tâche du SLM (LoRA / QLoRA)
- **Condition** : disposer de l'ordre de **plusieurs centaines à quelques milliers d'exemples** (question, contexte, réponse citée) **validés par des humains**, issus de l'usage réel.
- **Objectif** : ton, vocabulaire local, format de citation, refus — **pas** l'injection de faits (les faits restent dans le corpus).
- **Moyen** : adaptateurs LoRA sur un SLM 1–3 B ; GPU modeste ou calcul fourni par un partenaire sur **nos modèles et nos données**, sans exposer le corpus.
- **Garde-fou** : le modèle affiné doit battre le modèle de base sur le jeu d'évaluation, sinon il n'est pas retenu.

### Niveau 3 — pré-entraînement continu sur textes locaux (vision SLM)
Seulement avec un **corpus de grande taille** (collecté sur la durée, pas au bootcamp) et un cadre de calcul sérieux. À ne considérer que si les niveaux 1–2 sont épuisés. C'est le sens de la piste « Communalis : un SLM ? » : la réponse dépend de la **quantité de textes locaux gouvernés** accumulés.

### Modèles prédictifs (SCoPE, Kiosk)
- **Prérequis** : historique réel. Les kits connectés de seconde génération sont en R&D ; il faut d'abord **collecter** (6–8 semaines de relevés pour un début de saisonnalité).
- **Premiers modèles** : moyenne mobile / saisonnalité hebdomadaire comme base ; régression sur le taux de remplissage (jour de la semaine, type d'utilisateur, nombre de personnes du foyer) ; comparaison à la base simple avant tout modèle complexe.
- **Évaluation** : erreur absolue du délai avant remplissage ; gain en nombre de tournées évitées.

## 6. Jeux de données à construire pour entraîner plus tard

À partir de maintenant, **chaque interaction de test** peut produire un exemple de qualité, à condition d'avoir le consentement :

| Jeu | Contenu | Pourquoi |
|---|---|---|
| Questions réelles | Questions d'habitants, anonymisées | Évaluation, puis entraînement d'embeddings |
| Réponses de référence | Réponse idéale rédigée et validée + source | Évaluation, puis LoRA |
| Refus annotés | Questions sans réponse + réponse de refus attendue | Calibrer le seuil |
| Glossaire local | Termes, expressions, éwé/français | Normalisation, traduction |
| Relevés capteurs étiquetés | Séries + incidents connus | Anomalies, prévisions |

Chaque exemple garde son `doc_id` source et son consentement. **Aucun contenu de messagerie privée ni donnée personnelle** n'entre dans ces jeux.

## 7. Risques propres à l'entraînement

| Risque | Parade |
|---|---|
| Mémorisation de données personnelles | Pas de données personnelles dans les jeux d'entraînement ; anonymisation |
| Biais : un quartier ou une langue sur-représentés | Équilibrer le corpus par zone et par solution ; mesurer par segment |
| Perte de la possibilité de « retirer » un savoir | Garder les faits dans le corpus (RAG), pas dans les poids |
| Dépendance à un fournisseur de calcul | Modèles, poids et données restent chez nous ; calcul interchangeable |
| Coût énergétique | Préférer petits modèles, quantification, entraînement ponctuel |
