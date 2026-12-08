# Guide de préparation — Bootcamp Communalis (Data Scientist)

> **Dates** : 1er → 22 décembre 2026 · **Lieu** : WoeLab(s), Lomé · **Organisation** : L'Africaine d'Architecture / HubCity / WoeLab
> **Format** : 22 jours · 15 participants · 4 équipes · sprint final de 3 jours (18, 21, 22 déc.)
> **Ton rôle** : Data Scientist → tu seras principalement au croisement des groupes **Données** et **Moteur IA**.

---

## 0. Ce qu'il faut retenir en 60 secondes

1. **Communalis = une « IA de milieu »** : une intelligence territoriale ancrée dans les connaissances locales, pas un chatbot généraliste.
2. **Trois pistes de recherche** : SLM (petit modèle de langage nourri de données locales), World Model (perception via IoT/capteurs), AI vivante (Wet Computing — *horizon exploratoire, hors périmètre du bootcamp*).
3. **Le bootcamp est surtout RAG + données + intégration** : le programme parle de *corpus autorisé et traçable*, *indexation documentaire*, *réponses appuyées sur des sources citées*, *pipeline Corpus → Moteur IA → Interface*.
4. **4 solutions, 4 équipes** : SysWoe, SCoPE, Kiosk Collectif, PLUS. Chaque équipe fabrique un prototype d'IA pour sa solution.
5. **4 groupes de travail transverses** : Données, Moteur IA, Interface, Intégration.
6. **Contraintes clés** : fonctionnement **local** sur la « machine cible » du WoeLab (probablement ressources limitées, connexion incertaine), **gouvernance des données** (provenance, conditions d'usage, autorisations), **reproductibilité**, **documentation**.
7. **Philosophie LowHighTech** : technologies simples ou avancées selon la pertinence, frugalité, open source, réemploi. → Pas de sur-ingénierie. Un petit modèle local bien outillé bat un gros modèle inaccessible.

---

## 1. Calendrier condensé et tes tâches par phase

### Semaine 1 — Découvrir et comprendre (1 → 5 déc.)

| Date | Programme officiel | Tes tâches de data scientist |
|---|---|---|
| **Mar 01/12** | Présentation HubCity/Communalis (S. K. Agbodjinou) ; dimension matérielle : vision par ordinateur, IoT (L. Lauréote) ; constitution des 4 groupes | Prendre des notes structurées ; poser tes questions sur les **types de données** disponibles ; te positionner sur Données/Moteur IA ; noter le vocabulaire local |
| **Jeu 03/12** | Présentation des 4 solutions ; exploration terrain ; **audit technique** (code, dépôts, ressources) | Cartographier les **sources de données** de ta solution (formats, volumes, qualité, langue, propriétaire) ; cloner les dépôts ; lister dépendances et contraintes |
| **Ven 04/12** | Restitution terrain ; **choix du scénario d'usage prioritaire** ; **règles de gouvernance des données** ; **validation de l'architecture initiale** (formats d'échange, périmètre, machine cible) | Défendre un **scénario réaliste** (pas trop ambitieux) ; proposer les **schémas de données/JSON d'échange** ; proposer les règles de provenance et de consentement ; vérifier la machine cible (RAM, CPU, GPU ?) |
| **Sam 05/12** | Exploration des pistes de développement | Premiers tests de faisabilité : un mini-RAG sur 5–10 documents réels |

### Semaine 2 — Explorer et concevoir (7 → 12 déc.)

| Date | Jalon | Tes tâches |
|---|---|---|
| **Lun 07/12** | Premiers jeux de données + maquettes | Collecte, nettoyage, structuration des savoirs ; prise en main des modèles pré-entraînés et du pipeline de recherche documentaire |
| **Mar 08/12** | **Pipeline de recherche documentaire fonctionnel** | Corpus autorisé et traçable ; chunking + embeddings + index ; génération avec **sources citées** |
| **Jeu 10/12** | **Briques logicielles v0.1** | Nettoyage du corpus, requêtage du modèle, scripts de déploiement (Docker/venv) |
| **Ven 11/12** | **Premier bout en bout** Corpus → Moteur IA → Interface + démo intermédiaire | Vérifier l'**exactitude des citations** ; confronter vocabulaire et réponses avec la communauté WoeLab |
| **Sam 12/12** | Continuation | Corrections, premiers tests d'évaluation |

### Semaine 3 — Développer et intégrer (14 → 17 déc.)

| Date | Jalon | Tes tâches |
|---|---|---|
| **Lun 14/12** | Version pré-intégrée | Brancher l'API du moteur IA à l'interface ; figer le contrat d'API |
| **Mar 15/12** | Test complet + liste de bugs priorisés + environnement cible prêt | Évaluation systématique (pertinence, sources manquantes, latence) ; installation reproductible sur la machine cible |
| **Jeu 17/12** | **Gel du périmètre** + protocole de test avec les habitants | Geler les versions (modèle, index, corpus) ; préparer le protocole de test et les questions-types |

### Sprint final à WoeLab (18 → 22 déc.)

| Date | Activité | Tes tâches |
|---|---|---|
| **Ven 18/12** | Assemblage et tests | Installer, valider, corriger |
| **Sam 19/12** | Tests avec habitants | Observer, noter les échecs, corriger les données/prompts |
| **Lun 21/12** | Préparation des démonstrations | Scénarios de démo, plan B hors-ligne |
| **Mar 22/12** | **Restitution publique** | Présenter la partie data/IA avec des chiffres simples et honnêtes |

>  **À clarifier avec les organisateurs** (le PDF contient des incohérences/ambiguïtés) :
> - La mention « *Les dates en rouge seront accompagnées* » : la couleur n'est pas lisible dans le texte → demander quelles dates sont encadrées/mentorées.
> - Le sprint est annoncé « 18, 21 et 22 décembre » (3 jours) mais le programme détaille aussi le **19/12**.
> - Les liens vers les 4 solutions (Lien1, Lien2, SCoPE, SysWoe, PLUS, Kiosk Kollectif) ne sont pas présents dans le texte → à demander. Orthographe aussi variable (*SCoPE / Scope*, *Kiosk Collectif / Kollectif*).

---

## 2. Plan d'action avant le 1er décembre (les 3 jours qui restent)

### Jour J-3 / J-2 : socle technique
- [ ] Vérifier ton environnement : Python 3.10+, `uv` ou `venv`, Git, Docker, WSL si Windows.
- [ ] Installer **Ollama** et télécharger **2 petits modèles** : un multilingue (ex. `qwen2.5:3b`) et un très léger (ex. `llama3.2:3b` ou `gemma2:2b`) — vérifie leur disponibilité actuelle avec `ollama list` / la bibliothèque Ollama.
- [ ] Télécharger un modèle d'embeddings **multilingue** (ex. `intfloat/multilingual-e5-small` ou `BAAI/bge-m3`) et **le garder en cache local** (le Wi-Fi du Lab peut être limité).
- [ ] Préparer un **repo template** (structure en §6) avec Makefile/scripts.
- [ ] Faire un **mini-RAG de bout en bout** avec le code du §7 sur 3 PDF quelconques.

### Jour J-1 : cadrage et hors-ligne
- [ ] Créer ton **kit hors-ligne** : modèles, wheels pip (`pip download -r requirements.txt -d wheels/`), images Docker (`docker save`), jeux de données d'exemple, documentation, sur **clé USB / disque externe**.
- [ ] Relire le document Communalis + prendre connaissance de **HubCity** (https://hubcity.africa/) et du **WoeLab**.
- [ ] Préparer tes **questions pour le jour 1** (voir §10).
- [ ] Revoir tes bases : RAG, évaluation, API FastAPI, Docker.

### Jour J (1er déc.)
- [ ] Arriver avec : laptop chargé, chargeur, multiprise, clé USB (kit hors-ligne), carnet, accès Git.

---

## 3. Compétences, concepts et outils à maîtriser

Niveau :  indispensable ·  très utile ·  bonus

### 3.1 Concepts IA centraux

| Niveau | Concept | Ce qu'il faut savoir faire |
|---|---|---|
|  | **RAG** (Retrieval-Augmented Generation) | Expliquer le pipeline : ingestion → chunking → embeddings → index → retrieval → prompt → génération → citations |
|  | **Embeddings & recherche sémantique** | Choisir un modèle multilingue, comprendre similarité cosinus, top-k, seuils |
|  | **Chunking** | Choisir taille/overlap, découper par structure (titres, paragraphes), conserver les métadonnées |
|  | **Citations / traçabilité** | Chaque réponse renvoie les sources (doc, page, extrait, URL, licence) |
|  | **Évaluation d'un RAG** | Jeu de questions-réponses de référence, recall@k, fidélité (groundedness), taux de « je ne sais pas » correct |
|  | **Hallucinations & garde-fous** | Prompt strict « réponds uniquement avec le contexte », refus quand le contexte est insuffisant |
|  | **SLM (Small Language Models)** | Savoir choisir un modèle 1–8B, quantification (Q4/Q5), compromis qualité/latence/RAM |
|  | **Géo-RAG** | Filtrer/indexer par localisation (quartier, coordonnées), métadonnées géographiques, requêtes spatiales |
|  | **Recherche hybride** | BM25 (lexicale) + dense, reranking — utile pour noms propres locaux et langues peu représentées |
|  | **Fine-tuning léger (LoRA/QLoRA)** | Savoir quand NE PAS le faire (peu de données → préférer RAG) et comment le faire si besoin |
|  | **Multilinguisme / langues locales** | Éwé, Kabiyè, français local ; traduction (NLLB-200), détection de langue, normalisation orthographique |
|  | **Séries temporelles & IoT** | Nettoyage de capteurs, valeurs aberrantes, agrégations, détection d'anomalies, prévision simple |
|  | **Agents / orchestration** | Outils, routage entre services (« mécanismes de coordination »), LangGraph |
|  | **Vision par ordinateur** | Détection/classification légères (YOLO, MobileNet), Edge AI (Raspberry Pi, Jetson) — lié à l'intervention de L. Lauréote |
|  | **World Model** | Concept : modèle de l'environnement physique construit à partir de capteurs — surtout conceptuel pour le bootcamp |
|  | **Wet Computing** | Horizon exploratoire — savoir l'expliquer en 2 phrases, pas plus |

### 3.2 Stack technique recommandée

**Modèles & inférence locale**
- **Ollama** (le plus simple), **llama.cpp** / **GGUF** (contrôle fin), **vLLM** (si GPU).
- Modèles de langage : famille **Qwen2.5**, **Llama 3.x**, **Gemma**, **Phi**, **Mistral** — taille 1–8B quantifiée.
- Embeddings : `multilingual-e5-*`, `bge-m3`, `paraphrase-multilingual-*` (sentence-transformers).
- Traduction : **NLLB-200** (Éwé supporté), vérifier la qualité pour Kabiyè.

**Données & indexation**
- Extraction : `pypdf`, `pdfplumber`, `PyMuPDF`, `unstructured`, OCR **Tesseract** / **PaddleOCR** pour les scans.
- Traitement : `pandas`, `polars`, `pydantic` (validation de schémas), `duckdb`/`sqlite`.
- Index vectoriel : **ChromaDB** (simple, local), **FAISS** (rapide), **Qdrant** (plus complet), `sqlite-vec` (ultra léger).
- Lexical : `rank_bm25`.

**Orchestration**
- **LlamaIndex** ou **LangChain** (au choix, ne pas mélanger), **LangGraph** pour les workflows. Un pipeline « maison » de 150 lignes est souvent plus robuste en 3 semaines.

**Backend & interface**
- **FastAPI** (contrat d'API stable), **Pydantic**, **Uvicorn**.
- Prototypes d'UI : **Gradio** / **Streamlit** ; si l'équipe interface fait du web : API REST JSON.

**IoT / capteurs**
- **MQTT** (Mosquitto), **Node-RED**, **InfluxDB**/**TimescaleDB**/**SQLite**, ESP32/Arduino/Raspberry Pi.

**Reproductibilité & déploiement**
- **Git/GitHub**, **Docker** + `docker compose`, `uv`/`pip-tools` (versions figées), `Makefile`, `.env.example`.
- **DVC** ou simple dossier `data/` versionné par manifeste (hash) pour la traçabilité.

**Évaluation**
- **RAGAS** / **DeepEval** / script maison, `pytest`, **MLflow** ou simples fichiers JSON/CSV de résultats.

### 3.3 Compétences transverses (aussi importantes que le code)

- **Faire des interviews terrain** : comprendre un besoin avant de choisir un modèle.
- **Documenter** : README, schéma d'architecture, data card, model card (le programme insiste dessus).
- **Gouvernance des données** : consentement, licence, anonymisation, provenance.
- **Communication** : expliquer simplement à des non-techniques (artisans, habitants, élus).
- **Travail d'équipe** : conventions Git, revues de code, points quotidiens de 10 min.

---

## 4. Démarche structurée pour aborder le bootcamp

### Étape 1 — Comprendre avant de coder (Sem. 1)
1. **Qui sont les utilisateurs ?** (habitants, artisans, gestionnaires du Lab, agriculteurs…)
2. **Quel problème concret ?** (une phrase, un verbe d'action)
3. **Quelles connaissances locales existent ?** (documents, bases, plateformes, oral, capteurs)
4. **Qu'est-ce qui existe déjà ?** (code, dépôts, données — *audit technique du 03/12*)
5. **Qu'est-ce qui est faisable en 3 semaines sur une machine locale ?**

 Livrable : *fiche de cadrage d'1 page* (voir template §8.1).

### Étape 2 — Choisir un scénario d'usage prioritaire (04/12)
Critères de choix (note de 1 à 5) :

| Critère | Question |
|---|---|
| Valeur | Résout-il un vrai besoin observé sur le terrain ? |
| Données | A-t-on déjà (ou peut-on collecter vite) des données autorisées ? |
| Faisabilité | Réalisable en ~10 jours de dev avec les ressources locales ? |
| Démo | Impressionnant et compréhensible en 3 minutes devant le public ? |
| Extensibilité | Pourra-t-il servir à d'autres solutions HubCity ? |

**Règle d'or : un seul scénario, très bien fait**, plutôt que cinq à moitié.

### Étape 3 — Définir les contrats (04/12 → 07/12)
Avant de coder, figer avec les autres groupes :
- **Format du corpus** (JSONL avec métadonnées) — voir §7.1
- **Contrat d'API** du moteur IA (requête/réponse, champs de citations) — voir §7.4
- **Machine cible** (OS, RAM, CPU/GPU, stockage, réseau)
- **Conventions de dépôt** (branches, PR, structure)

### Étape 4 — Construire en tranches verticales (Sem. 2)
Ne pas construire « toutes les données puis tout le modèle ». Faire d'abord un **tracer bullet** :

```
1 document → 1 chunk → 1 embedding → 1 requête → 1 réponse citée → 1 écran
```
puis élargir (plus de documents, meilleur chunking, meilleur modèle, meilleure UI).

Cycle quotidien conseillé :
1. **Matin** : stand-up de 10 min (hier / aujourd'hui / blocages).
2. **Journée** : développement par petites PR.
3. **Fin de journée** : build qui tourne + note de progrès + mise à jour de la doc.

### Étape 5 — Évaluer tôt et souvent
- Dès le 08/12, constituer **30–50 questions de test** (réelles, collectées auprès de la communauté).
- Mesurer à chaque changement : *la bonne source est-elle retrouvée ? la réponse est-elle fidèle ? la latence est-elle acceptable ?*
- Suivre un **tableau de bord simple** (CSV/Markdown) des scores au fil des versions.

### Étape 6 — Intégrer et verrouiller (Sem. 3)
- Gel du périmètre le **17/12** : après, uniquement correctifs.
- Tester sur la **machine cible** (pas seulement sur ton laptop).
- Préparer un **plan B hors-ligne** (réponses pré-calculées, vidéo de secours).

### Étape 7 — Restituer (22/12)
Structure de présentation (5–7 min) :
1. Le besoin local (30 s) → 2. La solution en démo live (2–3 min) → 3. Comment ça marche (schéma d'architecture, 1 min) → 4. Résultats chiffrés honnêtes + limites (1 min) → 5. Suite possible (30 s).

---

## 5. Gouvernance et éthique des données (point explicitement au programme)

À proposer le **04/12** comme charte minimale :

| Règle | Application concrète |
|---|---|
| **Provenance** | Chaque document : source, auteur, date, collecteur, lien/chemin d'origine |
| **Conditions d'usage** | Licence ou accord explicite (CC-BY, usage interne WoeLab, etc.) |
| **Autorisation / consentement** | Pour tout contenu issu d'habitants : accord clair, finalité expliquée |
| **Minimisation** | Ne collecter que ce qui sert le scénario |
| **Anonymisation** | Retirer noms, numéros de téléphone, localisations précises si non nécessaires |
| **Traçabilité** | Manifeste du corpus avec hash des fichiers, version, date |
| **Réversibilité** | Pouvoir retirer un document de l'index à la demande |
| **Souveraineté locale** | Les données restent dans le territoire / sur la machine du WoeLab par défaut |

Exemple de **manifeste de corpus** (`data/manifest.jsonl`) :

```json
{"doc_id":"doc_0001","title":"Guide de réparation des moteurs","source":"WoeLab atelier","author":"Équipe WoeLab","date":"2025-06-10","language":"fr","license":"usage-interne","consent":"écrit","path":"data/raw/guide_moteurs.pdf","sha256":"…","tags":["réparation","outillage"],"zone":"Lomé"}
```

---

## 6. Structure de dépôt recommandée

```
communalis-<solution>/
├── README.md                # objectif, install, lancement, démo
├── Makefile                 # make setup | ingest | serve | eval | test
├── pyproject.toml           # ou requirements.txt avec versions figées
├── .env.example
├── docker-compose.yml
├── data/
│   ├── raw/                 # sources brutes (NON commitées si sensibles)
│   ├── processed/           # corpus nettoyé (JSONL)
│   ├── manifest.jsonl       # provenance + licences
│   └── eval/questions.jsonl # jeu de test
├── src/
│   ├── ingest/              # extraction, nettoyage, chunking
│   ├── index/               # embeddings + vecteurs + BM25
│   ├── engine/              # retrieval + prompt + génération + citations
│   ├── api/                 # FastAPI (contrat d'API)
│   └── eval/                # scripts d'évaluation
├── docs/
│   ├── architecture.md
│   ├── data_card.md
│   ├── model_card.md
│   └── journal.md           # journal quotidien du bootcamp
└── tests/
```

---

## 7. Code prêt à l'emploi (squelette de RAG local avec citations)

> Adapter selon la solution. Testé conceptuellement ; vérifie les versions de bibliothèques avant la machine cible.

### 7.1 Installation

```bash
python -m venv .venv && source .venv/bin/activate
pip install sentence-transformers chromadb pypdf pydantic fastapi uvicorn requests rank_bm25 pandas
# Ollama (hors pip) : https://ollama.com  puis
ollama pull qwen2.5:3b
```

### 7.2 Ingestion : documents → chunks avec métadonnées

```python
# src/ingest/ingest.py
import json, hashlib, re
from pathlib import Path
from pypdf import PdfReader

def clean(text: str) -> str:
    text = re.sub(r"-\n(\w)", r"\1", text)          # césures
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()

def chunk_text(text: str, size: int = 800, overlap: int = 120):
    """Découpage par paragraphes avec fenêtre glissante."""
    paras = [p.strip() for p in text.split("\n\n") if p.strip()]
    chunks, buf = [], ""
    for p in paras:
        if len(buf) + len(p) <= size:
            buf += ("\n\n" if buf else "") + p
        else:
            if buf: chunks.append(buf)
            buf = (buf[-overlap:] + "\n\n" + p) if buf else p
    if buf: chunks.append(buf)
    return chunks

def load_manifest(path="data/manifest.jsonl"):
    with open(path, encoding="utf-8") as f:
        return {json.loads(l)["doc_id"]: json.loads(l) for l in f if l.strip()}

def ingest(manifest_path="data/manifest.jsonl", out="data/processed/chunks.jsonl"):
    manifest = load_manifest(manifest_path)
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    n = 0
    with open(out, "w", encoding="utf-8") as fout:
        for doc_id, meta in manifest.items():
            p = Path(meta["path"])
            if p.suffix.lower() == ".pdf":
                reader = PdfReader(str(p))
                pages = [(i + 1, clean(pg.extract_text() or "")) for i, pg in enumerate(reader.pages)]
            else:
                pages = [(1, clean(p.read_text(encoding="utf-8")))]
            for page_no, txt in pages:
                for j, ch in enumerate(chunk_text(txt)):
                    rec = {
                        "chunk_id": f"{doc_id}-p{page_no}-c{j}",
                        "doc_id": doc_id, "page": page_no, "text": ch,
                        "title": meta["title"], "source": meta["source"],
                        "license": meta["license"], "language": meta.get("language", "fr"),
                        "zone": meta.get("zone", ""),
                        "hash": hashlib.sha1(ch.encode()).hexdigest(),
                    }
                    fout.write(json.dumps(rec, ensure_ascii=False) + "\n"); n += 1
    print(f"{n} chunks écrits dans {out}")

if __name__ == "__main__":
    ingest()
```

### 7.3 Indexation + recherche + génération avec citations

```python
# src/engine/rag.py
import json, requests
import chromadb
from sentence_transformers import SentenceTransformer

EMB_MODEL = "intfloat/multilingual-e5-small"   # préfixes "query: " / "passage: "
LLM_MODEL = "qwen2.5:3b"
OLLAMA_URL = "http://localhost:11434/api/chat"

emb = SentenceTransformer(EMB_MODEL)
client = chromadb.PersistentClient(path="data/index")
col = client.get_or_create_collection("communalis", metadata={"hnsw:space": "cosine"})

def build_index(chunks_path="data/processed/chunks.jsonl", batch=64):
    rows = [json.loads(l) for l in open(chunks_path, encoding="utf-8")]
    for i in range(0, len(rows), batch):
        b = rows[i:i + batch]
        vecs = emb.encode([f"passage: {r['text']}" for r in b], normalize_embeddings=True).tolist()
        col.upsert(
            ids=[r["chunk_id"] for r in b], embeddings=vecs,
            documents=[r["text"] for r in b],
            metadatas=[{k: r[k] for k in ("doc_id","page","title","source","license","language","zone")} for r in b],
        )
    print("Index prêt :", col.count(), "chunks")

def retrieve(question: str, k: int = 5, where: dict | None = None):
    qv = emb.encode([f"query: {question}"], normalize_embeddings=True).tolist()
    res = col.query(query_embeddings=qv, n_results=k, where=where)
    hits = []
    for doc, meta, dist in zip(res["documents"][0], res["metadatas"][0], res["distances"][0]):
        hits.append({"text": doc, "meta": meta, "score": 1 - dist})
    return hits

SYSTEM = (
    "Tu es Communalis, assistant territorial. Réponds UNIQUEMENT à partir des extraits fournis. "
    "Cite les sources sous la forme [1], [2]. Si les extraits ne contiennent pas la réponse, "
    "dis clairement : « Je n'ai pas l'information dans les connaissances disponibles. » "
    "Réponds en français simple et concret."
)

def answer(question: str, k: int = 5, min_score: float = 0.35, where: dict | None = None):
    hits = [h for h in retrieve(question, k, where) if h["score"] >= min_score]
    if not hits:
        return {"answer": "Je n'ai pas l'information dans les connaissances disponibles.", "sources": []}
    ctx = "\n\n".join(f"[{i+1}] ({h['meta']['title']}, p.{h['meta']['page']})\n{h['text']}" for i, h in enumerate(hits))
    payload = {
        "model": LLM_MODEL, "stream": False, "options": {"temperature": 0.1},
        "messages": [
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": f"Extraits :\n{ctx}\n\nQuestion : {question}"},
        ],
    }
    r = requests.post(OLLAMA_URL, json=payload, timeout=120); r.raise_for_status()
    return {
        "answer": r.json()["message"]["content"],
        "sources": [{"ref": i+1, "title": h["meta"]["title"], "page": h["meta"]["page"],
                     "source": h["meta"]["source"], "license": h["meta"]["license"],
                     "score": round(h["score"], 3), "extract": h["text"][:300]} for i, h in enumerate(hits)],
    }
```

### 7.4 Contrat d'API (à figer avec l'équipe Interface/Intégration)

```python
# src/api/main.py
from fastapi import FastAPI
from pydantic import BaseModel, Field
from src.engine.rag import answer

app = FastAPI(title="Communalis Engine", version="0.1.0")

class AskRequest(BaseModel):
    question: str = Field(min_length=3)
    k: int = 5
    zone: str | None = None            # filtre géographique (géo-RAG simple)

class Source(BaseModel):
    ref: int; title: str; page: int; source: str; license: str; score: float; extract: str

class AskResponse(BaseModel):
    answer: str
    sources: list[Source]

@app.get("/health")
def health(): return {"status": "ok"}

@app.post("/ask", response_model=AskResponse)
def ask(req: AskRequest):
    where = {"zone": req.zone} if req.zone else None
    return answer(req.question, k=req.k, where=where)
```

Lancer : `uvicorn src.api.main:app --host 0.0.0.0 --port 8000`

### 7.5 Évaluation minimale

```python
# src/eval/evaluate.py  — data/eval/questions.jsonl : {"q": "...", "expected_doc": "doc_0003", "answerable": true}
import json, time
from src.engine.rag import retrieve, answer

rows = [json.loads(l) for l in open("data/eval/questions.jsonl", encoding="utf-8")]
hit, refused_ok, lat, n_ans, n_unans = 0, 0, [], 0, 0
for r in rows:
    t = time.time(); out = answer(r["q"]); lat.append(time.time() - t)
    if r["answerable"]:
        n_ans += 1
        hit += any(s["title"] and r["expected_doc"] in str(s) or False for s in out["sources"]) or \
               any(h["meta"]["doc_id"] == r["expected_doc"] for h in retrieve(r["q"], 5))
    else:
        n_unans += 1
        refused_ok += "n'ai pas l'information" in out["answer"]
print(f"Recall@5 (questions répondables) : {hit/max(n_ans,1):.2%}")
print(f"Refus correct (hors corpus)      : {refused_ok/max(n_unans,1):.2%}")
print(f"Latence moyenne : {sum(lat)/len(lat):.1f}s | p95 : {sorted(lat)[int(0.95*len(lat))-1]:.1f}s")
```

### 7.6 Pistes d'extension (si le temps le permet)

- **Hybride BM25 + dense** + fusion par RRF pour mieux gérer noms propres et termes locaux.
- **Reranker** léger (cross-encoder multilingue) si CPU suffisant.
- **Traduction Éwé ↔ Français** en entrée/sortie (NLLB-200) — *attention à la qualité*, toujours afficher la version française source.
- **Géo-RAG** : stocker `lat/lon`, filtrer par rayon (`haversine`) ou par quartier.
- **IoT** : endpoint `/sensors/{id}/summary` qui résume les 24 dernières heures (min/max/moyenne/anomalies) injecté dans le contexte du LLM.
- **Cache** des réponses fréquentes (SQLite) pour la latence en démo.

---

## 8. Templates utiles

### 8.1 Fiche de cadrage (à remplir le 03–04/12)

```markdown
# Fiche de cadrage — <Solution>
**Utilisateurs cibles** :
**Problème concret (1 phrase)** :
**Scénario d'usage prioritaire** : (« Un [utilisateur] veut [action] afin de [bénéfice] »)
**Sources de connaissances** : (type, volume, langue, propriétaire, licence, format)
**Données manquantes / à collecter** :
**Capacités IA attendues** :  Q&R documentaire  Analyse de données  Prédiction  Assistance opérationnelle  Multilingue
**Contraintes** : (machine cible, hors-ligne, langue, latence, confidentialité)
**Critères de réussite mesurables** : (ex. Recall@5 ≥ 80 %, réponse < 10 s, 0 réponse sans source)
**Risques et plan B** :
```

### 8.2 Data card (à remplir pour chaque jeu de données)

```markdown
# Data card — <nom du corpus>
- Contenu / périmètre :
- Sources & méthode de collecte :
- Volume (docs, chunks, tokens) :
- Langues :
- Licences & consentements :
- Nettoyage appliqué :
- Biais / limites connues :
- Responsable & contact :
- Version / date :
```

### 8.3 Journal quotidien (`docs/journal.md`)

```markdown
## 2026-12-DD
- Fait :
- Décisions :
- Blocages :
- Prochaines étapes :
- Métriques (recall@5, latence, nb docs) :
```

### 8.4 Checklist « machine cible » (15/12)

- [ ] OS/arch, RAM, CPU/GPU, stockage libre
- [ ] Python/Docker/Ollama installés hors-ligne
- [ ] Modèles (LLM + embeddings) en cache local
- [ ] Index et corpus copiés, hash vérifiés
- [ ] `make serve` démarre sans internet
- [ ] Test de latence (cold start inclus)
- [ ] Sauvegarde complète sur disque externe
- [ ] Procédure de redémarrage documentée (en 5 lignes)

---

## 9. Spécificités par solution (à compléter dès le 03/12)

Le document ne décrit pas en détail **SysWoe, SCoPE, Kiosk Collectif, PLUS** et les liens sont absents. Dès que tu connais ta solution, remplis ce tableau :

| Question | SysWoe | SCoPE | Kiosk Collectif | PLUS |
|---|---|---|---|---|
| À quoi sert la solution ? | | | | |
| Qui l'utilise ? | | | | |
| Quelles données produit-elle ? | | | | |
| Quel format / base de données ? | | | | |
| Existe-t-il une API / du code ? | | | | |
| Quel besoin d'IA le plus évident ? | | | | |
| Données sensibles ? | | | | |

**Questions d'IA génériques à te poser pour n'importe quelle solution :**
- Peut-on **rechercher** dans ses contenus (RAG) ? → recherche d'informations, FAQ, guides.
- Peut-on **classer / étiqueter** automatiquement (tags, catégories, priorité) ? → ML classique, NLP.
- Peut-on **prédire / détecter** (stock, panne, demande, anomalie) ? → séries temporelles, tabulaire.
- Peut-on **recommander / mettre en relation** (acteurs, ressources, compétences) ? → embeddings, graphes.
- Peut-on **résumer / traduire / vulgariser** ? → LLM + langues locales.
- Peut-on **percevoir** (images, capteurs) ? → vision, IoT.

---

## 10. Questions à poser pendant les premiers jours

**À Sénamé Koffi Agbodjinou (vision)**
- Quelle est la définition de réussite du bootcamp pour Communalis ?
- Quelles connaissances locales sont déjà documentées, lesquelles sont orales ?
- Quelles sont les lignes rouges sur les données (communautés, savoirs sensibles) ?
- Quelle est la place attendue des langues locales dans les prototypes ?

**À Loïc Lauréote (matériel/vision/IoT)**
- Quels capteurs / caméras / microcontrôleurs sont disponibles au WoeLab ?
- Quelle est la machine cible (RAM, GPU, connectivité) ?
- Y a-t-il déjà des flux de données capteurs à exploiter ?

**Aux organisateurs (logistique)**
- Quelles dates sont « accompagnées » (mentorat) ?
- Y a-t-il Internet fiable, électricité de secours, accès à un GPU ?
- Où sont les dépôts Git, quelle organisation de branches, quel espace de stockage commun ?
- Comment sont évalués les prototypes (jury, critères) ?

**À ton équipe**
- Qui est responsable de quoi (Données, Moteur IA, Interface, Intégration) ?
- Quel est le format d'échange des données ? Qui fige le contrat d'API ?
- Quel rythme de points d'équipe ?

---

## 11. Pièges classiques et comment les éviter

| Piège | Parade |
|---|---|
| Vouloir fine-tuner un modèle avec très peu de données | Commencer par RAG ; fine-tuning seulement si échecs mesurés |
| Corpus pas autorisé / non traçable | Manifeste + licence dès la collecte, pas après |
| Démo qui marche sur ton laptop mais pas sur la machine cible | Tester sur la cible dès le 15/12 ; Docker/venv figés |
| Dépendance à Internet / API externes | Tout en local ; kit hors-ligne ; plan B |
| Modèle trop gros → latence énorme | SLM quantifié (≤ 4B si CPU), cache, `max_tokens` limité |
| Réponses sans source ou inventées | Prompt strict + seuil de similarité + réponse « je ne sais pas » |
| Pas de jeu d'évaluation | 30–50 questions réelles dès le 08/12 |
| Données de mauvaise qualité (OCR, doublons) | Nettoyage + dédoublonnage par hash + inspection manuelle d'échantillons |
| Langues locales : promesses excessives | Annoncer clairement le niveau réel (ex. « interface FR, entrée Éwé expérimentale ») |
| Surcharge de périmètre | Gel du périmètre le 17/12, backlog « après bootcamp » |
| Interface et moteur non synchronisés | Contrat d'API figé tôt + mock de l'API pour l'équipe Interface |
| Ne pas documenter | 15 min de journal chaque soir ; README mis à jour à chaque PR |
| Fatigue / sprint final raté | Prévoir du repos ; sauvegardes ; ne pas changer de modèle après le gel |

---

## 12. Rôle dans l'équipe : comment être un data scientist utile

1. **Rendre les données utilisables** pour tous (schéma clair, manifeste, exemples).
2. **Donner de la visibilité** : un tableau de bord d'évaluation partagé.
3. **Protéger la qualité** : citations exactes, refus correct, pas d'hallucinations en démo.
4. **Faire le pont** : traduire les besoins du terrain en exigences techniques, et les limites techniques en langage simple.
5. **Documenter pour la suite** : Communalis est une construction progressive — ton travail doit pouvoir être repris par d'autres.
6. **Partager** : le programme valorise « la documentation et le partage des connaissances » — prévois un mini-atelier ou une fiche pratique pour les autres participants.

---

## 13. Ressources d'apprentissage et de référence

**Contexte HubCity / Communalis**
- Site HubCity : https://hubcity.africa/
- WoeLab / L'Africaine d'Architecture / travaux de Sénamé Koffi Agbodjinou (LinkedIn, Instagram, Facebook liés dans le programme)
- Concepts à rechercher : *néovernaculaire*, *communalisme digital*, *LowHighTech*, *capital numérique collectif*

**RAG & LLM locaux**
- Documentation **Ollama** (modèles, API) ; **llama.cpp** (GGUF, quantification)
- Documentation **LlamaIndex** / **LangChain** / **LangGraph**
- Documentation **ChromaDB**, **FAISS**, **Qdrant**
- Hugging Face : *sentence-transformers*, modèles `multilingual-e5`, `bge-m3`
- **RAGAS** / **DeepEval** pour l'évaluation de RAG
- Articles de référence : *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks* (Lewis et al., 2020) ; *Lost in the Middle* (Liu et al., 2023) ; *E5 : Text Embeddings by Weakly-Supervised Contrastive Pre-training*

**Langues africaines / NLP**
- **NLLB-200** (Meta) pour la traduction ; **Masakhane** (communauté NLP africain) ; **Lacuna Fund**, **AfriSenti**, **MasakhaNER**
- Jeux de données et modèles sur Hugging Face pour Éwé/Kabiyè (rechercher *ewe*, *kabiye*, *togo*)

**IoT / Edge / Vision**
- **MQTT / Mosquitto**, **Node-RED**, **InfluxDB**, **Raspberry Pi**, **ESP32**
- **Ultralytics YOLO**, **OpenCV**, **ONNX Runtime**, **TensorFlow Lite**

**Données & éthique**
- Principes **FAIR** et **CARE** (gouvernance des données autochtones/communautaires)
- Modèles de **Data Cards** et **Model Cards** (Google / Hugging Face)

**Outils de travail**
- Git/GitHub (conventions *Conventional Commits*), Docker, Makefile, `uv`
- Notion/Markdown pour le journal ; draw.io / Excalidraw / Mermaid pour les schémas d'architecture

---

## 14. Mini-glossaire

| Terme | Définition rapide |
|---|---|
| **IA de milieu / intelligence territoriale** | IA ancrée dans un lieu : ses données, acteurs, connaissances et capteurs |
| **SLM** | Small Language Model : petit modèle de langage, exécutable localement |
| **World Model** | Représentation interne d'un environnement physique, construite par perception |
| **Wet Computing** | Calcul à partir de substrats biologiques (horizon de recherche) |
| **RAG** | Génération augmentée par recherche de documents |
| **Géo-RAG** | RAG filtré/enrichi par la localisation ou des données de capteurs |
| **Embedding** | Vecteur numérique représentant le sens d'un texte |
| **Chunk** | Segment de document indexé |
| **Quantification** | Compression d'un modèle (ex. 4 bits) pour réduire mémoire/latence |
| **LowHighTech** | Mobiliser la technologie pertinente (simple ou avancée) selon le contexte |
| **WoeLab** | Laboratoire d'innovation ouverte de HubCity, à Lomé |
| **Machine cible** | Ordinateur sur lequel le prototype tournera lors de la démo |

---

## 15. Checklist finale « prêt pour le bootcamp »

- [ ] Environnement : Python, Docker, Git, Ollama OK
- [ ] 1–2 LLM locaux + 1 modèle d'embeddings multilingue en cache
- [ ] Mini-RAG fonctionnel sur 3 documents (section 7)
- [ ] Repo template + Makefile + Dockerfile prêts
- [ ] Kit hors-ligne sur clé USB / disque externe
- [ ] Liste de questions pour les intervenants (section 10)
- [ ] Gabarits fiche de cadrage / data card / journal copiés
- [ ] Matériel : laptop, chargeur, multiprise, carnet
- [ ] Prêt à proposer : **un** scénario réaliste, **une** charte de données, **un** contrat d'API

> **Mantra du bootcamp** : *Comprendre le terrain → un scénario simple → des données autorisées → un pipeline de bout en bout tôt → évaluer → documenter → démontrer.*

Bon bootcamp ! 
