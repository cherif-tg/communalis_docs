# Fiche — Collecte et stockage des données pour répondre aux besoins de la solution

> **Bootcamp Communalis · 1–22 déc. 2026 · WoeLab, Lomé**
> **Objectif de la fiche** : savoir **quoi collecter, comment, sous quelle forme, où le stocker et comment le rendre traçable**, pour que le moteur IA (RAG / analyse / IoT) puisse réellement servir la solution (SysWoe, SCoPE, Kiosk Collectif ou PLUS).
> **Principe directeur** : *on ne collecte pas « des données », on collecte ce qui permet de répondre à un scénario d'usage précis.*

---

## 1. La règle de départ : partir du besoin, pas des données

Avant toute collecte, remplir ce tableau (à faire le 03–04/12, avec l'équipe) :

| Question | Réponse à documenter |
|---|---|
| Quel est le **scénario d'usage prioritaire** ? | « Un [utilisateur] veut [action] afin de [bénéfice] » |
| Quelles **questions** les utilisateurs poseront-ils ? (10 à 30 exemples réels) | Liste → deviendra le jeu d'évaluation |
| Quelles **connaissances** permettent d'y répondre ? | Documents, tableaux, savoirs oraux, capteurs, historiques |
| Ces connaissances **existent-elles déjà** ? où ? sous quel format ? | Inventaire (audit technique du 03/12) |
| Qui en est **propriétaire** et qui peut **autoriser** leur usage ? | Nom, rôle, accord |
| Quelles données sont **sensibles** ? | Personnelles, géolocalisées, savoirs communautaires |
| Quelle **langue** ? | FR, Éwé, Kabiyè, mélange |
| Quelle **fraîcheur** est nécessaire ? | Statique / mise à jour mensuelle / temps réel |
| Quel **volume** réaliste en 2 semaines ? | Nb documents, lignes, capteurs |

**Test de pertinence d'une donnée** — la garder seulement si elle répond oui à au moins une de ces questions :
1. Aide-t-elle à répondre à une des questions types du scénario ?
2. Est-elle nécessaire pour évaluer le système ?
3. Est-elle nécessaire pour la traçabilité (provenance, licence) ?

Sinon → ne pas la collecter (principe de **minimisation**).

---

## 2. Typologie des données à prévoir

| Famille | Exemples (à adapter à la solution) | Format de collecte | Format de stockage cible | Usage IA |
|---|---|---|---|---|
| **Documents textuels** | Guides, manuels, comptes rendus, règlements, fiches pratiques | PDF, DOCX, pages web, notes | Texte nettoyé + métadonnées (JSONL) | RAG |
| **Savoirs oraux / communautaires** | Entretiens, pratiques artisanales, recettes, savoir-faire | Notes, enregistrements audio, transcriptions | Transcription texte + fiche de consentement | RAG, SLM |
| **Données structurées** | Inventaires, stocks, membres, transactions, catalogues | CSV, Excel, tables d'une appli | Tables (SQLite/PostgreSQL) ou Parquet | Analyse, prédiction, requêtes |
| **Données de plateforme** | Exports/API des solutions HubCity | JSON, API REST, dump SQL | JSON/Parquet + schéma | Intégration, contexte |
| **Données capteurs (IoT)** | Température, humidité, bruit, mouvements | MQTT, CSV de capteurs | Séries temporelles (SQLite/TimescaleDB/InfluxDB) | Géo-RAG, détection d'anomalies |
| **Images / vidéo** | Photos d'ateliers, outils, cultures, objets | JPG/PNG, flux caméra | Fichiers + CSV d'annotations | Vision par ordinateur |
| **Données géographiques** | Quartiers, points d'intérêt, lieux | GeoJSON, coordonnées GPS, CSV | GeoJSON / colonnes `lat`,`lon`,`zone` | Géo-RAG |
| **Langues locales** | Lexiques, expressions, phrases parallèles FR↔Éwé/Kabiyè | TSV, CSV, JSONL | Paires alignées + dialecte/orthographe | Traduction, normalisation |
| **Retours utilisateurs** | Questions posées, avis, tests avec habitants | Formulaire, observation | Table `feedback` | Évaluation, amélioration |

---

## 3. Protocole de collecte (étape par étape)

### 3.1 Avant de collecter
1. **Identifier la source** : qui détient la donnée ? (équipe WoeLab, habitant, artisan, solution HubCity, site public)
2. **Obtenir l'autorisation** : verbale **tracée** ou écrite. Noter la **finalité** (« pour alimenter l'assistant de la solution X pendant le bootcamp »).
3. **Définir la licence / condition d'usage** : *public*, *usage interne WoeLab*, *CC-BY*, *accord spécifique*, *non réutilisable*.
4. **Définir le niveau de sensibilité** : `public` / `interne` / `sensible` (voir §8).
5. **Choisir l'identifiant** : `doc_id` unique et stable (ex. `syswoe-doc-0012`).

### 3.2 Pendant la collecte
- **Copier la source brute telle quelle** dans `data/raw/` (ne jamais modifier l'original).
- **Remplir immédiatement la ligne du manifeste** (`data/manifest.jsonl`) — pas « plus tard ».
- Pour les **entretiens / savoirs oraux** : noter date, lieu, personne (ou pseudonyme), langue, consentement, résumé en 2 lignes.
- Pour les **tableaux / exports** : conserver les en-têtes d'origine + un **dictionnaire de données** (colonne → sens → unité).
- Pour les **capteurs** : noter modèle, emplacement, unité, fréquence d'échantillonnage, date d'installation, calibration.
- Pour les **photos** : date, lieu, ce que montre la photo, autorisation de publication.

### 3.3 Après la collecte (le jour même)
- Calculer le **hash SHA-256** du fichier brut.
- Vérifier que le fichier **s'ouvre** et que le texte est **extractible** (sinon OCR).
- Écrire **3 lignes de description** dans le manifeste (`description`).
- Faire **une sauvegarde** (voir §9).

---

## 4. Collecte par type de source (bonnes pratiques)

### Documents (PDF, Word, pages web)
- Préférer les **PDF textuels** (non scannés). Si scanné → OCR (Tesseract/PaddleOCR) puis **relecture d'échantillon**.
- Conserver la **structure** : titres, sections, numéros de page (utile pour les citations).
- Pour une page web : sauvegarder l'**URL**, la **date de consultation** et le texte extrait (les pages changent).
- Ne pas copier-coller du contenu sans source : toute information doit pouvoir être **citée**.

### Savoirs oraux et entretiens
- Obtenir le **consentement explicite** (enregistrement + usage + durée de conservation).
- Transcrire (manuel ou ASR, puis **relecture humaine**), garder l'**audio** séparément avec la même `doc_id`.
- Noter la **langue** et les **termes locaux** (créer un mini-glossaire).
- Segmenter par **thème** (une pratique, une recette, une règle = une unité de connaissance).

### Données structurées
- Une **ligne = une entité** (un produit, un membre, une transaction).
- Colonnes **typées** (date ISO `YYYY-MM-DD`, nombres sans espaces, unités explicites).
- Pas de cellules fusionnées, pas de commentaires dans les cellules, un **seul tableau par feuille**.
- Gérer les **valeurs manquantes** (`null` explicite, pas `0` ni `-`).
- Ajouter un **identifiant stable** et des champs `created_at` / `updated_at`.

### Capteurs / IoT
- Format minimal d'un relevé : `sensor_id`, `timestamp` (UTC, ISO 8601), `metric`, `value`, `unit`, `zone`, `quality_flag`.
- Fréquence adaptée au besoin (1 min pour de la température suffit rarement à être utile en entier ; **agréger** en 5–15 min pour l'IA).
- Prévoir les **pannes** : horodatage de l'ingestion, détection de trous, valeurs aberrantes (`quality_flag`).
- **Stockage local tampon** si le réseau est instable (SQLite sur le microcontrôleur/passerelle puis synchronisation).

### Images
- Nom de fichier standardisé : `<doc_id>_<date>_<n>.jpg`.
- **Annoter** via un CSV : `image_id`, `label`, `bbox` (si détection), `annotateur`, `date`.
- Respecter la **vie privée** (flouter visages et plaques si non nécessaires).
- Équilibrer les classes et varier les conditions (lumière, angle, arrière-plan).

### Langues locales
- Noter l'**orthographe/normalisation** utilisée (ex. caractères spéciaux de l'Éwé : ɖ, ɛ, ɔ, ŋ, ƒ, ʋ) et garder l'**Unicode UTF-8 (NFC)**.
- Stocker les **paires parallèles** avec `source_lang`, `target_lang`, `dialecte`, `qualité`.
- Marquer ce qui est **traduit automatiquement** vs **validé par un locuteur**.

### Données issues des autres solutions HubCity
- Passer par une **API ou un export** documenté ; ne pas « scraper » sans accord.
- Figer un **schéma d'échange** (JSON Schema ou Pydantic) validé par le groupe Intégration (04/12).
- Prévoir un **identifiant commun** pour relier les entités entre solutions (ex. `actor_id`, `place_id`, `resource_id`).

---

## 5. Modèle de données minimal (à adapter)

### 5.1 Manifeste du corpus (`data/manifest.jsonl`)
Une ligne par document source.

```json
{
  "doc_id": "syswoe-doc-0012",
  "title": "Procédure de réparation d'imprimante 3D",
  "doc_type": "pdf",
  "source": "WoeLab — atelier réparation",
  "source_url": null,
  "author": "Équipe WoeLab",
  "collected_by": "Prénom N.",
  "collected_at": "2026-12-07",
  "document_date": "2025-06-10",
  "language": "fr",
  "zone": "Lomé",
  "license": "usage-interne",
  "consent": "écrit",
  "sensitivity": "interne",
  "tags": ["réparation", "outillage"],
  "path": "data/raw/syswoe-doc-0012.pdf",
  "sha256": "…",
  "description": "Guide pas à pas de réparation d'une buse d'imprimante 3D.",
  "status": "validé"
}
```

### 5.2 Unité de connaissance (chunk) (`data/processed/chunks.jsonl`)

```json
{
  "chunk_id": "syswoe-doc-0012-p3-c1",
  "doc_id": "syswoe-doc-0012",
  "page": 3,
  "text": "…",
  "language": "fr",
  "zone": "Lomé",
  "license": "usage-interne",
  "sensitivity": "interne",
  "hash": "sha1…",
  "created_at": "2026-12-08T10:12:00Z"
}
```

### 5.3 Relevé capteur (table SQL)

```sql
CREATE TABLE IF NOT EXISTS sensor_readings (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  sensor_id    TEXT    NOT NULL,
  ts_utc       TEXT    NOT NULL,          -- ISO 8601, ex. 2026-12-08T10:15:00Z
  metric       TEXT    NOT NULL,          -- temperature | humidity | noise | motion ...
  value        REAL,
  unit         TEXT    NOT NULL,          -- °C | % | dB ...
  zone         TEXT,
  quality_flag TEXT    DEFAULT 'ok',      -- ok | suspect | missing | calibration
  ingested_at  TEXT    DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_readings_sensor_ts ON sensor_readings(sensor_id, ts_utc);

CREATE TABLE IF NOT EXISTS sensors (
  sensor_id TEXT PRIMARY KEY, model TEXT, location_desc TEXT,
  lat REAL, lon REAL, zone TEXT, installed_at TEXT, owner TEXT, notes TEXT
);
```

### 5.4 Questions d'évaluation (`data/eval/questions.jsonl`)

```json
{"q": "Comment nettoyer la buse de l'imprimante ?", "answerable": true, "expected_doc": "syswoe-doc-0012", "expected_points": ["chauffer à 200°C", "utiliser une aiguille"], "author": "habitant-03"}
{"q": "Quel est le prix du bitcoin ?", "answerable": false}
```

### 5.5 Journal de consentement / provenance (`data/consents.csv`)

| consent_id | person_ref (pseudonyme) | doc_id | date | forme (écrit/verbal tracé) | finalité | durée | retrait possible |
|---|---|---|---|---|---|---|---|

---

## 6. Architecture de stockage

### 6.1 Principe des 4 zones

```
data/
├── raw/            # 1) BRUT — jamais modifié, jamais écrasé (lecture seule)
├── interim/        # 2) INTERMÉDIAIRE — extraction/OCR/transcription
├── processed/      # 3) PRÊT POUR L'IA — chunks, tables propres (JSONL/Parquet/SQLite)
├── index/          # 4) INDEX — base vectorielle, BM25 (reconstructible à tout moment)
├── eval/           # jeux de test (questions, réponses attendues)
├── manifest.jsonl  # registre des sources (provenance, licence, hash)
├── consents.csv    # registre des consentements
└── README.md / data_card.md
```

**Règle d'or** : `raw/` + `manifest.jsonl` = source de vérité. Tout le reste (`interim`, `processed`, `index`) doit pouvoir être **régénéré par un script** (`make ingest`).

### 6.2 Quel format pour quel besoin ?

| Besoin | Stockage recommandé | Pourquoi |
|---|---|---|
| Documents bruts | Fichiers (dossiers) | Simple, auditable |
| Chunks / corpus texte | **JSONL** | Lisible, versionnable, streamable |
| Tables structurées petites/moyennes | **SQLite** (ou CSV) | Zéro serveur, portable sur la machine cible |
| Tables volumineuses analytiques | **Parquet** + **DuckDB** | Rapide, compact |
| Séries temporelles capteurs | SQLite (démo) / **TimescaleDB** ou **InfluxDB** (si volume) | Requêtes par fenêtre de temps |
| Vecteurs (RAG) | **ChromaDB / FAISS / Qdrant / sqlite-vec** | Recherche sémantique locale |
| Géodonnées | **GeoJSON** ou colonnes `lat/lon` + `zone` | Géo-RAG simple |
| Images | Dossier + CSV d'annotations | Standard pour la vision |
| Configuration / secrets | `.env` (non commité) | Sécurité |

> **LowHighTech** : commencer par **fichiers + JSONL + SQLite + Chroma**. Ne passer à PostgreSQL/Timescale/Qdrant que si un besoin mesuré l'exige. Tout doit tourner **hors-ligne** sur la machine cible.

### 6.3 Conventions de nommage
- Identifiants : `<solution>-<type>-<numéro>` (ex. `scope-doc-0007`, `kiosk-img-0102`, `plus-csv-0003`).
- Fichiers : `snake_case`, sans espaces ni accents (`guide_reparation_v1.pdf`).
- Dates : **ISO 8601** (`2026-12-08`, `2026-12-08T10:15:00Z`).
- Encodage : **UTF-8 (NFC)** partout (essentiel pour Éwé/Kabiyè).
- Versions : `v1`, `v2` dans le manifeste (`version`), jamais écraser un fichier brut.

### 6.4 Versionnage et traçabilité
- **Git** pour le code, les schémas, le manifeste, les petits fichiers texte.
- **Pas de gros fichiers / données sensibles dans Git** → `.gitignore` sur `data/raw/` si nécessaire + dossier partagé sécurisé ; ou **DVC** / stockage externe avec **hash** dans le manifeste.
- Chaque version de l'index doit référencer : *version du corpus + modèle d'embedding + paramètres de chunking* (fichier `index/index_info.json`).

```json
{"corpus_version":"2026-12-10","manifest_sha256":"…","embedding_model":"intfloat/multilingual-e5-small","chunk_size":800,"chunk_overlap":120,"n_chunks":1243,"built_at":"2026-12-10T18:30:00Z"}
```

---

## 7. Qualité des données : contrôles à automatiser

| Contrôle | Comment | Seuil / action |
|---|---|---|
| **Complétude du manifeste** | Chaque doc a source, licence, consentement, hash | 100 % sinon exclu de l'index |
| **Lisibilité** | Texte extrait > N caractères, pas de « ���� » | Sinon OCR / retranscription |
| **Doublons** | Hash de contenu + similarité | Supprimer / fusionner |
| **Langue** | Détection de langue (ex. `langdetect`, `fastText lid`) | Étiqueter ou écarter |
| **Encodage** | UTF-8 NFC | Normaliser (`unicodedata.normalize`) |
| **Valeurs aberrantes (capteurs)** | Plages physiques plausibles, z-score, trous | `quality_flag = suspect` |
| **Types / formats (tableaux)** | Validation **Pydantic** / `pandera` | Rejeter + rapport d'erreurs |
| **Échantillonnage humain** | Relire 20 chunks au hasard | Corriger les règles de nettoyage |
| **Équilibre / biais** | Répartition par zone, langue, thème | Compléter les trous |
| **Couverture vs besoin** | Chaque question d'évaluation a-t-elle une source ? | Sinon collecter ou marquer « hors corpus » |

Exemple de validation de manifeste :

```python
# scripts/validate_manifest.py
import json, hashlib, sys
from pathlib import Path
from pydantic import BaseModel, Field, ValidationError
from typing import Literal

class Doc(BaseModel):
    doc_id: str
    title: str
    source: str
    collected_at: str
    language: Literal["fr", "ee", "kbp", "en", "mixte"]
    license: str = Field(min_length=2)
    consent: str
    sensitivity: Literal["public", "interne", "sensible"]
    path: str
    sha256: str

def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()

errors, seen = 0, set()
for i, line in enumerate(open("data/manifest.jsonl", encoding="utf-8"), 1):
    if not line.strip():
        continue
    try:
        d = Doc(**json.loads(line))
    except ValidationError as e:
        print(f"[L{i}] manifeste invalide : {e}"); errors += 1; continue
    p = Path(d.path)
    if not p.exists():
        print(f"[L{i}] fichier absent : {d.path}"); errors += 1
    elif sha256(p) != d.sha256:
        print(f"[L{i}] hash différent (fichier modifié ?) : {d.doc_id}"); errors += 1
    if d.doc_id in seen:
        print(f"[L{i}] doc_id dupliqué : {d.doc_id}"); errors += 1
    seen.add(d.doc_id)
print("OK" if not errors else f"{errors} erreur(s)")
sys.exit(1 if errors else 0)
```

Script utilitaire pour remplir le hash automatiquement :

```python
# scripts/hash_file.py  →  python scripts/hash_file.py data/raw/mon_doc.pdf
import hashlib, sys
h = hashlib.sha256(open(sys.argv[1], "rb").read()).hexdigest()
print(h)
```

---

## 8. Gouvernance, sécurité et éthique du stockage

### 8.1 Niveaux de sensibilité

| Niveau | Exemples | Règle de stockage | Règle d'accès | Dans le RAG ? |
|---|---|---|---|---|
| **public** | Docs publics, sites officiels | Dossier standard | Libre |  |
| **interne** | Documents du WoeLab, procédures | Dossier partagé de l'équipe | Équipe bootcamp |  (avec citation de la source) |
| **sensible** | Données personnelles, savoirs communautaires restreints, localisations précises | Dossier chiffré / accès restreint | Personnes désignées |  Seulement après accord explicite et anonymisation |

### 8.2 Règles à appliquer
- **Minimisation** : pas de nom, téléphone, adresse exacte si non nécessaires → **pseudonymiser** (`person_ref = P-014`).
- **Finalité** : utiliser les données uniquement pour ce pour quoi elles ont été autorisées.
- **Réversibilité** : pouvoir **retirer** un document de l'index (suppression par `doc_id` dans la base vectorielle + manifeste).
- **Provenance visible** : chaque réponse de l'IA affiche la **source** (titre, page, licence).
- **Souveraineté locale** : les données restent sur la **machine cible / serveur du WoeLab** ; pas d'envoi vers des API externes sans accord explicite.
- **Savoirs communautaires** : demander à la communauté **ce qui peut être partagé et sous quelle forme** (certains savoirs peuvent être restreints).
- **Données personnelles** : référence conseillée — respecter la loi togolaise sur la protection des données personnelles (vérifier le texte en vigueur avec les organisateurs).

### 8.3 Sécurité pratique
- `.gitignore` : `data/raw/`, `data/index/`, `.env`, `*.db` si sensibles.
- **Secrets** (clés, tokens) dans `.env`, jamais dans le code.
- **Chiffrement** du disque/dossier sensible (VeraCrypt, LUKS/BitLocker).
- **Droits d'accès** minimaux (lecture seule pour `raw/`).
- **Journal** de qui a ajouté/modifié quoi (Git + `docs/journal.md`).

---

## 9. Sauvegarde et fonctionnement hors-ligne

**Règle 3-2-1 adaptée au bootcamp** : 3 copies · 2 supports différents · 1 hors du laptop.

| Quand | Quoi sauvegarder | Où |
|---|---|---|
| Chaque soir | `data/` complet (hors index si regénérable) + manifeste + code | Dépôt Git + disque externe |
| Avant chaque gel (11/12, 17/12) | Snapshot complet **corpus + index + modèles** | Disque externe + clé USB |
| Avant la restitution (21/12) | **Image complète « prête à démo »** | 2 supports différents |

Kit hors-ligne (pour la machine cible) :
- `data/processed/` + `data/index/` + `data/manifest.jsonl`
- Modèles d'embeddings et LLM en cache local
- Dépendances (`pip download -r requirements.txt -d wheels/`)
- Script `make restore` qui reconstruit tout en une commande

---

## 10. Du besoin de la solution au plan de données (grille de décision)

Selon la **capacité IA visée** par ta solution, voici les données prioritaires :

| Capacité visée | Données indispensables | Données utiles | Stockage clé | Évaluation |
|---|---|---|---|---|
| **Q&R documentaire (RAG)** | Documents autorisés + métadonnées | Glossaire local, FAQ réelles | JSONL + index vectoriel | Recall@k, fidélité, refus correct |
| **Assistant conversationnel local** | Documents + questions réelles | Dialogues types, vocabulaire local | JSONL + eval | Pertinence perçue par les habitants |
| **Analyse / tendances** | Données structurées historisées | Contexte (météo, calendrier, zone) | SQLite / Parquet | Erreur de prévision, utilité décisionnelle |
| **Détection d'anomalies / suivi** | Séries temporelles propres | Annotations d'incidents | Timeseries + `quality_flag` | Précision/rappel sur incidents connus |
| **Géo-RAG** | Contenus + `zone`/`lat`/`lon` | GeoJSON des quartiers/POI | JSONL + filtres géographiques | Réponses correctes par zone |
| **Mise en relation (acteurs/ressources)** | Fiches acteurs/compétences/ressources | Historique d'échanges | Tables + embeddings | Pertinence des suggestions |
| **Multilingue (Éwé/Kabiyè)** | Paires parallèles validées | Lexiques, expressions | TSV/JSONL UTF-8 | BLEU/chrF + validation humaine |
| **Vision** | Images annotées variées | Photos « difficiles » | Images + CSV d'annotations | mAP / accuracy par classe |

> **Astuce** : quelle que soit la solution, commence par **construire le jeu de questions d'évaluation avant** de collecter massivement. Il te dira exactement quelles données manquent.

---

## 11. Plan de collecte sur 3 semaines

| Période | Objectif données | Livrable |
|---|---|---|
| **01–04/12** | Comprendre le besoin, inventorier l'existant, fixer la gouvernance | Fiche de cadrage, inventaire des sources, charte de données, schéma d'échange |
| **05–08/12** | Premier corpus autorisé et traçable (petit mais propre) | `manifest.jsonl` v1, `chunks.jsonl` v1, 30 questions d'évaluation |
| **09–11/12** | Compléter les trous révélés par l'évaluation, nettoyer, valider avec la communauté | Corpus v2, rapport de qualité, validation du vocabulaire |
| **12–15/12** | Stabiliser : dédoublonnage, anonymisation, intégration à la machine cible | Corpus v3, index reproductible, `make restore` testé |
| **17/12** | **Gel des données** | Snapshot final + `data_card.md` |
| **18–22/12** | Seulement corrections ciblées (retours des habitants) | Journal des corrections, version finale de démo |

---

## 12. Data card à remplir (gabarit)

```markdown
# Data card — <nom du corpus / de la solution>
- **Version / date** :
- **Objectif / scénario servi** :
- **Contenu** (types, volumes) :
- **Sources & méthode de collecte** :
- **Langues** :
- **Licences & consentements** (résumé + lien vers `consents.csv`) :
- **Sensibilité & mesures de protection** :
- **Nettoyage / transformations appliquées** :
- **Couverture** (zones, thèmes, périodes) :
- **Lacunes & biais connus** :
- **Qualité mesurée** (complétude, doublons, erreurs relevées) :
- **Reproduction** (commande pour reconstruire : `make ingest && make index`) :
- **Responsable & contact** :
```

---

## 13. Checklists

### Avant de collecter une source
- [ ] Je sais **à quelle question du scénario** elle répond
- [ ] J'ai l'**autorisation** et la **licence/condition d'usage**
- [ ] Niveau de **sensibilité** défini
- [ ] `doc_id` attribué, ligne du **manifeste** remplie
- [ ] Fichier brut copié dans `raw/`, **hash** calculé

### Avant d'indexer
- [ ] `validate_manifest.py` → **OK**
- [ ] Texte lisible, langue détectée, doublons supprimés
- [ ] Données sensibles **anonymisées** ou exclues
- [ ] Chunks avec **métadonnées complètes** (source, page, licence, zone)
- [ ] 20 chunks relus manuellement

### Avant le gel du 17/12
- [ ] Tous les documents ont **provenance + licence + consentement**
- [ ] Jeu d'évaluation couvrant le scénario (réponses possibles **et** hors corpus)
- [ ] `index_info.json` à jour
- [ ] Sauvegarde sur **2 supports**
- [ ] `data_card.md` rédigée
- [ ] Reconstruction **hors-ligne** testée sur la machine cible

---

## 14. Erreurs fréquentes à éviter

| Erreur | Conséquence | Parade |
|---|---|---|
| Collecter d'abord, se demander « pour quoi » ensuite | Données inutiles, temps perdu | Partir des questions d'usage |
| Pas de provenance/licence | Corpus inutilisable en démo publique | Manifeste dès la collecte |
| Modifier les fichiers bruts | Perte de traçabilité | `raw/` en lecture seule |
| Mélanger langues/encodages | Texte corrompu, mauvais embeddings | UTF-8 NFC + champ `language` |
| Données sensibles dans Git / dans les prompts | Fuite, problème éthique | `.gitignore`, anonymisation, accès restreint |
| Tableaux Excel « décoratifs » | Parsing impossible | Un tableau propre par feuille, en-têtes simples |
| Capteurs sans horodatage fiable | Séries inutilisables | UTC ISO 8601 + `ingested_at` |
| Index non reproductible | Impossible de refaire après un crash | `index_info.json` + `make index` |
| Trop de données, peu de qualité | RAG bruité | Moins mais mieux : relecture et dédoublonnage |
| Pas de validation par la communauté | Vocabulaire et réponses inadaptés | Tester avec des habitants (11/12, 19/12) |

---

## 15. Récapitulatif en 8 règles

1. **Besoin d'abord** : chaque donnée sert une question du scénario.
2. **Brut intouchable** : `raw/` en lecture seule + hash.
3. **Manifeste obligatoire** : source, licence, consentement, sensibilité.
4. **Formats simples et ouverts** : JSONL, CSV, SQLite, Parquet, GeoJSON, UTF-8.
5. **Tout reconstructible** : un script régénère `processed/` et `index/`.
6. **Qualité mesurée** : contrôles automatiques + relecture humaine.
7. **Éthique locale** : minimisation, anonymisation, retrait possible, validation communautaire.
8. **Prêt pour la machine cible** : hors-ligne, sauvegardé, documenté.

> *Une IA territoriale n'est utile que si les connaissances qu'elle mobilise sont **fiables, autorisées, traçables et ancrées dans le territoire**.*
