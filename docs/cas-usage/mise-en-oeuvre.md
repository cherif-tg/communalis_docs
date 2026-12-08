# Mise en œuvre commune

## Outils d'implémentation

Une pile légère, libre et locale.

| Couche | Outil retenu | Alternative | État |
|---|---|---|---|
| API et passerelle | FastAPI, clé par solution, lignes rouges | — | Fait |
| Recherche | BM25 sans dépendance | multilingual-e5-small, bge-m3 | Fait / option |
| Génération | Ollama + Qwen2.5 3B (4 bits) | Llama 3.2 3B, Gemma ; extractif | Option prête |
| Corpus | Manifeste JSONL, ingestion, empreintes | — | Fait |
| Géodonnées | SQLite + SpatiaLite | PostGIS | À faire |
| Intégration | Widget JS, API REST, serveur MCP | — | Widget fait, MCP à faire |
| Connecteurs | MongoDB (PLUS), API SysWoe | Export JSON | À faire |
| Planification | cron + notifications PLUS | — | À faire |
| Évaluation | Recall@k, refus, latence | RAGAS | Fait |
| Déploiement | Docker Compose | Installation directe | Prêt |

« Fait » = présent dans le dépôt Communalis et testé.

## Données nécessaires

Pas de bonne IA sans données propres et consenties.

| Donnée | Solution | Détenteur | Sensibilité | Statut |
|---|---|---|---|---|
| Fiches acteurs, lieux, événements | PLUS | Équipe PLUS | Public après consentement | Export MongoDB à obtenir |
| Plein air ou non, lieux couverts | PLUS | Créateurs | Public | Champ à ajouter |
| Prévisions météo | PLUS | API externe | Public | À brancher |
| Charte, règles, FAQ | SysWoe | Équipe SysWoe | Public | Textes écrits à obtenir |
| Commerçants partenaires, quartiers | SysWoe | Équipe SysWoe | Interne, public sur accord | À collecter |
| Annonces offres et demandes | SysWoe | Membres | Interne | N'existe pas encore |
| Transactions | SysWoe | Équipe SysWoe | **Sensible** | Jamais dans le corpus ; agrégats seulement |
| Questions réelles d'évaluation | Les deux | Équipes | Interne | 20 par solution à recueillir |

**Règle** : aucun document n'entre dans Communalis sans sa ligne de manifeste (provenance, licence, consentement, sensibilité et empreinte). Tout retrait demandé est traité en priorité.

## Déploiement et inférence

Local d'abord : une machine au WoeLab, quatre modes d'inférence.

**Machine locale** : Docker Compose (un fichier, un démarrage), API Communalis (FastAPI, port 8000), index et corpus (chunks, manifeste, géodonnées), Ollama (SLM quantifié, chargé au démarrage).

| RAM | Ce qui tourne |
|---|---|
| 4 Go | Mode extractif |
| 8 Go | SLM ≤ 3 B quantifié |
| 16 Go ou petit GPU | Confortable |

| Mode | Quand | Cas | Latence visée |
|---|---|---|---|
| Temps réel | Question posée dans l'app | 1+2, Y1, Y2, Y5 | < 5 s (SLM), < 0,5 s (extractif) |
| En flux | Réponse longue | Guide, charte | Premier mot < 2 s |
| Planifié | Toutes les 6 h ; chaque nuit | 6+9 (météo), réindexation | Sans contrainte |
| Sur événement | Création d'une fiche | 7, 8, 12 | < 10 s, brouillon |

**Sans Internet** : tout fonctionne hors ligne, sauf la prévision météo. Si le modèle ne répond pas, repli automatique sur la réponse extractive, toujours sourcée.

## Évaluation et gouvernance

| Seuil | Mesure |
|---|---|
| **≥ 0,85** | Recall@4 : la bonne source dans les 4 premiers passages |
| **≥ 0,90** | Refus correct sur les questions hors corpus |
| **100 %** | Réponses sourcées : aucune réponse sans citation |
| **< 5 s** | Latence sur la machine cible |

- **L'équipe de chaque solution** valide le corpus, les formulations et les lignes rouges.
- **Les membres** peuvent demander le retrait d'un document les concernant.
- **Le journal** garde une empreinte des questions, jamais leur contenu.
- **Toute action d'écriture (v2)** attend la confirmation d'une personne.

## Feuille de route

| Période | Étape | Contenu |
|---|---|---|
| 1–7 déc. | Cadrage | Cas d'usage triés ; corpus et manifeste ; noyau RAG en place |
| 8–14 déc. | Brancher | Connecteurs PLUS et SysWoe ; Guide culturel et Assistant de la charte ; première évaluation |
| 15–22 déc. | Démontrer | Gel le 17 décembre ; widget dans les deux solutions ; démonstration finale |
| Après | Piloter | P1 : météo, créateurs, mise en relation ; geo-RAG et MCP ; agent v2 avec confirmation |

Chaque démonstration P0 montre : une réponse citée, un refus honnête, un filtre (solution ou quartier) et le fonctionnement hors ligne.

## Quatre décisions pour avancer

1. **Valider les deux cas P0** : Guide culturel (PLUS) et Assistant de la charte (SysWoe).
2. **Ouvrir l'accès aux données** : export MongoDB de PLUS ; règles écrites de SysWoe.
3. **Valider les reformulations** : cas 1, 4 et 11 de PLUS ; Y3 de SysWoe.
4. **Fixer la machine cible** : elle décide du modèle de génération et de la latence.
