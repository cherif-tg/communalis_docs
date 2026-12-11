# PLUS

*Équipe 2 · Réseau social culturel « Lomé Plus ».*

## La solution

PLUS est une application Android qui cartographie les **acteurs, lieux, événements et expositions** culturels de Lomé [Source : synthèse du projet]. Code ouvert, instances locales possibles par quartier. Son éthique est affichée et structure tout le travail de Communalis : **pas de pistage, pas de publicité ciblée, modération collégiale entre pairs, pas d'algorithme opaque**.

**Plateforme** : application Android, API Express.js, base MongoDB.

## Ce que Communalis apporte à PLUS

| Pour qui | Ce que fait Communalis | Cas |
|---|---|---|
| **Visiteur, habitant** | Guide culturel conversationnel : « que voir à Bè ce week-end ? », réponse citée avec les fiches | 1 + 2 · **P0** |
| **Visiteur, organisateur** | Alerte météo avant un événement en plein air, et lieux couverts de repli | 6 + 9 · P1 |
| **Créateur** | Brouillon de fiche, idées de contenus, annonces et rappels, toujours relus | 7 + 8 + 12 · P1 |
| **Visiteur** | Histoire d'un objet exposé, depuis des fiches de connaisseurs | 3 · P1 |
| **Visiteur** | Explication du paiement d'un événement en WOE (le paiement passe par SysWoe) | 5 · P1 |

Douze cas ont été étudiés ; trois sont reformulés pour respecter l'éthique de PLUS (découverte selon la demande et non le profil, annuaire plutôt que suggestions de profils, aide aux modérateurs plutôt que contrôle automatique). Détail : [Cas d'usage](/solutions/plus/cas-usage).

## Ce que Communalis ne fait pas ici

- Recommander à partir de l'historique ou du profil d'une personne.
- Modérer à la place des pairs.
- Lire la messagerie privée, les likes ou les abonnements.

## État de l'étude

| Élément | État |
|---|---|
| Cas d'usage | 12 cas des notes de l'équipe, priorisés et passés au crible de l'éthique |
| Étude technique | Complète pour les cas P0 et P1 ; une fiche par cas pour les autres |
| Point bloquant | Export de la base MongoDB (lecture seule) et consentement des acteurs cités |

Pages suivantes : [Cas d'usage](/solutions/plus/cas-usage) · [Étude technique](/solutions/plus/etude-technique) · [Intégration](/solutions/plus/integration)
