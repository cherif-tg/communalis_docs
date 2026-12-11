# Kiosk Kollectif : étude technique

Pour chaque cas : le pipeline, les données, les outils, la méthode pas à pas, les critères d'acceptation et la faisabilité selon la [grille commune](/faisabilite/#grille-de-faisabilite). Les pipelines et critères marqués **[Kiosk]** viennent du document de l'équipe ; le reste est la proposition de l'étude.

::: info Noms de tables et de colonnes
Les extraits SQL et Python suivent les noms d'entités du document Kiosk (`Tool`, `Warehouse`, `Reservation`, `ReservationTool`…). Les noms exacts des colonnes (`warehouseId`, `startDate`…) sont à aligner sur le schéma Prisma réel avant usage.
:::


## Synthèse

| Cas | Données | Technique | Ressources | Délai | Risque | Charge estimée | Verdict |
|---|---|---|---|---|---|---|---|
| UC1 · Chat et proximité | Moyenne | Élevée | Élevée | Élevée | Moyen | 7 j-p | **Faisable au bootcamp** |
| UC2 · Recherche visuelle | Moyenne | Élevée | Élevée | Moyenne | Faible | 4 j-p | Faisable en pilote |
| UC3 · Fiche déposant | Élevée | Moyenne | Moyenne | Moyenne | Moyen | 5 j-p | Faisable en pilote |
| UC4 · Analyse territoriale | Faible | Élevée | Élevée | Moyenne | Moyen | 5 j-p | Après 1 à 3 mois de journal |
| UC5 · Prévision de la demande | Faible | Moyenne | Élevée | Faible | Moyen | 7 j-p | Bloqué : historique et stock |

Pour Données, Technique, Ressources et Délai, « Élevée » est favorable ; pour le Risque, « Élevé » est défavorable. Charges en jours-personne, estimations à affiner avec l'équipe Kiosk.

## UC1 · Chat et recherche de proximité {#uc1}

### Pipeline

```
Besoin en langage courant + dates
  └─► 1. Intention : le modèle extrait la tâche et les matériaux (« fixer », « parpaing »)
  └─► 2. RAG sur les fiches de bonnes pratiques → catégories d'outils adaptées (+ consignes citées)
  └─► 3. Requête SQL : Tool × Category × Warehouse, sans réservation active sur les dates
  └─► 4. Tri par distance (Haversine) depuis la position arrondie de l'habitant
  └─► 5. Prix : dayprice × nombre de jours, affiché en FCFA et en WOE (1 WOE = 1 FCFA)
  └─► 6. Journal : une ligne SearchLog, même si aucun outil n'est trouvé
  └─► 7. Réponse : outils, kiosque, distance, prix, consignes sourcées, lien de réservation
```

Le modèle de langage ne fait que les étapes 1, 2 et la rédaction finale. Disponibilité, distance et prix sont calculés par du code : un modèle ne doit jamais « deviner » un stock ou un prix.

### Données

| Donnée | Source | État | Préparation |
|---|---|---|---|
| Catalogue d'outils | `Tool`, `Category` | Existe | Champs utiles : nom, catégorie, `dayprice`, kiosque |
| Kiosques | `Warehouse` | Existe | Latitude et longitude renseignées pour chaque kiosque |
| Réservations | `Reservation`, `ReservationTool` | Existe | Statuts bloquants : `accepted`, `picked_up`, `waiting_payment` |
| Fiches de bonnes pratiques | À rédiger par une personne compétente | N'existe pas | 20 à 40 fiches : tâche, matériau, outils, consignes de sécurité ; manifeste |
| Journal des recherches | `SearchLog` | À créer | Voir [Modèle de données](/solutions/kiosk/modele-de-donnees#searchlog) |
| Jeu d'évaluation | Équipe Kiosk + habitants | À recueillir | 30 besoins réels avec les outils attendus, 10 hors catalogue |

### Requête de disponibilité et de distance (PostgreSQL)

```sql
-- Outils d'une ou plusieurs catégories, libres sur la période, triés par distance
SELECT t.id, t.name, t.dayprice,
       w.id AS warehouse_id, w.name AS warehouse_name,
       2 * 6371 * asin(sqrt(
         power(sin(radians(w.latitude - $1) / 2), 2) +
         cos(radians($1)) * cos(radians(w.latitude)) *
         power(sin(radians(w.longitude - $2) / 2), 2)
       )) AS distance_km
FROM "Tool" t
JOIN "Warehouse" w ON w.id = t."warehouseId"
WHERE t."categoryId" = ANY($3)
  AND NOT EXISTS (
    SELECT 1
    FROM "ReservationTool" rt
    JOIN "Reservation" r ON r.id = rt."reservationId"
    WHERE rt."toolId" = t.id
      AND r.status IN ('accepted', 'picked_up', 'waiting_payment')
      AND r."startDate" <= $5     -- fin demandée
      AND r."endDate"   >= $4     -- début demandé
  )
ORDER BY distance_km
LIMIT 10;
-- $1 latitude, $2 longitude, $3 identifiants de catégories, $4 début, $5 fin
```

Deux périodes se chevauchent quand l'une commence avant la fin de l'autre et finit après son début : c'est la condition `startDate <= fin AND endDate >= début`.

### Outils

| Outil | Rôle | Pourquoi |
|---|---|---|
| Noyau Communalis (FastAPI, BM25, seuil) | RAG sur les fiches de bonnes pratiques | Déjà construit et testé |
| Ollama + Qwen2.5 3B | Extraction de l'intention, rédaction | Local, ≈ 2 Go de RAM |
| Fonction `search_tools(categories, début, fin, lat, lon)` | Disponibilité, distance, prix | Calcul exact, testable, sans IA |
| PostgreSQL (lecture seule) | Catalogue, kiosques, réservations | Base du Kiosk ; compte en lecture seule |
| Widget Communalis | Interface dans la plateforme Kiosk | Même charte que les autres solutions |

### Méthode

| N° | Étape | Actions | Livrable | Durée |
|---|---|---|---|---|
| 1 | Cadrer | 30 besoins réels + 10 hors catalogue, avec les outils attendus | Jeu d'évaluation | 0,5 j |
| 2 | Fiches | Rédaction et validation de 20 à 40 fiches de bonnes pratiques | Corpus Kiosk + manifeste | 2 j |
| 3 | Accès | Compte PostgreSQL en lecture seule ; coordonnées des kiosques | Connexion testée | 0,5 j |
| 4 | Fonction de recherche | Requête de disponibilité, distance, prix ; tests sur des réservations fictives | `search_tools` testée | 1 j |
| 5 | Orchestration | Intention → fiches → recherche → réponse ; refus si aucune fiche pertinente | Route `/v1/ask` Kiosk | 1,5 j |
| 6 | Évaluer et intégrer | Mesures, relecture des consignes, widget, démo | Rapport + démo | 1,5 j |

### Critères d'acceptation

- Les outils attendus figurent dans les 3 premières propositions pour ≥ 80 % des besoins du jeu d'évaluation.
- **Aucun outil indisponible** proposé sur les dates demandées (test automatique sur réservations fictives).
- 100 % des consignes de sécurité citent une fiche validée ; sinon « pas d'information validée ».
- Une ligne `SearchLog` par recherche, y compris sans résultat ; aucune position plus précise qu'environ 100 m.
- Latence p95 < 5 s.

## UC2 · Recherche visuelle {#uc2}

### Pipeline [Kiosk]

Pré-calcul hors ligne des vecteurs de toutes les photos `Tool.thumbnail` et `Tool.images` avec le modèle local **clip-ViT-B-32**, stockés dans `data/tools_embeddings.npz`. À réception d'une photo, calcul de son vecteur et extraction des 3 outils les plus proches par similarité cosinus.

```python
# Pré-calcul (à relancer quand le catalogue change)
import numpy as np
from PIL import Image
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("clip-ViT-B-32")

def build_index(photos: list[tuple[str, str]], out="data/tools_embeddings.npz"):
    """photos : liste de (tool_id, chemin_image)."""
    ids = [tool_id for tool_id, _ in photos]
    vecs = model.encode([Image.open(p).convert("RGB") for _, p in photos],
                        batch_size=16, normalize_embeddings=True)
    np.savez(out, ids=np.array(ids), vecs=vecs.astype(np.float32))

def top3(photo: Image.Image, index="data/tools_embeddings.npz"):
    data = np.load(index)
    q = model.encode([photo.convert("RGB")], normalize_embeddings=True)[0]
    scores = data["vecs"] @ q                      # cosinus (vecteurs normalisés)
    best = {}                                      # un outil peut avoir plusieurs photos
    for tool_id, s in zip(data["ids"], scores):
        best[tool_id] = max(best.get(tool_id, -1.0), float(s))
    return sorted(best.items(), key=lambda x: -x[1])[:3]
```

### Points d'attention

- **Jeu de test** : les 28 outils de test doivent être photographiés comme le ferait un habitant (autre angle, autre lumière), pas avec les photos du catalogue, sinon la mesure est faussée.
- Un outil a souvent plusieurs photos : on garde le meilleur score par outil (fait dans `top3`).
- Afficher un message neutre si le meilleur score est faible plutôt que trois propositions sans rapport.
- CLIP ViT-B-32 tourne sur CPU (≈ 600 Mo) ; quelques dixièmes de seconde par image.
- La photo envoyée est traitée en mémoire et n'est pas conservée.

### Méthode

| N° | Étape | Livrable | Durée |
|---|---|---|---|
| 1 | Exporter les photos du catalogue et constituer le jeu de test de 28 outils (photos prises sur place) | Images + jeu de test | 1 j |
| 2 | Pré-calcul des vecteurs, fonction `top3`, seuil de score minimal | Index `.npz` | 1 j |
| 3 | Mesure de la précision Top-3, analyse des erreurs | Rapport | 0,5 j |
| 4 | Écran d'envoi de photo, confirmation obligatoire, renvoi vers la réservation existante | Pilote | 1,5 j |

### Critères d'acceptation

- **[Kiosk]** Précision Top-3 ≥ 85 % sur les 28 outils de test.
- **[Kiosk]** Aucune réservation possible sans le clic « Oui, c'est bien cet outil ».
- Aucune photo d'utilisateur conservée sur le serveur.

## UC3 · Fiche déposant {#uc3}

### Pipeline [Kiosk]

Le déposant renseigne un nom approximatif, l'état visuel et une photo. Le modèle génère un titre normalisé, choisit la catégorie et rédige une description structurée en Markdown. Tout champ manquant reçoit le badge **« À compléter »**. Après validation par le déposant, `POST /tool-requests` crée la demande avec `status = 'pending'`.

### Proposition technique

- **La photo n'est pas lue par un petit modèle de langage textuel.** Pour en tirer quelque chose sans modèle multimodal lourd, réutiliser l'index de UC2 : la catégorie de l'outil du catalogue le plus proche devient une **suggestion** de catégorie.
- **Sortie structurée** : le modèle répond en JSON validé par un schéma ; les spécifications non fournies par le déposant restent vides et sont marquées « À compléter ».

```python
from pydantic import BaseModel, Field

class ToolRequestDraft(BaseModel):
    name: str = Field(description="Titre normalisé, à partir du nom donné")
    categoryId: str | None = Field(description="Catégorie choisie dans la liste fournie, sinon null")
    condition: str = Field(description="État déclaré par le déposant, recopié")
    description: str = Field(description="Markdown, uniquement à partir des informations fournies")
    missing: list[str] = Field(description="Caractéristiques absentes : puissance, voltage, poids…")
```

- **Contrôle d'honnêteté automatique** : tout nombre avec unité (W, V, kg, mm…) présent dans la description doit apparaître dans la saisie du déposant ; sinon la fiche est rejetée et régénérée.

### Méthode

| N° | Étape | Livrable | Durée |
|---|---|---|---|
| 1 | Migration Prisma : `categoryId` et `condition` sur `ToolRequest` | Migration | 0,5 j |
| 2 | Consigne, schéma JSON, liste fermée des catégories | Générateur de brouillon | 1,5 j |
| 3 | Suggestion de catégorie par l'index de UC2 | Fonction testée | 0,5 j |
| 4 | Contrôle d'honnêteté et badge « À compléter » | Validation | 1 j |
| 5 | Écran de vérification, appel `POST /tool-requests`, tests sur 20 saisies réelles | Pilote | 1,5 j |

### Critères d'acceptation

- **[Kiosk]** Aucune caractéristique technique inventée sur les 20 saisies de test (contrôle automatique + relecture).
- **[Kiosk]** Création effective d'une ligne `ToolRequest` avec `status = 'pending'`.
- Catégorie correcte dans ≥ 85 % des cas ; aucune création sans validation du déposant.

## UC4 · Analyse territoriale {#uc4}

### Pipeline [Kiosk]

Agrégation SQL ou pandas qui croise `Reservation` (demande satisfaite) et `SearchLog` où `hasMatch = false` (demande frustrée), par kiosque et par catégorie, sur 7 jours, 1 mois ou 3 mois. Le modèle de langage produit une note avec trois recommandations prioritaires par quartier, **à partir des seuls chiffres agrégés**.

```sql
-- Demande frustrée par kiosque et catégorie sur la période
SELECT "warehouseId", "categoryId", count(*) AS recherches_sans_resultat
FROM "SearchLog"
WHERE "hasMatch" = false
  AND "createdAt" >= now() - $1::interval   -- '7 days', '1 month', '3 months'
GROUP BY "warehouseId", "categoryId";
```

### Garde-fous techniques

- **Dédoublonnage** : une même demande répétée plusieurs fois dans la journée compte une fois.
- **Seuil** : pas de recommandation pour une catégorie et un quartier avec moins de 5 événements sur la période.
- **Chiffres vérifiés** : la note reçoit le tableau agrégé et rien d'autre ; chaque nombre qu'elle cite est comparé au tableau avant affichage.
- **Source** : chaque carte indique la table, la période et la date de calcul.

### Méthode

| N° | Étape | Livrable | Durée |
|---|---|---|---|
| 1 | Activer `SearchLog` (UC1) et laisser le journal se remplir | Données | dès UC1 |
| 2 | Requêtes d'agrégation, dédoublonnage, seuils | Vue agrégée | 1,5 j |
| 3 | Graphiques par quartier, 7 j / 1 mois / 3 mois, source sur chaque carte | Tableau de bord | 2 j |
| 4 | Note du modèle + vérification des chiffres | Synthèse | 1,5 j |

### Critères d'acceptation

- **[Kiosk]** Graphiques comparatifs par quartier sur 7 jours, 1 mois et 3 mois ; source explicite sur chaque carte.
- 100 % des chiffres de la note présents dans le tableau agrégé.
- Aucune donnée individuelle affichée.

## UC5 · Prévision de la demande {#uc5}

### Pipeline [Kiosk]

Séries hebdomadaires de réservations par outil et par kiosque, couplées à la météo historique de Lomé (Open-Meteo : précipitations journalières, température maximale). Modèle de régression linéaire régularisée ou lissage saisonnier (scikit-learn), prévision à 4 semaines avec fourchette basse et haute, comparée au stock.

### Points d'attention techniques

- **Historique** : une saisonnalité annuelle demande au moins 52 semaines de réservations. Avec moins, se limiter à une moyenne glissante et l'afficher comme telle.
- **Météo future** : la prévision météo ne couvre que les 16 prochains jours environ. Pour les semaines 3 et 4, utiliser la normale climatique de la semaine (moyenne des années passées), et le dire.
- **Référence** : comparer le modèle à une prévision naïve (même semaine de l'an dernier, ou moyenne des 4 dernières semaines) ; ne le retenir que s'il fait mieux en MAE.
- **Fourchette** : estimée à partir des erreurs passées du modèle (quantiles des résidus en validation glissante).
- **Stock** : la comparaison exige une quantité par kiosque ; voir [WarehouseStock](/solutions/kiosk/modele-de-donnees#warehousestock).

### Méthode

| N° | Étape | Livrable | Durée |
|---|---|---|---|
| 1 | Tables `WeatherObservation`, `DemandForecast`, stock | Migration | 0,5 j |
| 2 | Import météo historique (Open-Meteo) et séries hebdomadaires | Jeu d'entraînement | 1,5 j |
| 3 | Références naïves, modèle Ridge avec variables météo et calendrier, validation glissante | Rapport de modèle | 2 j |
| 4 | Prévision à 4 semaines, fourchette, enregistrement dans `DemandForecast` | Tâche hebdomadaire | 1,5 j |
| 5 | Courbe + bande d'incertitude + alerte de dépassement du stock | Écran administrateur | 1,5 j |

### Critères d'acceptation

- **[Kiosk]** Courbe historique et projection avec bande d'incertitude ; alerte visuelle si la demande prévue dépasse le stock.
- Le modèle fait mieux que la prévision naïve (MAE) en validation glissante, sinon c'est la prévision naïve qui est affichée.
- La fourchette contient la valeur réelle dans environ 80 % des semaines testées.
