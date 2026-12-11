# Communalis dans les quatre solutions

Communalis est le même service pour toutes les solutions HubCity : un seul noyau (API, recherche, seuil de refus, génération locale), branché par widget, API REST ou MCP. Ce qui change d'une solution à l'autre : **le corpus, les données, les lignes rouges et les cas d'usage**. Chaque onglet ci-dessus détaille ce travail, solution par solution, avec la même structure :

| Page | Contenu |
|---|---|
| **Vue d'ensemble** | La solution, ce que Communalis y apporte, ses limites, l'état de l'étude |
| **Cas d'usage** | Les usages retenus, leur priorité, l'apport de l'IA, la valeur et les risques |
| **Étude technique** | Données, outils, méthode pas à pas, critères d'acceptation, faisabilité |
| **Intégration** | Équipe, mode de branchement, données à obtenir, lignes rouges, questions types |

## Vue d'ensemble

| Solution | Ce que fait Communalis | Cas prototypé au bootcamp (P0) | Cas étudiés | État de l'étude |
|---|---|---|---|---|
| [**SysWoe**](/solutions/syswoe/) · monnaie locale WOE | Explique les règles de la monnaie, rapproche offres et demandes du quartier | Assistant de la charte et de l'adhésion | 6 | Étude technique complète |
| [**SCoPE**](/solutions/scope/) · collecte du plastique | Répond sur le tri, EcoBeep et les points ; lit l'état des kits connectés | Assistant de tri (+ capteurs simulés) | 5 | Étude technique de premier niveau |
| [**Kiosk Kollectif**](/solutions/kiosk/) · prêt d'outils | Traduit un besoin en outils disponibles au kiosque le plus proche ; aide les déposants ; analyse la demande | Chat et recherche de proximité | 5 | Étude technique complète, modèle de données |
| [**PLUS**](/solutions/plus/) · réseau social culturel | Guide culturel conversationnel, assistance aux créateurs, alertes météo | Guide culturel conversationnel | 12 | Étude technique complète |

## Ce qui est commun

- **Un seul contrat d'API** (`POST /v1/ask`), une clé par solution ; le périmètre et les lignes rouges sont appliqués par le serveur ([ADR 0004](/adr/0004-contrat-api-commun)).
- **Réponses sourcées ou refus** : seuil de pertinence de 0,45, citations obligatoires ([ADR 0001](/adr/0001-rag-avant-entrainement)).
- **Local d'abord** : tout fonctionne hors ligne sur une machine du WoeLab, sauf ce qui exige des données externes comme la météo ([ADR 0002](/adr/0002-local-first)).
- **Pas de profilage** : aucune donnée de comportement individuel n'entre dans l'IA ([ADR 0005](/adr/0005-pas-de-profilage)).
- **Ponts entre solutions** : les points SCoPE et les tarifs Kiosk s'expriment en WOE (1 WOE = 1 FCFA, passerelle SysWoe) ; un événement PLUS peut se payer en WOE.

La méthode de tri des cas d'usage est décrite dans [Cas d'usage : méthode](/cas-usage/), la grille de faisabilité et le socle technique dans [Faisabilité : synthèse](/faisabilite/).
