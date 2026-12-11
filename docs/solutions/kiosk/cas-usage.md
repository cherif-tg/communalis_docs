# Kiosk Kollectif : cas d'usage

Les cinq cas ci-dessous viennent du document de l'équipe Kiosk (codes LOC, DEP, ADM de son cahier des charges). L'étude Communalis y ajoute une priorité, l'apport de l'IA, la valeur, les risques et les garde-fous. Le détail technique est dans l'[Étude technique](/solutions/kiosk/etude-technique).

## Carte des cas

| Cas | Code Kiosk | Acteur | Priorité proposée | Correspondance avec l'étude initiale |
|---|---|---|---|---|
| [UC1 · Chat conversationnel et recherche de proximité](#uc1) | LOC-01 + LOC-03 | Habitant | **P0** | K1 « Quel outil pour mon travail ? » |
| [UC2 · Recherche visuelle d'outil](#uc2) | LOC-04 | Habitant | P1 | Nouveau |
| [UC3 · Création assistée de fiche déposant](#uc3) | DEP-02 | Déposant | P1 | Nouveau |
| [UC4 · Analyse territoriale et ciblage diaspora](#uc4) | ADM-01 | Administrateur | P1 | K3 « Dons de la diaspora ↔ besoins » |
| [UC5 · Prévision de la demande et corrélation météo](#uc5) | ADM-03 | Administrateur | P2 | K2 « Prévision de la demande » |

Le suivi de l'état des outils (K4 de l'étude initiale : usure, maintenance) reste en P2 et n'est pas repris par l'équipe à ce stade.

**Pourquoi cet ordre.** UC1 réutilise le noyau RAG déjà construit et répond au besoin premier des habitants. UC2, UC3 et UC4 sont réalisables rapidement mais dépendent d'images ou de données de recherche à accumuler. UC5 exige un historique de réservations d'au moins plusieurs mois et une quantité de stock que le schéma ne contient pas encore.

## UC1 · Chat conversationnel et recherche de proximité {#uc1}

*LOC-01 + LOC-03 · P0*

| | |
|---|---|
| **Description** | L'habitant écrit son besoin en langage courant et ses dates : « Je dois poser des tringles sur un mur en parpaing ce week-end ». Communalis répond par les outils adaptés, disponibles à ces dates, au kiosque le plus proche, avec le prix en WOE. |
| **Apport de l'IA** | Le modèle de langage extrait l'intention technique et interroge un petit corpus de **fiches de bonnes pratiques** pour trouver l'outil adapté (ex. perceuse à percussion + forets béton). Le reste est du calcul classique : disponibilité, distance, prix. |
| **Ce que fait le système** | Cherche dans `Tool`, `Category`, `Warehouse` ; écarte les outils déjà réservés (statuts `accepted`, `picked_up`, `waiting_payment`) sur les dates demandées ; trie par distance (Haversine) ; convertit le tarif journalier `dayprice` en WOE ; enregistre la recherche dans `SearchLog`, même sans résultat. |
| **Valeur** | L'habitant trouve l'outil sans connaître son nom ni le catalogue ; moins de déplacements inutiles ; chaque recherche sans résultat devient une information pour les dons (UC4). |
| **Risques** | Consigne de sécurité inventée ; recommandation d'un outil inadapté ; journal des recherches qui deviendrait un historique de la personne. |
| **Garde-fous** | Consignes tirées **uniquement** des fiches validées, sinon « pas d'information validée » ; outils proposés seulement s'ils sont au catalogue ; position arrondie et pas d'identifiant utilisateur dans le journal (voir [Modèle de données](/solutions/kiosk/modele-de-donnees#searchlog)). |

## UC2 · Recherche visuelle d'outil {#uc2}

*LOC-04 · P1*

| | |
|---|---|
| **Description** | Un habitant qui ne connaît pas le nom technique d'un outil envoie une photo depuis son ordinateur ; Communalis propose les trois outils du catalogue qui lui ressemblent le plus. |
| **Apport de l'IA** | Un modèle de vision local (CLIP ViT-B-32) transforme chaque photo en vecteur ; la recherche compare la photo de l'habitant aux photos du catalogue par similarité. |
| **Valeur** | Lève la barrière du vocabulaire technique, utile pour les habitants peu familiers du bricolage. |
| **Risques** | Mauvaise identification menant à une mauvaise réservation ; conservation des photos envoyées. |
| **Garde-fous** | **Aucune réservation directe** tant que l'habitant n'a pas confirmé « Oui, c'est bien cet outil » ; la réservation passe ensuite par le processus existant du Kiosk ; la photo envoyée est traitée en mémoire et n'est pas conservée. |
| **Critère de l'équipe** | Précision Top-3 ≥ 85 % sur un jeu de test de 28 outils. |

## UC3 · Création assistée de fiche déposant {#uc3}

*DEP-02 · P1*

| | |
|---|---|
| **Description** | Un déposant (artisan, membre de la diaspora) donne un nom approximatif, l'état visuel et une photo. Communalis propose un titre normalisé, une catégorie et une description structurée ; le déposant vérifie et valide ; la demande est créée avec le statut `pending`. |
| **Apport de l'IA** | Normalisation du nom, choix de la catégorie, rédaction d'une description structurée en Markdown. |
| **Règle d'honnêteté** | Le modèle n'invente **aucune** spécification absente (puissance, voltage, poids). Tout champ manquant reçoit le badge orange **« À compléter »**. |
| **Valeur** | Des fiches de dépôt propres et comparables ; moins de travail de saisie pour les déposants et de correction pour les administrateurs. |
| **Risques** | Caractéristique inventée, qui pourrait conduire à un usage dangereux ; mauvaise catégorie. |
| **Critères de l'équipe** | Aucune caractéristique technique inventée ; création effective d'une ligne dans la table `ToolRequest`. |

## UC4 · Analyse territoriale et ciblage diaspora {#uc4}

*ADM-01 · P1*

| | |
|---|---|
| **Description** | Les administrateurs voient, par quartier et par catégorie, la demande satisfaite (réservations) et la demande frustrée (recherches sans résultat), sur 7 jours, 1 mois ou 3 mois, et reçoivent trois recommandations d'équipement prioritaires par quartier. |
| **Apport de l'IA** | L'analyse est du calcul classique (SQL, pandas). Le modèle de langage rédige une note de synthèse **exclusivement à partir des chiffres agrégés**. |
| **Valeur** | Les dons de la diaspora vont là où les besoins sont réels et répétés. |
| **Risques** | Recommandation fondée sur peu de données ; chiffres déformés par la synthèse ; recherches répétées par une même personne qui gonflent un besoin. |
| **Garde-fous** | Source des données affichée sur chaque carte ; chaque chiffre de la note vérifié contre le tableau ; seuil minimal d'événements avant de recommander ; recherches dédoublonnées. |
| **Critères de l'équipe** | Graphiques comparatifs par quartier sur 7 jours, 1 mois et 3 mois ; source explicite sur chaque carte. |

## UC5 · Prévision de la demande et corrélation météo {#uc5}

*ADM-03 · P2*

| | |
|---|---|
| **Description** | Anticiper la demande d'outils sur les quatre prochaines semaines, par outil et par kiosque, et alerter quand la demande prévue dépasse le stock. |
| **Apport de l'IA** | Un modèle statistique (régression linéaire régularisée ou lissage saisonnier, scikit-learn) apprend sur l'historique hebdomadaire des réservations et la météo réelle de Lomé (Open-Meteo : pluie, température maximale), et produit une prévision avec une fourchette basse et haute. |
| **Valeur** | Moins de ruptures pendant les périodes chargées ; meilleure répartition des outils entre kiosques. |
| **Risques** | Prévision trompeuse si l'historique est trop court ; alerte impossible sans quantité de stock. |
| **Garde-fous** | Fourchette d'incertitude toujours affichée ; comparaison avec une prévision naïve ; aucune décision automatique (l'alerte est visuelle, l'administrateur décide). |
| **Critères de l'équipe** | Courbe historique + projection avec bande d'incertitude ; alerte visuelle si la demande prévue dépasse le stock du kiosque. |

::: warning Prérequis de UC5
Le schéma actuel ne contient pas de quantité de stock. Voir [Modèle de données : WarehouseStock](/solutions/kiosk/modele-de-donnees#warehousestock).
:::
