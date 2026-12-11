# SCoPE : étude technique

*Étude de premier niveau, à approfondir en atelier avec l'équipe SCoPE : les données de capteurs et les règles de points n'ont pas encore été obtenues.*


## Synthèse

| Cas | Données | Technique | Ressources | Délai | Risque | Charge estimée | Verdict |
|---|---|---|---|---|---|---|---|
| S1 · Assistant de tri | Moyenne | Élevée | Élevée | Élevée | Faible | 6 j-p | **Faisable au bootcamp** |
| S4 · État des kits par quartier | Faible | Élevée | Élevée | Moyenne | Faible | 4 j-p | Démo sur données simulées ; réel en pilote |
| S3 · Anomalies des capteurs | Faible | Moyenne | Élevée | Moyenne | Faible | 4 j-p | Pilote, après 1 mois de relevés |
| S2 · Prévision de remplissage | Faible | Moyenne | Élevée | Faible | Moyen | 6 j-p | Après 2 à 3 mois de relevés |
| S5 · Poids et revenus par zone | Moyenne | Élevée | Élevée | Moyenne | Moyen | 4 j-p | Moyen terme |

## Format des relevés de capteurs

Format minimal retenu par l'étude ([Données et connaissances](/06-donnees-et-connaissances#_3-donnees-de-capteurs-volet-monde-reel)) :

| Champ | Exemple | Remarque |
|---|---|---|
| `sensor_id` | `scope-kit-0042` | Identifiant de kit, sans lien nominatif public |
| `ts_utc` | `2026-12-08T10:15:00Z` | ISO 8601, UTC |
| `metric` | `fill_level` | `fill_level`, `battery`, `rssi`… |
| `value` | `0.74` | Fraction de 0 à 1 pour le remplissage |
| `unit` | `ratio` | Unité explicite |
| `zone` | `Apedokoe` | Maille du quartier, pas d'adresse |
| `quality_flag` | `ok` | `ok`, `suspect`, `missing`, `calibration` |

Règles : agréger à 15 minutes pour l'IA ; signaler un kit silencieux depuis plus de 24 h ; conserver l'heure d'ingestion. Stockage : SQLite pour la démonstration, TimescaleDB seulement si le volume le justifie.

## S1 · Assistant de tri {#s1}

### Données

| Donnée | Source | État | Préparation |
|---|---|---|---|
| Processus de collecte, EcoBeep | Équipe SCoPE | Décrit dans la synthèse | Fiche datée, relue par l'équipe |
| Matières acceptées et refusées | Équipe SCoPE | À formaliser | Liste fermée, avec exemples courants |
| Règle des points et conversion en WOE | SCoPE + SysWoe | À obtenir | Règle datée ; aucun calcul de solde |
| Partenaires de recyclage | Synthèse | Existe | STADD, Africa Global Recycling, ENPRO ; à confirmer |
| Jeu d'évaluation | Équipe SCoPE + commerçants | À recueillir | 30 questions : 20 avec réponse, 10 sans |

### Outils et méthode

Même noyau que les autres assistants : FastAPI, BM25, seuil 0,45, Ollama + Qwen2.5 3B, widget dans la plateforme SCoPE.

| N° | Étape | Livrable | Durée |
|---|---|---|---|
| 1 | Atelier avec l'équipe SCoPE : questions réelles, règles de points, matières | Jeu d'évaluation + liste des règles | 0,5 j |
| 2 | Rédaction et validation des fiches ; manifeste | Corpus SCoPE | 2 j |
| 3 | Indexation, réglage, évaluation | Rapport | 1,5 j |
| 4 | Route de démonstration des capteurs simulés (amorce S4) | Démo étiquetée | 1 j |
| 5 | Intégration et démo | Démonstration | 1 j |

### Critères d'acceptation

- Recall@4 ≥ 0,85 ; refus correct ≥ 0,90 ; 100 % des réponses sourcées.
- Aucune règle de points citée sans date ; aucun solde calculé.
- Toute donnée simulée affichée comme telle.

## S4 · État des kits par quartier {#s4}

Les capteurs ne passent pas par la recherche textuelle : une **fonction outil** résume les relevés.

```python
def etat_kits(zone: str, fenetre_h: int = 24) -> dict:
    """Résumé des kits d'une zone sur les dernières heures : pleins, à surveiller, muets."""
    # SELECT sensor_id, max(ts_utc), dernière valeur de fill_level
    # FROM readings WHERE zone = :zone AND ts_utc > now() - :fenetre
    # → pleins (≥ 0,8), à surveiller (0,6 à 0,8), muets (aucun relevé > 24 h)
    ...
```

Le résultat est donné au modèle avec son étiquette de provenance, par exemple `[capteurs SCoPE, 08/12 10:15]`, et la réponse signale les kits muets. Charge : 4 j-p (fonction, données simulées, étiquetage, intégration).

**Critères** : heure du dernier relevé toujours affichée ; aucun kit présenté comme plein sur un relevé de plus de 24 h ; aucune adresse.

## S3 · Anomalies des capteurs {#s3}

Règles explicables avant tout modèle :

| Anomalie | Règle de départ |
|---|---|
| Capteur muet | Aucun relevé depuis 24 h |
| Valeur aberrante | Remplissage hors de [0 ; 1], ou baisse sans collecte enregistrée |
| Batterie faible | `battery` sous un seuil fourni par le fabricant |
| Déplacement ou vol | Changement de passerelle ou signal (`rssi`) anormal, si disponible |

Ensuite seulement, un score statistique robuste (écart à la médiane) sur l'historique. **Critère** : moins d'une fausse alerte par kit et par mois sur l'historique rejoué.

## S2 · Prévision de remplissage {#s2}

- **Référence simple** : vitesse moyenne de remplissage du kit sur ses dernières semaines ; date de plein = niveau actuel ÷ vitesse.
- **Modèle** : régression par kit ou par type de lieu (ménage, commerce), avec le jour de la semaine ; retenu seulement s'il fait mieux que la référence.
- **Tournées** : regrouper les kits à vider dans les 48 h par zone ; l'optimisation d'itinéraire reste un outil d'aide, l'équipe décide.
- **Prérequis** : 2 à 3 mois de relevés réels. **Critère** : erreur sur la date de plein inférieure à celle de la référence.

## S5 · Poids et revenus par zone {#s5}

Analyse descriptive (pandas ou DuckDB) de l'historique des collectes (date, zone, poids) et des prix de rachat datés ; fourchettes plutôt que valeurs uniques ; synthèse rédigée à partir des seuls chiffres, chacun vérifié.

## À obtenir de l'équipe SCoPE

- [ ] Accès aux relevés réels (format, fréquence, passerelle WaziUp), sinon autorisation de simuler
- [ ] Règles de points et taux de conversion en WOE
- [ ] Historique agrégé des collectes par zone
- [ ] Chiffres de référence à jour (utilisateurs, poids d'un kit)
