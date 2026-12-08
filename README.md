# Communalis

**Intelligence territoriale (« IA de milieu ») de l'écosystème HubCity** — un noyau local, traçable et réutilisable qui apporte une intelligence commune aux solutions **SysWoe, SCoPE, Kiosk Kollectif et PLUS**.

> Projet porté par L'Africaine d'Architecture (LAA), HubCity et les WoeLabs. Développé pendant le **Bootcamp Communalis**, WoeLab Lomé, 1–22 décembre 2026.

Communalis n'est pas un chatbot généraliste. C'est une **couche d'intelligence** que les solutions appellent depuis leurs propres écrans, qui répond **uniquement à partir de connaissances locales autorisées**, **cite ses sources**, **refuse quand elle ne sait pas**, et **tourne sur une machine du territoire, sans Internet**.

## Ce que fait la version 0.1

| Fonction | État |
|---|---|
| Questions-réponses citées sur les corpus des solutions (RAG) | ✅ |
| Recherche BM25 sans dépendance (dense en option) | ✅ |
| Refus explicite hors corpus (seuil de pertinence) | ✅ |
| Périmètre par solution (clé d'API) et mode transversal | ✅ |
| Manifeste de provenance, licence, consentement, hash | ✅ |
| Journal d'audit sans contenu des questions | ✅ |
| Évaluation (Recall@k, refus correct, latence) | ✅ |
| Génération par SLM local (Ollama) avec repli automatique | ✅ (optionnel) |
| Capteurs / IoT, prévisions, outils de données | 🛠 prévu (doc 09, 10) |
| Éwé / kabiyè | 🛠 perspective (doc 06, 09) |

## Démarrage rapide

```bash
git clone <url-du-depot> communalis && cd communalis
python -m venv .venv && source .venv/bin/activate
make setup        # pip install -e ".[dev]"
make validate     # contrôle du manifeste (provenance, licence, hash)
make ingest       # manifeste -> data/processed/chunks.jsonl
make serve        # API sur http://localhost:8000  (documentation interactive : /docs)
```

Poser une question :

```bash
curl -s http://localhost:8000/v1/ask -H "Content-Type: application/json" \
  -d '{"question":"Comment fonctionne EcoBeep chez SCoPE ?","scope":"ecosystem"}'
```

Évaluer et tester :

```bash
make eval         # Recall@4, refus correct, latence
make test
```

Sans configuration, tout fonctionne **sans modèle ni Internet** (génération extractive). Pour activer un SLM local et la recherche dense : voir [docs/08-deploiement.md](docs/08-deploiement.md) et `.env.example`.

## Maquette interactive

Ouvrir [`docs/public/maquette/index.html`](docs/public/maquette/index.html) dans un navigateur, ou la page « Maquette » du site de documentation : l'application web de Communalis, l'icône flottante intégrée dans les quatre solutions, la version avancée (agent, geo-RAG) et la marque. **Les réponses y sont simulées** ; la maquette sert à discuter le parcours, pas à mesurer le moteur. Logo et jetons de design : [`docs/brand/`](docs/brand/index.md) ; widget d'intégration : [`widget/`](widget/communalis-widget.js).

## Site de documentation

Toute l'étude est publiée comme site statique (VitePress) :

```bash
npm install
npm run docs:dev      # http://localhost:5173
npm run docs:build    # sortie : docs/.vitepress/dist
```

Déploiement Vercel : importer le dépôt, les réglages sont lus dans `vercel.json`. Voir [docs/ressources/deploiement-site.md](docs/ressources/deploiement-site.md).

## Documentation d'étude

Le dossier [`docs/`](docs/README.md) contient l'étude complète : contexte, inventaire de l'existant, cas d'usage, contraintes, architecture, données, modèles et entraînement, déploiement, inférence, intégration, évaluation et gouvernance, plan du bootcamp, questions ouvertes, et les décisions d'architecture (`docs/adr/`).

## Structure du dépôt

```
communalis/
├── README.md · LICENSE · CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · CHANGELOG.md
├── pyproject.toml · Makefile · Dockerfile · docker-compose.yml · .env.example
├── package.json · vercel.json   site de documentation (VitePress, déployé sur Vercel)
├── .github/                      modèles d'issues et de PR, CI
├── docs/                         source du site de documentation
│   ├── index.md                  page d'accueil du site
│   ├── 01…14-*.md                dossier d'étude
│   ├── preparation/              guide de préparation, fiche de collecte des données
│   ├── cas-usage/                cas d'usage PLUS et SysWoe
│   ├── faisabilite/              étude de faisabilité et étude technique
│   ├── adr/                      décisions d'architecture
│   ├── integrations/             une fiche par solution (+ modèle)
│   ├── brand/                    logo (SVG), jetons de design, charte
│   ├── ressources/               maquette, présentations, glossaire
│   ├── public/                   maquette HTML, polices, logos, présentations .pptx
│   ├── .vitepress/               configuration et thème du site
│   └── journal.md                journal quotidien du bootcamp
├── widget/communalis-widget.js   icône flottante à intégrer dans les solutions
├── src/communalis/
│   ├── api/                      API FastAPI (/v1/ask, /v1/solutions, /health)
│   ├── engine/                   retriever, générateur, pipeline
│   ├── knowledge/                manifeste, ingestion
│   ├── connectors/               registre des solutions et de leurs lignes rouges
│   ├── eval/                     évaluation
│   ├── config.py · schemas.py
├── data/
│   ├── manifest.jsonl            registre de provenance (versionné)
│   ├── sample/                   corpus de démonstration (résumés)
│   ├── eval/questions.jsonl      jeu d'évaluation
│   └── raw/ interim/ processed/ index/   non versionnés (voir .gitignore)
└── tests/
```

## Principes

1. **Une réponse = des sources**, ou un refus honnête.
2. **Local d'abord** : aucune dépendance à un service distant dans le chemin de réponse.
3. **Pas de profilage** : on ne suit pas les utilisateurs ; les journaux ne contiennent pas leurs questions.
4. **Les communautés décident** de ce qui entre dans l'IA : consentement, retrait possible, lignes rouges déclarées par solution.
5. **LowHighTech** : le plus simple qui marche ; le plus avancé seulement si nécessaire et mesuré.

## Contribuer

Lire [CONTRIBUTING.md](CONTRIBUTING.md) et le [code de conduite](CODE_OF_CONDUCT.md). Pour signaler un problème de sécurité ou de données personnelles : [SECURITY.md](SECURITY.md).

## Licence

Code sous licence [MIT](LICENSE) **à titre provisoire** (voir [ADR 0006](docs/adr/0006-licence.md)). Les corpus et données ne sont pas couverts : chaque document garde sa licence, décrite dans `data/manifest.jsonl`.

## Équipes du bootcamp

| Équipe | Solution |
|---|---|
| 1 | Kiosk Kollectif |
| 2 | PLUS |
| 3 | SCoPE |
| 4 | SysWoe |
