# Kiosk Kollectif

*Équipe 1 · Solution de prêt d'outils · Mise à jour le 11 décembre 2026 à partir du document de cas d'usage de l'équipe Kiosk.*

## La solution

Kiosk Kollectif prête des outils (bricolage, jardinage, nettoyage) depuis des **kiosques de quartier** (conteneurs, appelés `Warehouse` dans la plateforme). Les habitants réservent un outil pour des dates données ; des artisans et des membres de la diaspora peuvent **déposer** des outils, avec une commission sur les locations. Les tarifs s'affichent aussi en **WOE** (1 WOE = 1 FCFA, passerelle SysWoe).

**Plateforme** [Source : document de l'équipe Kiosk] : base **PostgreSQL** gérée avec **Prisma** ; entités `Tool`, `Category`, `Warehouse`, `Reservation` (et `ReservationTool`), `User`, `ToolRequest`, `AuditLog` ; route `POST /tool-requests` pour les demandes de dépôt. La synthèse initiale du bootcamp évoquait Bubble : c'est désormais cette plateforme qui fait foi.

## Ce que Communalis apporte au Kiosk

| Pour qui | Ce que fait Communalis | Cas |
|---|---|---|
| **Habitant** | Traduit un besoin (« poser des tringles sur un mur en parpaing ») en outils disponibles au kiosque le plus proche, aux bonnes dates, avec le prix en WOE | [UC1](/solutions/kiosk/cas-usage#uc1) |
| **Habitant** | Identifie un outil à partir d'une photo quand on ne connaît pas son nom | [UC2](/solutions/kiosk/cas-usage#uc2) |
| **Déposant** (artisan, diaspora) | Transforme quelques informations en fiche de dépôt propre, sans rien inventer | [UC3](/solutions/kiosk/cas-usage#uc3) |
| **Administrateur** | Montre, par quartier, la demande satisfaite et frustrée, pour orienter les dons de la diaspora | [UC4](/solutions/kiosk/cas-usage#uc4) |
| **Administrateur** | Prévoit la demande à 4 semaines, en tenant compte de la météo, et alerte avant une rupture | [UC5](/solutions/kiosk/cas-usage#uc5) |

## Ce que Communalis ne fait pas ici

- Réserver ou payer à la place de l'utilisateur : la réservation passe par le processus existant du Kiosk.
- Donner une consigne de sécurité sans fiche validée par une personne compétente.
- Inventer une caractéristique technique (puissance, voltage, poids) dans une fiche de dépôt.
- Suivre les déplacements ou les recherches d'une personne identifiée.

## État de l'étude

| Élément | État |
|---|---|
| Cas d'usage | 5 cas décrits par l'équipe Kiosk, priorisés par l'étude |
| Étude technique | Pipeline, méthode, critères d'acceptation et faisabilité pour chaque cas |
| Modèle de données | 5 évolutions du schéma Prisma proposées, dont une table de journal des recherches |
| Point d'attention | Le schéma actuel **ne contient pas de quantité de stock** : indispensable pour UC5 |

Pages suivantes : [Cas d'usage](/solutions/kiosk/cas-usage) · [Étude technique](/solutions/kiosk/etude-technique) · [Modèle de données](/solutions/kiosk/modele-de-donnees) · [Intégration](/solutions/kiosk/integration)
