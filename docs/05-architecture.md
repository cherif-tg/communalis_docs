# 05 — Architecture de Communalis

## 1. Principes directeurs

1. **Un service, pas une application** : Communalis expose une API ; les solutions l'appellent.
2. **Local d'abord** : tout doit tourner sur une machine du WoeLab, sans Internet (ADR 0002).
3. **Connaissance avant modèle** : la valeur est dans le corpus gouverné, pas dans le modèle (ADR 0001).
4. **Dégradation gracieuse** : si le LLM est absent, on répond en mode extractif ; si le retriever dense est absent, on utilise le lexical.
5. **Une réponse = des sources** : aucune réponse sans extraits traçables, ou un refus.
6. **Modulaire et remplaçable** : chaque brique est derrière une interface simple (retriever, générateur, connecteur).

## 2. Vue d'ensemble

```
   Solutions HubCity (clients)                         Machine du WoeLab (locale)
 ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐      ┌─────────────────────────────────────────────┐
 │  PLUS  │ │ SCoPE  │ │SysWoe  │ │ Kiosk  │      │                COMMUNALIS CORE              │
 └───┬────┘ └───┬────┘ └───┬────┘ └───┬────┘      │                                             │
     │ REST /v1  │ clé d'API par solution          │  ┌───────────────────────────────────────┐  │
     └──────────┴───────┬──┴──────────┘            │  │ 1. PASSERELLE API                     │  │
                        ▼                          │  │ auth · validation · limites · audit   │  │
              ┌───────────────────┐                │  └───────────────┬───────────────────────┘  │
              │  Interface Web /  │◄──────────────►│                  ▼                          │
              │  mobile Communalis│                │  ┌───────────────────────────────────────┐  │
              └───────────────────┘                │  │ 2. ORCHESTRATEUR                      │  │
                                                   │  │ périmètre (solution/zone/langue) →    │  │
                                                   │  │ routage : documents | données | monde │  │
                                                   │  └──────┬─────────────┬─────────────┬────┘  │
                                                   │         ▼             ▼             ▼       │
                                                   │  ┌───────────┐ ┌───────────┐ ┌───────────┐  │
                                                   │  │ 3a. RAG   │ │ 3b. OUTILS│ │ 3c. MONDE │  │
                                                   │  │ lexical + │ │ données   │ │ RÉEL (IoT)│  │
                                                   │  │ dense +   │ │ structurées│ │ capteurs  │  │
                                                   │  │ filtres   │ │ (lecture) │ │ résumés   │  │
                                                   │  └─────┬─────┘ └─────┬─────┘ └─────┬─────┘  │
                                                   │        └───────┬─────┴─────────────┘        │
                                                   │                ▼                            │
                                                   │  ┌───────────────────────────────────────┐  │
                                                   │  │ 4. GÉNÉRATION                         │  │
                                                   │  │ extractive (défaut) | SLM local       │  │
                                                   │  │ prompt strict · citations · refus     │  │
                                                   │  └───────────────────────────────────────┘  │
                                                   │                                             │
                                                   │  ┌───────────────────────────────────────┐  │
                                                   │  │ 5. SOCLE DE CONNAISSANCES GOUVERNÉ    │  │
                                                   │  │ manifeste · consentements · chunks    │  │
                                                   │  │ index · séries temporelles            │  │
                                                   │  └───────────────────────────────────────┘  │
                                                   └──────────────────▲──────────────────────────┘
                                                                      │ MQTT / radio (LoRa)
                                                      Capteurs : kits connectés SCoPE → passerelle WoeLab
```

## 3. Les couches

### 3.1 Passerelle API (`src/communalis/api`)
- Une seule entrée : `POST /v1/ask`, plus `GET /v1/solutions` et `GET /health`.
- **Authentification par clé d'API par solution** ; la clé détermine la solution appelante, donc son périmètre. Une solution ne peut pas se faire passer pour une autre (HTTP 403).
- **Audit sans contenu** : on journalise l'empreinte de la question, la solution, le nombre de sources. Jamais le texte (ADR 0005).
- Évolutions : limitation de débit, mise en file d'attente, version `v2`.

### 3.2 Orchestrateur (`src/communalis/engine/pipeline.py`)
Décide **quoi interroger** selon le périmètre et la question.

| Entrée | Décision |
|---|---|
| `scope = solution` | Corpus de la solution + socle HubCity |
| `scope = ecosystem` | Tous les corpus (requêtes transversales T2) |
| `zone` | Filtre territorial (géo-RAG simple, T3) |
| Document « sensible » | Jamais renvoyé |
| Question de type « état en temps réel » (futur) | Route vers les outils / capteurs, pas le corpus |

### 3.3 Trois sources de connaissance
- **3a. RAG documentaire** — le cœur du prototype. Corpus découpé en chunks avec métadonnées (solution, zone, licence, sensibilité). Retriever lexical BM25 par défaut, dense en option ; fusion possible (recherche hybride, doc 09).
- **3b. Outils de données structurées** — requêtes en **lecture seule**, prédéfinies (ex. « outils disponibles à tel conteneur »). Pas de SQL généré librement par le modèle (risque et fiabilité). Phase P1.
- **3c. Monde réel (IoT)** — les relevés de capteurs sont **résumés** (min, max, moyenne, anomalies sur une fenêtre) et fournis comme contexte étiqueté « donnée de capteur du … à … ». Le modèle ne lit jamais des flux bruts. Phase P1 ; démonstration avec données simulées.

### 3.4 Génération
- **Extractive (défaut)** : phrases les plus pertinentes des sources, avec renvois [1], [2]. Zéro hallucination, zéro dépendance, latence nulle.
- **SLM local (option)** : Ollama / llama.cpp, prompt strict (« uniquement à partir des extraits »), température basse, **repli automatique vers l'extractif** si le modèle est indisponible.
- Dans les deux cas : un **seuil de pertinence** produit un refus explicite si rien de suffisamment proche n'est trouvé.

### 3.5 Socle de connaissances gouverné
Voir doc 06. Zones : `raw/` (intouchable) → `interim/` → `processed/` (chunks JSONL) → `index/` (reconstructible). Manifeste et consentements sont la source de vérité.

## 4. Flux d'une requête

```
1. PLUS envoie :  POST /v1/ask  { "question": "...", "zone": "Lomé", "k": 4 }   + X-API-Key
2. Passerelle  :  valide, identifie « plus », journalise l'empreinte
3. Orchestrat. :  périmètre = corpus PLUS + HubCity, hors documents sensibles
4. Retriever   :  top-k des chunks, score de couverture des termes de la question
5. Seuil       :  score < 0,45 → refus explicite (answerable=false)
6. Générateur  :  réponse à partir des seuls extraits, avec [1] [2]
7. Réponse     :  { answer, answerable, sources[doc, licence, extrait, score], trace_id }
```

## 5. Contrat d'API (v1)

Défini dans `src/communalis/schemas.py` et documenté automatiquement sur `/docs`.

```json
// Requête
{ "question": "Comment fonctionne EcoBeep ?", "solution": "scope",
  "scope": "solution", "zone": "Lomé", "language": "fr", "k": 4 }

// Réponse
{ "answer": "Quand le kit est plein, l'utilisateur bipe SCoPE… [1]",
  "answerable": true,
  "sources": [{ "ref": 1, "doc_id": "scope-resume-0001", "title": "…", "solution": "scope",
                "source": "…", "license": "usage-interne-bootcamp", "score": 0.594, "extract": "…" }],
  "retriever": "lexical-bm25", "generator": "extractive", "trace_id": "9f2c…" }
```

Règles de compatibilité : on **ajoute** des champs sans en retirer ; tout changement cassant passe en `/v2`.

## 6. Registre des solutions (capability manifest)

`src/communalis/connectors/registry.py` déclare, pour chaque solution : ses **capacités**, les **données** qu'elle apporte et ses **lignes rouges**. Exemples : PLUS interdit `profilage_utilisateur` et `moderation_automatique_opaque` ; SysWoe interdit `decision_credit_automatique`. Ce registre est lu par l'orchestrateur et affiché par `/v1/solutions` : **la gouvernance est du code relu en revue**, pas un document oublié.

## 7. Qualités attendues et comment on les obtient

| Qualité | Cible | Moyen |
|---|---|---|
| Fiabilité | 100 % des réponses sourcées ou refusées | Générateur contraint, seuil, tests de refus |
| Latence | < 5 s sur la machine cible (extractif < 0,1 s) | Index en mémoire, SLM quantifié |
| Portabilité | Installation reproductible sur machine vierge | `pyproject`, Docker, kit hors ligne |
| Vie privée | Aucun contenu utilisateur journalisé | Audit par empreinte |
| Maintenabilité | Un nouveau connecteur en une journée | Interfaces simples, registre déclaratif |
| Frugalité | Tourne sur CPU, quelques Go de RAM | Retriever lexical, modèles 1–4 B quantifiés |

## 8. Ce qui est volontairement absent

- Pas de base vectorielle distribuée, pas de Kubernetes, pas de file de messages : démesuré pour la cible ; à reconsidérer si l'usage l'exige.
- Pas d'agent autonome qui agirait dans les plateformes (niveau « opérationnel », trop risqué à ce stade).
- Pas de SQL généré par le modèle sur les bases des solutions.
- Pas d'appel à une API de modèle distante : si un partenaire fournit du calcul (Amini, AISCA), il hébergera des **modèles que nous contrôlons**, pas un service opaque.

## 9. Trajectoire d'évolution

| Phase | Ajout | Condition |
|---|---|---|
| **v0.1 (bootcamp)** | RAG lexical + extractif, API v1, manifeste, évaluation | — |
| **v0.2** | SLM local, retriever dense, filtre territorial | Machine cible mesurée |
| **v0.3** | Outils de lecture sur données structurées, résumés de capteurs | Accès aux bases validé |
| **v0.4** | Multilingue (éwé), voix | Corpus et validation par des locuteurs |
| **v1.0** | Prévisions (SCoPE, Kiosk), tableau de bord territorial | Données réelles accumulées |
