# Étude de faisabilité et étude technique

*8 décembre 2026 (PLUS et SysWoe), complétée le 11 décembre avec Kiosk Kollectif et SCoPE. Prolonge la partie [Cas d'usage](/cas-usage/). Diaporama téléchargeable sur la page [Présentations](/ressources/presentations).*

Cette page porte la méthode, le socle commun et la synthèse. L'étude technique de chaque cas est dans l'onglet de sa solution : [SysWoe](/solutions/syswoe/etude-technique) · [SCoPE](/solutions/scope/etude-technique) · [Kiosk Kollectif](/solutions/kiosk/etude-technique) · [PLUS](/solutions/plus/etude-technique).

Chaque cas d'usage est-il réalisable, avec quelles données, quels outils, quelle méthode, en combien de temps, et à quelles conditions ?

## Ce que l'étude vérifie pour chaque cas

| | Rubrique | Contenu |
|---|---|---|
| 01 | Données | Quelles données, où elles sont, sous quel format, dans quel état, et comment les préparer |
| 02 | Outils | Quels composants techniques, leur rôle, et pourquoi ce choix plutôt qu'un autre |
| 03 | Méthodologie | Les étapes dans l'ordre, avec les actions, le livrable et la durée de chacune |
| 04 | Faisabilité | Une note sur cinq dimensions : données, technique, ressources, délai, risque |
| 05 | Acceptation | Les seuils mesurables qui disent si le cas est prêt (go) ou non (no go) |
| 06 | Verdict | Faisable au bootcamp, en pilote, ou bloqué : par les données, un partenaire ou une décision |

Le niveau de détail suit la priorité : les deux cas P0 sont décrits complètement (données, outils, méthode, faisabilité), les P1 en deux parties, les autres en une fiche.

## Synthèse PLUS et SysWoe : verdict des 12 unités de travail

Les 18 cas sont regroupés en 12 unités quand ils partagent données et outils (le cas 5 de PLUS et Y6 de SysWoe ne font qu'un). J-P = jours-personne estimés.

| Unité de travail | Solution | Prio. | Données | Technique | J-P | Verdict |
|---|---|---|---|---|---|---|
| [Guide culturel (cas 1 + 2)](/solutions/plus/etude-technique#guide-culturel) | PLUS | P0 | Moyenne | Élevée | 8,5 | **Faisable au bootcamp** |
| [Assistant de la charte (Y1)](/solutions/syswoe/etude-technique#assistant-de-la-charte) | SysWoe | P0 | Moyenne | Élevée | 7 | **Faisable au bootcamp** |
| [Intempéries (cas 6 + 9)](/solutions/plus/etude-technique#intemperies) | PLUS | P1 | Moyenne | Élevée | 6 | Faisable en pilote |
| [Assistant des créateurs (cas 7, 8, 12)](/solutions/plus/etude-technique#assistant-des-createurs) | PLUS | P1 | Moyenne | Moyenne | 7 | Faisable en pilote |
| [Circulation du WOE (Y2 + Y5)](/solutions/syswoe/etude-technique#circulation-du-woe) | SysWoe | P1 | Faible | Élevée | 8 | Pilote, données à créer |
| [Payer en WOE (cas 5 et Y6)](/solutions/plus/etude-technique#payer-en-woe) | Les deux | P1 | Moyenne | Élevée | 3 | Dépend de SysWoe |
| [Histoire des objets (cas 3)](/solutions/plus/etude-technique#histoire-des-objets) | PLUS | P1 | Faible | Élevée | 3 | Bloqué par les données |
| [Tableau de bord économie locale (Y4)](/solutions/syswoe/etude-technique#tableau-de-bord) | SysWoe | P2 | Moyenne | Élevée | 5 | Après accord de gouvernance |
| [Idées rentables (cas 10)](/solutions/plus/etude-technique#idees-rentables) | PLUS | P2 | Faible | Moyenne | 8 | Bloqué par les données |
| [Nouveaux profils (cas 4)](/solutions/plus/etude-technique#nouveaux-profils) | PLUS | S.C. | Moyenne | Élevée | 2 | Dépend d'une décision |
| [Contrôle des usages (cas 11)](/solutions/plus/etude-technique#controle-des-usages) | PLUS | S.C. | Moyenne | Élevée | 3 | Dépend d'une décision |
| [Alertes d'anomalies (Y3)](/solutions/syswoe/etude-technique#alertes-d-anomalies) | SysWoe | S.C. | Faible | Moyenne | 6 | Dépend d'une décision |

Les deux P0 sont faisables pendant le bootcamp, à condition d'obtenir les données : l'export de la base PLUS et les règles écrites de SysWoe. Les charges sont des estimations à affiner en équipe.

## Synthèse Kiosk Kollectif et SCoPE

| Unité de travail | Solution | Prio. | Données | Technique | J-P | Verdict |
|---|---|---|---|---|---|---|
| [UC1 · Chat et recherche de proximité](/solutions/kiosk/etude-technique#uc1) | Kiosk | P0 | Moyenne | Élevée | 7 | **Faisable au bootcamp** |
| [S1 · Assistant de tri](/solutions/scope/etude-technique#s1) | SCoPE | P0 | Moyenne | Élevée | 6 | **Faisable au bootcamp** |
| [UC2 · Recherche visuelle](/solutions/kiosk/etude-technique#uc2) | Kiosk | P1 | Moyenne | Élevée | 4 | Faisable en pilote |
| [UC3 · Fiche déposant](/solutions/kiosk/etude-technique#uc3) | Kiosk | P1 | Élevée | Moyenne | 5 | Faisable en pilote |
| [UC4 · Analyse territoriale](/solutions/kiosk/etude-technique#uc4) | Kiosk | P1 | Faible | Élevée | 5 | Après 1 à 3 mois de journal |
| [S4 · État des kits par quartier](/solutions/scope/etude-technique#s4) | SCoPE | P1 | Faible | Élevée | 4 | Démo simulée ; réel en pilote |
| [S3 · Anomalies des capteurs](/solutions/scope/etude-technique#s3) | SCoPE | P1 | Faible | Moyenne | 4 | Après 1 mois de relevés |
| [S2 · Prévision de remplissage](/solutions/scope/etude-technique#s2) | SCoPE | P1 | Faible | Moyenne | 6 | Après 2 à 3 mois de relevés |
| [UC5 · Prévision de la demande](/solutions/kiosk/etude-technique#uc5) | Kiosk | P2 | Faible | Moyenne | 7 | Bloqué : historique et stock |
| [S5 · Poids et revenus par zone](/solutions/scope/etude-technique#s5) | SCoPE | P2 | Moyenne | Élevée | 4 | Moyen terme |

Les plans de charge et d'exécution du bootcamp ([Plan d'exécution](/faisabilite/execution)) portent sur l'équipe 2 (PLUS) et ses deux P0 ; les équipes Kiosk et SCoPE planifient leurs propres cas.

## Hypothèses et contraintes

**Hypothèses de travail**

- Machine cible : CPU 4 cœurs, 8 Go de RAM, 30 Go de disque, sans GPU (à confirmer).
- Équipe 2 : 3 personnes, environ 10 jours ouvrés restants, soit 30 jours-personne.
- Accès en lecture seule à la base PLUS (MongoDB) et aux textes de SysWoe.
- Aucun entraînement de modèle : modèles pré-entraînés et RAG uniquement.

**Contraintes fermes**

- Fonctionnement hors ligne, sauf la prévision météo.
- Éthique PLUS : ni profilage, ni publicité, ni modération automatique.
- SysWoe : ni conseil financier, ni décision sur un compte.
- Aucune donnée sans manifeste : provenance, licence, consentement.
- Outils libres, sans abonnement.

::: warning Ce que change une hypothèse fausse
Machine plus faible (4 Go) : mode extractif seul, réponses moins fluides mais toujours sourcées. Pas d'export PLUS avant le 10 décembre : démonstration sur un échantillon de fiches étiqueté « démo ». Pas de règles SysWoe écrites : Y1 reporté.
:::

## Socle technique commun

Un seul pipeline : seuls les données et les règles changent d'un cas à l'autre.

| Étape | Rôle | Paramètres |
|---|---|---|
| 1 · Collecter | Export ou rédaction des documents | Une ligne de manifeste par document |
| 2 · Préparer | Nettoyage, métadonnées | Solution, quartier, date, sensibilité |
| 3 · Découper | Morceaux de texte | 700 caractères, chevauchement de 100 ; par article pour une charte |
| 4 · Indexer | Index de recherche | BM25 (k1 = 1,5 ; b = 0,75) ; vecteurs e5-small en option |
| 5 · Chercher | Meilleurs passages | 4 passages, filtrés par solution, quartier et sensibilité |
| 6 · Seuil | Refus honnête | Couverture des termes < 0,45 : refus explicite, aucune génération |
| 7 · Générer | Réponse | SLM local, température 0,1, consigne « réponds avec les passages et cite [n] » |

| Outil | Rôle | Pourquoi ce choix |
|---|---|---|
| Python 3.11, FastAPI | API `/v1/ask`, passerelle par clé, filtres | Simple, rapide, documentation automatique |
| BM25 maison (sans dépendance) | Recherche lexicale | Tourne partout, explicable, suffisant sur petits corpus |
| multilingual-e5-small (option) | Recherche par le sens | Multilingue, léger (≈ 120 M paramètres), CPU |
| Ollama + Qwen2.5 3B, 4 bits | Rédaction de la réponse | ≈ 2 Go de RAM, bon en français, local ; repli extractif |
| pytest + script d'évaluation | Non-régression, Recall@4, refus, latence | Mesurer chaque changement |

Ces paramètres sont ceux du code du dépôt (`src/communalis/`).

## Méthodologie commune en sept étapes

| N° | Étape | Contenu |
|---|---|---|
| 1 | Cadrer | Écrire 20 à 30 vraies questions, avec la réponse attendue et sa source |
| 2 | Obtenir | Accès aux données, accord écrit, liste des champs autorisés |
| 3 | Préparer | Nettoyer, normaliser, remplir le manifeste |
| 4 | Indexer | Ingestion, découpage, index ; test de recherche seul |
| 5 | Générer | Gabarit de consigne, citations, garde-fous propres au cas |
| 6 | **Évaluer** | Mesures automatiques et relecture humaine ; réglage du seuil |
| 7 | Intégrer | Branchement dans la solution, test de bout en bout, démo |

**Règles de conduite**

- On mesure avant d'intégrer : aucun cas n'entre dans une solution sans avoir passé ses critères d'acceptation.
- On commence par la version la plus simple qui marche (BM25, extractif), puis on ajoute seulement ce que la mesure justifie.
- Chaque étape produit un livrable versionné dans le dépôt, pour qu'une autre équipe puisse reprendre.

## Grille de faisabilité

| Dimension | Élevée | Moyenne | Faible |
|---|---|---|---|
| Données | Les données existent, sont accessibles et consenties | Elles existent mais doivent être obtenues ou complétées | Elles n'existent pas encore |
| Technique | Le socle couvre le cas ; peu de code nouveau | Un composant nouveau, maîtrisé par l'équipe | Composant incertain ou non maîtrisé |
| Ressources | Tient sur la machine cible en temps réel | Tient, mais lent ou en différé | Demande un matériel indisponible |
| Délai | Réalisable avant le gel du 17 décembre | Réalisable en pilote, dans le mois suivant | Plusieurs mois (collecte longue) |

| | Faible | Moyen | Élevé |
|---|---|---|---|
| **Risque** | Lecture seule, sans donnée personnelle | Erreur gênante mais réparable | Argent, réputation ou sécurité des personnes |

Pour les quatre premières dimensions, « Élevée » est favorable. Pour le risque, « Élevé » est défavorable.

## Suite de l'étude

- Études techniques par solution : [SysWoe](/solutions/syswoe/etude-technique) · [SCoPE](/solutions/scope/etude-technique) · [Kiosk Kollectif](/solutions/kiosk/etude-technique) · [PLUS](/solutions/plus/etude-technique)
- [Plan d'exécution : évaluation, charge, ressources, risques, verdict](/faisabilite/execution)
