# PLUS : cas d'usage

**PLUS** est le réseau social culturel « Lomé Plus » : acteurs, lieux, événements, expositions. Application Android, API Express.js et base MongoDB. Son éthique est affichée : **pas de pistage, pas de publicité, modération entre pairs, pas d'algorithme opaque**. Les 12 cas d'usage viennent des notes de l'équipe et sont passés au crible de cette éthique. Trois acteurs : utilisateur, créateur, administrateur.

## Carte des 12 cas

| N° | Cas | Acteur | Priorité | Note |
|---|---|---|---|---|
| 01 | Découvrir des sites | Utilisateur | **P0** | Selon la demande, pas le profil |
| 02 | Chat avec Communalis | Utilisateur | **P0** | Dans le périmètre de la communauté |
| 03 | Histoire des objets | Utilisateur | P1 | À partir de fiches documentées |
| 04 | Nouveaux profils | Utilisateur | Sous conditions | Annuaire thématique sur demande |
| 05 | Payer avec des Woé | Utilisateur | P1 | SysWoe encaisse, l'IA explique |
| 06 | Prédire les intempéries | Utilisateur | P1 | API météo et seuils d'alerte |
| 07 | Suggérer des contenus | Créateur | P1 | Brouillons relus par le créateur |
| 08 | Publier un événement et informer | Créateur | P1 | Publication après confirmation |
| 09 | Alternatives aux intempéries | Créateur | P1 | Lieux couverts proches |
| 10 | Idées rentables | Créateur | P2 | Données de fréquentation manquantes |
| 11 | Contrôler les usages | Administrateur | Sous conditions | Aide aux pairs, jamais de décision |
| 12 | Renseigner la base | Administrateur | P1 | Fiches validées par un humain |

Regroupements : cas 1 et 2 dans le **Guide culturel** ; cas 6 et 9 dans **Intempéries** ; cas 7, 8 et 12 dans l'**Assistant des créateurs**.

## Guide culturel conversationnel (cas 1 + 2) · P0

| | |
|---|---|
| **Description** | « Que voir à Bè ce week-end ? » Le visiteur pose sa question dans PLUS. Communalis répond à partir des fiches publiées, avec un lien vers chaque fiche citée. |
| **Apport de l'IA** | Comprend une question libre ; retrouve les fiches pertinentes, filtrées par quartier ; rédige une réponse courte et sourcée ; refuse s'il ne trouve rien de fiable. |
| **Outils** | Lecture MongoDB (fiches PLUS) ; BM25, multilingual-e5-small en option ; Ollama + Qwen2.5 3B quantifié ; API `/v1/ask` appelée par l'app Android. |
| **Données** | Fiches acteurs, lieux, événements, expositions publiées et consenties ; quartier et dates de chaque fiche ; 20 vraies questions pour l'évaluation. |
| **Valeur** | Faire découvrir la scène culturelle locale ; plus de visites pour les acteurs ; des réponses que chacun peut vérifier. |
| **Risques et garde-fous** | Profilage : exclu, aucune donnée d'historique. Réponse inventée : seuil + citations. Fiche obsolète : date affichée. Acteur non consentant : hors index. |
| **Déploiement et inférence** | Serveur local au WoeLab, CPU, hors ligne. Inférence en temps réel à chaque question (< 5 s visé). Index reconstruit chaque nuit depuis MongoDB. |

La seule modification de fond par rapport aux notes : « selon le profil » devient « selon la demande et le quartier », pour rester fidèle à l'éthique de PLUS.

## Intempéries : prévenir et proposer une solution de repli (cas 6 + 9) · P1

| | |
|---|---|
| **Description** | Avant un événement en plein air, Communalis surveille la prévision météo, prévient l'organisateur et les inscrits, et propose des lieux couverts proches. |
| **Apport de l'IA** | Pas de modèle météo maison : une API de prévision et des seuils (vent, pluie, orage). Recherche de lieux de repli par quartier. Rédaction du message d'alerte. |
| **Outils** | API Open-Meteo (gratuite) ou service national si accès ; tâche planifiée (cron) ; événements MongoDB ; notifications PLUS. |
| **Données** | Date, lieu, plein air ou non pour chaque événement ; lieux couverts : capacité, accès ; seuils d'alerte validés. |
| **Valeur** | Moins d'événements annulés au dernier moment ; sécurité des participants ; organisateurs mieux préparés. |
| **Risques et garde-fous** | Fausse alerte ou alerte manquée : source et incertitude affichées. Besoin d'Internet pour la prévision. Trop de notifications : plafond par événement. |
| **Déploiement et inférence** | Traitement planifié toutes les 6 h, renforcé à J-2 et J-1, puis notification. Sans connexion : aucune alerte plutôt qu'une alerte inventée. |

## Assistant des créateurs et de la base (cas 7 + 8 + 12) · P1

| | |
|---|---|
| **Description** | Le créateur décrit son événement en quelques phrases. Communalis propose une fiche structurée, des idées de contenu et le message d'annonce ; le créateur relit, corrige et publie. |
| **Apport de l'IA** | Transforme un texte libre en fiche (date, lieu, tarif, description) ; suggère des idées à partir des contenus de la communauté ; prépare annonces et rappels. |
| **Outils** | SLM local avec gabarits de fiche ; validation par schéma JSON ; API PLUS de création d'événement ; service de notifications. |
| **Données** | Schéma des fiches PLUS ; fiches exemplaires choisies par l'équipe ; calendrier des événements. |
| **Valeur** | Fiches plus complètes, base mieux renseignée ; gain de temps pour les créateurs ; annonces envoyées à temps. |
| **Risques et garde-fous** | Contenu inexact : relecture obligatoire. Uniformisation des styles. Droits sur textes et images. Aucune publication sans confirmation. |
| **Déploiement et inférence** | Inférence à la demande dans l'écran de création. Le brouillon n'est jamais publié seul. En v2, « créer un événement » est un outil en écriture, soumis à confirmation. |

## Les cas à faire plus tard, ou autrement

| Cas | Priorité | Ce que l'IA apporterait | Condition ou reformulation |
|---|---|---|---|
| 03 · Histoire des objets | P1 | Raconter l'histoire d'un objet exposé en langage simple | Seulement depuis des fiches documentées par des connaisseurs ; sinon « pas d'information validée » |
| 05 · Payer avec des Woé | P1 | Expliquer comment payer un événement en WOE | Le paiement passe par SysWoe (QR) ; l'IA n'initie jamais une transaction |
| 04 · Nouveaux profils | Sous conditions | Faire connaître des acteurs culturels | Annuaire par thème, consulté à la demande ; aucune suggestion tirée de l'historique |
| 10 · Idées rentables | P2 | Suggérer des idées d'activités viables | Données de fréquentation et de revenus à collecter ; risque de concurrence entre membres |
| 11 · Contrôler les usages | Sous conditions | Signaler aux pairs un contenu à examiner | Contraire à l'éthique de PLUS si l'IA décide ; aide transparente seulement si la communauté la demande |

## Risques éthiques et de sécurité

| Catégorie | Risques | Parade |
|---|---|---|
| **Éthique** | Profilage et recommandation opaque ; modération automatique ; uniformisation des contenus | Pas d'historique utilisé ; classement expliqué ; humain décisionnaire |
| **Vie privée** | Messagerie privée ; localisation des personnes ; traces des questions | Messagerie hors corpus ; quartier seulement ; journal par empreinte |
| **Sécurité** | Instructions cachées dans une fiche ; clé d'API exposée dans l'app ; abus du chat | Fiches traitées comme données ; relais serveur ; limite de débit |
| **Fiabilité** | Réponse inventée ; fiche obsolète ; fausse alerte météo | Seuil de refus ; date affichée ; source et incertitude citées |
| **Droits** | Acteurs cités sans accord ; images et textes protégés | Manifeste obligatoire ; droit de retrait traité en priorité |

Étude technique détaillée : [Faisabilité PLUS](/solutions/plus/etude-technique).
