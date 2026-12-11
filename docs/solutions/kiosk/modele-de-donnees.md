# Kiosk Kollectif : modèle de données

Évolutions du schéma Prisma nécessaires aux cas d'usage. **[Kiosk]** = demandé par le document de l'équipe ; le reste est proposé par l'étude.

| Entité | Statut | Cas | Rôle |
|---|---|---|---|
| `Tool`, `Category`, `Warehouse`, `Reservation`, `ReservationTool`, `User`, `ToolRequest`, `AuditLog` | Existent | Tous | Catalogue, kiosques, réservations, demandes de dépôt |
| [`SearchLog`](#searchlog) | À créer **[Kiosk]** | UC1, UC4 | Journal des recherches, y compris sans résultat |
| [`ToolRequest` (+ 2 champs)](#toolrequest) | À modifier **[Kiosk]** | UC3 | Catégorie proposée et état déclaré |
| [`WeatherObservation`](#weatherobservation) | À créer **[Kiosk]** | UC5 | Météo historique |
| [`DemandForecast`](#demandforecast) | À créer **[Kiosk]** | UC5 | Prévisions produites |
| [`WarehouseStock`](#warehousestock) | À créer si besoin **[Kiosk]** | UC5 | Quantités par kiosque |
| `tools_embeddings.npz` | Fichier, pas une table **[Kiosk]** | UC2, UC3 | Vecteurs des photos du catalogue |

::: info À adapter
Les extraits ci-dessous supposent des identifiants `String` (`cuid()`). Prenez le type d'identifiant du schéma existant. Prisma exige aussi le champ inverse de chaque relation dans le modèle d'en face (`User`, `Category`, `Warehouse`, `Tool`) : ils sont indiqués en commentaire.
:::

## SearchLog {#searchlog}

Une ligne par recherche de UC1, même sans résultat. C'est la même entité pour UC4, avec trois champs de plus.

| Champ | Rôle | Origine |
|---|---|---|
| `id` | Identifiant | [Kiosk] |
| `userId` | Utilisateur (facultatif) | [Kiosk], voir l'avertissement |
| `query` | Demande exprimée | [Kiosk] |
| `requestedStartDate`, `requestedEndDate` | Dates demandées | [Kiosk] |
| `latitude`, `longitude` | Position de recherche | [Kiosk], arrondie |
| `hasMatch` | Résultat trouvé ou non | [Kiosk] |
| `categoryId` | Catégorie recherchée | [Kiosk] UC4 |
| `warehouseId` | Kiosque concerné (le plus proche) | [Kiosk] UC4 |
| `searchResultCount` | Nombre de résultats disponibles | [Kiosk] UC4 |
| `createdAt` | Date de la recherche | [Kiosk] |

```prisma
model SearchLog {
  id                 String     @id @default(cuid())
  userId             String?    // voir l'avertissement ci-dessous
  user               User?      @relation(fields: [userId], references: [id], onDelete: SetNull)
  query              String
  requestedStartDate DateTime?
  requestedEndDate   DateTime?
  latitude           Float?     // arrondie à 3 décimales (≈ 100 m)
  longitude          Float?
  hasMatch           Boolean
  searchResultCount  Int        @default(0)
  categoryId         String?
  category           Category?  @relation(fields: [categoryId], references: [id])
  warehouseId        String?
  warehouse          Warehouse? @relation(fields: [warehouseId], references: [id])
  createdAt          DateTime   @default(now())

  @@index([createdAt])
  @@index([warehouseId, categoryId, hasMatch])
}
// À ajouter en face : User { searchLogs SearchLog[] }
//                     Category { searchLogs SearchLog[] }
//                     Warehouse { searchLogs SearchLog[] }
```

::: warning Vie privée
Une ligne qui associe une personne, ce qu'elle cherche et sa position exacte devient un historique de cette personne, ce que Communalis s'interdit ([ADR 0005](/adr/0005-pas-de-profilage)). UC4 n'a besoin d'aucun identifiant. Recommandations :

- **ne pas renseigner `userId`** pour l'analyse, ou le supprimer du modèle ;
- **arrondir la position** à environ 100 m avant l'enregistrement (3 décimales) ;
- **ne pas copier** dans `query` de numéro de téléphone ou d'adresse : filtre avant enregistrement ;
- **durée de conservation** : 12 mois, puis agrégation et suppression des lignes.
:::

## ToolRequest {#toolrequest}

Les champs `name`, `description`, `thumbnail` et `images` existent déjà **[Kiosk]**. Ajouts :

| Champ | Rôle |
|---|---|
| `categoryId` | Catégorie proposée |
| `condition` | État déclaré de l'équipement |

```prisma
enum ToolCondition {
  NEUF
  TRES_BON
  BON
  USAGE
  A_REPARER
}

model ToolRequest {
  // … champs existants : id, name, description, thumbnail, images, status, userId …
  categoryId String?
  category   Category?      @relation(fields: [categoryId], references: [id])
  condition  ToolCondition?
}
// À ajouter en face : Category { toolRequests ToolRequest[] }
```

Une liste fermée (`enum`) évite que le modèle invente un état ; à défaut, un champ `String` avec une liste de valeurs vérifiée par l'API.

## WeatherObservation {#weatherobservation}

```prisma
model WeatherObservation {
  id             String   @id @default(cuid())
  date           DateTime @db.Date
  location       String   // ex. "Lomé" ; un point par zone suffit
  precipitation  Float    // mm sur la journée
  temperatureMax Float    // °C
  source         String   @default("open-meteo")

  @@unique([date, location])
}
```

## DemandForecast {#demandforecast}

```prisma
model DemandForecast {
  id              String    @id @default(cuid())
  toolId          String
  tool            Tool      @relation(fields: [toolId], references: [id])
  warehouseId     String
  warehouse       Warehouse @relation(fields: [warehouseId], references: [id])
  forecastDate    DateTime  @db.Date   // début de la semaine prévue
  predictedDemand Float
  lowerBound      Float
  upperBound      Float
  modelVersion    String               // pour comparer les versions du modèle
  createdAt       DateTime  @default(now())

  @@index([warehouseId, forecastDate])
}
// À ajouter en face : Tool { forecasts DemandForecast[] }, Warehouse { forecasts DemandForecast[] }
```

`modelVersion` est ajouté par l'étude : il permet de savoir quel modèle a produit une prévision et de mesurer ses erreurs après coup.

## WarehouseStock {#warehousestock}

Le schéma actuel ne contient pas de quantité de stock **[Kiosk]**. Deux cas :

1. **Chaque ligne `Tool` est un exemplaire physique** (une perceuse = une ligne) : pas de nouvelle table, le stock se calcule en comptant les outils d'un même modèle dans un kiosque.
2. **Une ligne `Tool` représente un modèle** disponible en plusieurs exemplaires : il faut une table de quantités.

```prisma
model WarehouseStock {
  id          String    @id @default(cuid())
  warehouseId String
  warehouse   Warehouse @relation(fields: [warehouseId], references: [id])
  toolId      String
  tool        Tool      @relation(fields: [toolId], references: [id])
  quantity    Int
  updatedAt   DateTime  @updatedAt

  @@unique([warehouseId, toolId])
}
```

À trancher avec l'équipe Kiosk avant de développer UC5 : la requête de disponibilité de UC1 en dépend aussi.

## Migration

```bash
npx prisma migrate dev --name communalis_kiosk
```

Ordre conseillé : `SearchLog` (UC1, il doit se remplir le plus tôt possible pour UC4), puis `ToolRequest`, puis les tables de UC5.
