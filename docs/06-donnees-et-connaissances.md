# 06 — Données et connaissances : collecter, structurer, stocker, gouverner

Complète la *Fiche collecte et stockage* du dossier de préparation, appliquée ici aux quatre solutions.

## 1. Principe

On ne collecte pas « des données » : on collecte ce qui permet de répondre aux **questions réelles** d'un scénario (doc 03). On commence donc par écrire 30 à 50 questions d'utilisateurs, puis on cherche les sources qui y répondent.

## 2. Ce qu'on collecte, par solution

| Solution | Corpus textuel prioritaire | Données structurées | Autres |
|---|---|---|---|
| **PLUS** | Fiches acteurs (biographies, activités), fiches lieux, événements, textes d'expositions, CGU, politique de confidentialité | Table acteurs / lieux / événements avec `zone`, dates, catégories | Coordonnées GPS des lieux |
| **SCoPE** | Processus de collecte, matières acceptées, règles de points, FAQ, partenaires de recyclage | Collectes (date, zone, poids), kits (id, état, dernier relevé), prix de rachat | Relevés capteurs (voir 3) |
| **SysWoe** | Charte collective, conditions d'adhésion, règles de conversion, crédits mutuels, FAQ, calendrier des Pop Up | Offres et demandes (catégorie, zone) — **jamais de soldes individuels** | — |
| **Kiosk** | Catalogue d'outils, **fiches d'usage et de sécurité par outil**, conditions de location, charte du don diaspora | Outils (id, état, disponibilité), réservations agrégées | Photos d'outils |
| **HubCity** | Vision, glossaire (LowHighTech, WoeLab, WOE…), organisation des WoeLabs | — | — |

**Point d'attention Kiosk** : les fiches de sécurité n'existent pas dans le document ; elles sont à **rédiger avec un artisan ou technicien et à faire valider** avant tout usage. Une IA qui improviserait des consignes de sécurité est un risque réel.

## 3. Données de capteurs (volet « monde réel »)

Format minimal d'un relevé :

| Champ | Exemple | Remarque |
|---|---|---|
| `sensor_id` | `scope-kit-0042` | Identifiant de kit, **sans lien nominatif** public |
| `ts_utc` | `2026-12-08T10:15:00Z` | ISO 8601, UTC |
| `metric` | `fill_level` | `fill_level`, `battery`, `rssi`… |
| `value` | `0.74` | Fraction 0–1 pour le remplissage |
| `unit` | `ratio` | Unité explicite |
| `zone` | `Apedokoe` | Maille de quartier, pas d'adresse |
| `quality_flag` | `ok` | `ok`, `suspect`, `missing`, `calibration` |

Règles : agréger à 15 minutes pour l'IA, détecter les trous (kit silencieux > 24 h), conserver l'horodatage d'ingestion. Stockage de démonstration : SQLite (schéma de la fiche de collecte et de stockage fournie séparément) ; TimescaleDB seulement si le volume le justifie.

Tant qu'aucun relevé réel n'est accessible, les démonstrations utilisent des **données simulées explicitement étiquetées**.

## 4. Manifeste du corpus (`data/manifest.jsonl`)

Une ligne par document source. Champs obligatoires (contrôlés par `communalis-validate-manifest`) : `doc_id`, `title`, `solution`, `source`, `license`, `consent`, `sensitivity`, `path`, `sha256`.

```json
{"doc_id":"plus-fiche-0007","title":"Fiche acteur — …","solution":"plus",
 "source":"Base PLUS, export du 2026-12-08","license":"CC-BY-SA (à confirmer)",
 "consent":"écrit — acteur informé","sensitivity":"public","zone":"Lomé","language":"fr",
 "path":"data/raw/plus/acteur_0007.md","sha256":"…"}
```

Un document dont le manifeste est incomplet, dont le hash ne correspond plus ou qui est « sensible » sans consentement **n'est pas indexé** : l'ingestion s'arrête et liste les erreurs.

## 5. Organisation du stockage

```
data/
├── raw/        brut, non versionné, jamais modifié
├── interim/    extractions intermédiaires (OCR, transcriptions)
├── processed/  chunks.jsonl — prêt pour la recherche, reconstructible
├── index/      index vectoriel (optionnel) — reconstructible
├── sample/     corpus de démonstration versionné (résumés)
├── eval/       questions d'évaluation
└── manifest.jsonl   registre de provenance — versionné, c'est la source de vérité
```

Règle : `raw/` + manifeste = vérité. Le reste se régénère avec `make ingest`.

## 6. Niveaux de sensibilité

| Niveau | Exemples | Règle |
|---|---|---|
| `public` | Fiches publiées sur PLUS, vision HubCity | Indexable, citable |
| `interne` | Synthèses de projet, procédures WoeLab | Indexable, mais usage limité au WoeLab / bootcamp tant que la licence n'est pas précisée |
| `sensible` | Données personnelles, messagerie, soldes, adresses, savoirs restreints | **Jamais renvoyé** par le moteur ; ne pas indexer sans décision explicite des détenteurs |

**Jamais dans le corpus** : messagerie privée PLUS, soldes et transactions individuelles SysWoe, adresses et noms des ménages SCoPE, pièces d'identité et paiements des emprunteurs Kiosk.

## 6 bis. Langues locales

- UTF-8 en normalisation NFC (caractères de l'éwé : ɖ, ɛ, ɔ, ŋ, ƒ, ʋ).
- Une ligne par paire parallèle, avec `source_lang`, `target_lang`, `valide_par_locuteur` (oui/non).
- Ne jamais mélanger traduction automatique et traduction validée sans étiquette.
- **À inventorier** : ressources publiques existantes (corpus parallèles, modèles de traduction multilingues) et travaux de la communauté d'IA africaine. Leur licence et leur qualité sont à vérifier avant usage.

## 7. Protocole de collecte (rappel)

1. Identifier la source et son propriétaire.
2. Obtenir l'autorisation et noter la finalité.
3. Copier le brut dans `raw/` ; calculer le hash.
4. Remplir **immédiatement** la ligne du manifeste.
5. Valider (`make validate`), ingérer (`make ingest`), relire 20 chunks au hasard.

## 8. Qualité et couverture

| Contrôle | Seuil |
|---|---|
| Manifeste complet | 100 % |
| Texte lisible, pas de caractères corrompus | 100 % |
| Doublons | 0 |
| Couverture des questions d'évaluation par une source | ≥ 85 % (le reste est marqué « hors corpus ») |
| Relecture humaine de 20 chunks | Aucun contresens |

Le **jeu d'évaluation précède la collecte massive** : il révèle quelles données manquent.

## 9. Gouvernance minimale à adopter le 4 décembre

1. **Propriétaire de chaque corpus** nommé (une personne côté solution).
2. **Droit de retrait** : tout document peut être retiré de l'index sur demande (suppression par `doc_id`).
3. **Finalité limitée** : usage pour Communalis uniquement, sauf accord.
4. **Hébergement local** par défaut ; aucune copie vers un service externe sans décision.
5. **Journal des consentements** (`data/consents.csv`).
6. **Revue** du manifeste avant le gel du 17 décembre.
