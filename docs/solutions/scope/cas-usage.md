# SCoPE : cas d'usage

Cinq cas issus de l'étude initiale, notés selon la [méthode commune](/cas-usage/#comment-les-cas-ont-ete-tries) : Valeur + Données + Faisabilité − Risque, chaque critère de 1 à 5.

## Carte des cas

| Cas | Acteur | V | D | F | R | Score | Priorité |
|---|---|---|---|---|---|---|---|
| [S1 · Assistant de tri](#s1) | Ménage, commerçant | 4 | 4 | 5 | 1 | 12 | **P0** |
| [S2 · Prévision de remplissage et tournées](#s2) | Équipe de collecte | 5 | 2 | 3 | 2 | 8 | P1 |
| [S3 · Anomalies des capteurs](#s3) | Équipe technique | 4 | 2 | 4 | 1 | 9 | P1 |
| [S4 · État des kits par quartier (geo-RAG)](#s4) | Équipe de collecte | 5 | 2 | 3 | 2 | 8 | P1 |
| [S5 · Poids et revenus par zone](#s5) | Coordination | 3 | 3 | 4 | 2 | 8 | P2 |

SCoPE est la seule solution qui dispose de **capteurs réels** : c'est le terrain du volet « monde réel » de Communalis. Tant que les relevés réels ne sont pas accessibles, les démonstrations utilisent des données **simulées et étiquetées comme telles**.

## S1 · Assistant de tri {#s1}

*P0*

| | |
|---|---|
| **Description** | « Mon kit est plein, que dois-je faire et combien de points vais-je gagner ? » Une commerçante demande quoi mettre dans son kit, comment appeler EcoBeep, ce que deviennent ses plastiques. Communalis répond à partir des documents de SCoPE, avec la source. |
| **Apport de l'IA** | Questions en langage courant ; recherche dans le corpus SCoPE ; réponse courte et citée ; refus hors corpus. |
| **Données** | Processus de collecte, matières acceptées et refusées, règle des points et conversion en WOE, partenaires de recyclage, FAQ. |
| **Valeur** | Meilleur tri à la source, donc plastique mieux valorisé ; moins de questions répétées à l'équipe. |
| **Risques et garde-fous** | Consigne de tri fausse : fiches validées par l'équipe SCoPE ; promesse de points erronée : règle datée et citée ; aucun solde modifié. |
| **Amorce S4** | Une route de démonstration lit des relevés de capteurs **simulés**, étiquetés comme tels. |

## S2 · Prévision de remplissage et tournées {#s2}

*P1*

| | |
|---|---|
| **Description** | Prévoir quand chaque kit sera plein, pour planifier des tournées de collecte plus courtes et mieux remplies. |
| **Apport de l'IA** | Prévision par kit à partir des relevés de remplissage et de l'historique EcoBeep ; regroupement des kits à vider par zone. |
| **Valeur** | Moins de trajets inutiles, moins de kits qui débordent. |
| **Risques et garde-fous** | Prévision sans historique réel : interdite, ou affichée comme estimation grossière ; toujours comparée à une règle simple (vitesse moyenne de remplissage). |

## S3 · Anomalies des capteurs {#s3}

*P1*

| | |
|---|---|
| **Description** | Repérer un capteur muet, une valeur aberrante, une batterie faible, un déplacement ou un vol de kit. |
| **Apport de l'IA** | Règles simples et statistiques robustes sur les séries de relevés, avec un niveau de confiance. |
| **Valeur** | Un parc de kits fiable ; interventions ciblées. |
| **Risques et garde-fous** | Fausse alerte : seuils réglés sur l'historique ; une alerte va à l'équipe technique, jamais à un ménage. |

## S4 · État des kits par quartier (geo-RAG) {#s4}

*P1*

| | |
|---|---|
| **Description** | « Quels kits sont pleins à Apédokoè ? » La réponse est construite sur les relevés récents, avec leur heure. |
| **Apport de l'IA** | Une fonction outil résume les relevés d'une zone sur une fenêtre de temps ; le modèle rédige la réponse avec l'étiquette de provenance et signale les kits muets. |
| **Valeur** | L'équipe de collecte interroge le terrain en langage courant. |
| **Risques et garde-fous** | Données périmées : horodatage obligatoire ; maille du quartier, jamais d'adresse ni de nom de ménage. |

## S5 · Poids et revenus par zone {#s5}

*P2*

| | |
|---|---|
| **Description** | Estimer le poids collecté et les revenus attendus par zone, pour décider où ouvrir une nouvelle Banque de Plastique. |
| **Apport de l'IA** | Analyse descriptive de l'historique de collecte et des prix de rachat ; synthèse rédigée à partir des seuls chiffres. |
| **Valeur** | Décisions d'implantation fondées sur des données. |
| **Risques et garde-fous** | Peu de données : fourchettes affichées ; prix de rachat datés et sourcés. |
