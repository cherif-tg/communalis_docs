# Plan d'exécution

## Plan d'évaluation

Comment on saura qu'un cas est prêt.

| Cas | Jeu de test | Mesures automatiques | Relecture humaine | Seuil go |
|---|---|---|---|---|
| Guide culturel | 30 questions (20 / 10) | Recall@4, refus, latence | Fidélité, 2 relecteurs | 0,85 / 0,90 / 5 s |
| Assistant de la charte | 30 questions + 15 pièges | Recall@4, refus, pièges | Chaque réponse, équipe SysWoe | 100 % pièges, 95 % validées |
| Intempéries | 3 mois d'archives | Détection, fausses alertes | Seuils validés | 80 % ; ≤ 1/10 |
| Assistant des créateurs | 20 textes libres | JSON valide, exactitude par champ | Créateurs volontaires | 95 % date et lieu |
| Circulation du WOE | 50 paires annotées | Précision des 5 premiers | Équipe SysWoe | 0,70 |

**Protocole**

- Les jeux de test sont écrits avant le réglage, et 30 % sont gardés à part pour la mesure finale.
- Chaque modification du moteur relance l'évaluation (`make eval`) ; les résultats sont versionnés.
- Un relecteur ne juge pas les réponses d'un cas qu'il a lui-même construit.

## Plan de charge

| Travail | J-P | Du 8 au 12 déc. | Du 13 au 17 déc. (gel) | Du 18 au 22 déc. | Groupe |
|---|---|---|---|---|---|
| Guide culturel (P0) | 8,5 | Questions, export, transformation | Index, génération, évaluation | Intégration, démo | Données, Moteur IA |
| Assistant de la charte (P0) | 7 | Atelier, rédaction des règles | Index, garde-fous, évaluation | Widget, démo | Moteur IA, Intégration |
| Socle et widget | 3 | CORS, relais Express.js | Tests de bout en bout | Machine cible, répétition | Intégration |
| Préparation des P1 | 3 | — | Champs plein air, schéma JSON | Dossier de pilote | Données |

| | |
|---|---|
| **21,5** | jours-personne planifiés |
| **30** | jours-personne disponibles (3 personnes × 10 jours) |
| **28 %** | de marge pour les imprévus |

Les P1 sont préparés, pas réalisés, pendant le bootcamp. La marge couvre les retards d'accès aux données, principal risque.

## Ressources et prérequis

| Matériel | Logiciels | Accès | Personnes | Cadre |
|---|---|---|---|---|
| Machine CPU 4 cœurs, 8 Go de RAM, 30 Go libres | Python 3.11, Docker, Ollama | Compte MongoDB PLUS en lecture seule | Un référent PLUS, un référent SysWoe | Consentements des acteurs cités |
| Réseau local du WoeLab | Qwen2.5 3B (≈ 2 Go) et e5-small téléchargés à l'avance | Règles SysWoe écrites et validées | 5 utilisateurs testeurs par solution | Conditions d'usage de l'API météo |
| Internet seulement pour la météo et les mises à jour | Tout est libre et gratuit | Route de notification PLUS ; lien profond SysWoe | 2 relecteurs pour la fidélité | Accord de la coordination sur les logos et la marque |

::: danger Prérequis bloquants
Accès MongoDB PLUS avant le 10 décembre ; règles SysWoe écrites avant le 12 décembre ; caractéristiques de la machine cible.
:::

## Risques d'exécution et plans de repli

| Risque | Probabilité | Impact | Plan de repli |
|---|---|---|---|
| Export MongoDB PLUS en retard | Élevée | Élevé | Échantillon de 50 fiches saisi à la main, étiqueté démo |
| Règles SysWoe non écrites à temps | Élevée | Élevé | Démonstration limitée à la charte |
| Machine cible trop faible | Moyenne | Moyen | Génération extractive : plus sèche, toujours sourcée |
| Modèle 3B peu fidèle en français local | Moyenne | Moyen | Seuil relevé, consigne plus stricte, repli extractif |
| Fautes et variantes d'écriture des quartiers | Élevée | Faible | Table de variantes ; recherche tolérante |
| Questions en éwé ou en mélange de langues | Moyenne | Moyen | e5 multilingue ; jeu de test dédié ; reformulation guidée |
| API météo indisponible | Faible | Faible | Pas d'alerte ; message d'information neutre |

Les deux risques les plus probables et les plus graves sont des risques d'accès aux données, pas des risques techniques. Chaque plan de repli garde la démonstration honnête : on montre moins, mais rien de faux.

## Verdict : faisable, à trois conditions

1. **Accès à la base PLUS avant le 10 décembre** : compte MongoDB en lecture seule, champs autorisés.
2. **Règles SysWoe écrites avant le 12 décembre** : atelier de 2 heures, puis relecture par l'équipe.
3. **Machine cible connue** : elle fixe le modèle de génération et la latence promise.

Deux cas au bootcamp, trois pilotes ensuite, et des décisions à prendre avec les communautés pour le reste.
