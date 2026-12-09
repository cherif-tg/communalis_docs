# 04 — Contraintes à prendre en compte

Une contrainte non anticipée se paie en démonstration. Chaque ligne indique l'**impact** et la **parade** retenue.

## 1. Contraintes techniques

| # | Contrainte | Source | Impact | Parade |
|---|---|---|---|---|
| T1 | **Fonctionnement local**, souvent hors ligne ou en connexion instable | Programme (« fonctionnement local, reproductibilité ») ; principe LowHighTech | Pas d'API cloud pour l'inférence ni les embeddings | Tout en local ; kit hors-ligne (modèles, wheels, images) ; plan B de démo |
| T2 | **Machine cible inconnue**, probablement CPU sans GPU | Programme (« machine cible ») ; partenariat GPU non acquis | Limite la taille des modèles et la latence | SLM quantifié 1–4 B, retriever lexical par défaut, mesure de latence dès le 8 décembre |
| T3 | **Peu de données** (synthèses de quelques pages) | Doc 02 | Entraîner un modèle est irréaliste | RAG, pas d'entraînement ; enrichir le corpus par collecte terrain |
| T4 | **Langues locales peu dotées** (éwé, kabiyè) | Doc 06 de l'étude | Qualité de traduction incertaine | Français comme langue pivot ; éwé en option, jamais seule source de vérité |
| T5 | **Données hétérogènes** (Google Docs, Bubble, base mobile, capteurs radio) | Doc 02 | Intégration coûteuse | Formats d'échange communs (JSONL + schéma) figés le 4 décembre |
| T6 | **Capteurs : pannes, trous, bruit** | SCoPE (kits connectés R&D) | Prévisions fausses | Drapeau qualité, agrégation, détection des trous |
| T7 | **Durée : 3 semaines**, gel du périmètre le 17/12 | Programme | Pas de place pour la dérive de périmètre | Un seul scénario par solution, backlog explicite pour la suite |
| T8 | **Équipes de 3–4 personnes** en 4 groupes | Programme | Peu de bras | Noyau commun partagé entre équipes, pas quatre moteurs |

## 2. Contraintes éthiques et de gouvernance

| # | Contrainte | Source | Conséquence concrète |
|---|---|---|---|
| E1 | **Données traçables** : provenance, conditions d'usage, autorisations | Programme du 4 décembre | Manifeste obligatoire ; un document sans licence ni consentement n'est pas indexé (déjà codé dans `manifest.py`) |
| E2 | **Pas de pistage ni de publicité ciblée**, consentement éclairé, portabilité | PLUS | Pas de profil utilisateur dans Communalis ; journaux d'audit **sans contenu des questions** |
| E3 | **Pas d'algorithme opaque de modération** | PLUS | P5 écarté par défaut ; toute aide à la modération est une alerte transparente |
| E4 | **Monnaie : aucun conseil financier ni décision automatique** | SysWoe (monnaie réelle adossée au FCFA) | Y1 explique la charte uniquement ; Y3 reporté |
| E5 | **Respect des données des ménages** | SCoPE (utilisateurs, adresses) | Pas d'adresse ni de nom dans le corpus ; agrégation par zone |
| E6 | **Savoirs communautaires : leurs détenteurs décident** | Vision HubCity (communs, souveraineté) | Consentement par document ; retrait possible ; certaines connaissances peuvent rester hors de l'IA |
| E7 | **Propriété collective de l'intelligence** | Texte « Neovernacularis » (intelligence « propriété inaliénable des sociétés qui la bordent ») | Données et modèles hébergés localement ; pas de dépendance à un fournisseur unique |
| E8 | **Explicabilité** : toute réponse doit pouvoir être contestée | Principe de l'étude | Sources et score affichés ; refus plutôt qu'invention |
| E9 | **Équité de genre et d'inclusion** | PLUS (#GirlBoss), SCoPE (utilisatrices majoritairement des femmes de 40–55 ans) | Interface simple, peu textuelle, voix et langues locales en perspective ; tester avec ces utilisatrices |
| E10 | **Cadre légal des données personnelles au Togo** | À vérifier | Faire valider la politique de données par les organisateurs et un conseil juridique avant tout pilote public |

## 3. Contraintes d'usage et de contexte

| # | Contrainte | Impact |
|---|---|---|
| U1 | **Alphabétisation et langue** : tous les utilisateurs ne lisent pas le français écrit aisément | Réponses courtes, vocabulaire simple, perspective voix / éwé |
| U2 | **Terminal principal = téléphone, souvent Android d'entrée de gamme** | Interface légère, peu de données échangées |
| U3 | **Coût des données mobiles** | Réponses compactes ; mode texte seul |
| U4 | **Confiance** : un système opaque est rejeté | Citations visibles, ton neutre, refus assumé |
| U5 | **Pannes d'électricité** | Machine cible sur onduleur ou batterie ; démarrage rapide ; données sauvegardées |

## 4. Contraintes de risque, par criticité

| Risque | Gravité | Probabilité | Réponse |
|---|---|---|---|
| Réponse inventée présentée comme vraie | Haute | Moyenne | Réponses extractives par défaut ; LLM seulement avec contexte, seuil de pertinence, test de refus |
| Consigne de sécurité erronée (Kiosk) | **Très haute** | Faible | Aucune consigne sans fiche validée ; mention de la source |
| Fuite de données personnelles | Haute | Faible | Pas de données personnelles dans le corpus ; audit sans contenu ; accès par clé |
| Réponse trompeuse sur la monnaie (SysWoe) | Haute | Moyenne | Périmètre limité à la charte ; avertissement « ne remplace pas l'équipe SysWoe » |
| Corpus non autorisé exposé en démonstration publique | Moyenne | Moyenne | Validation du manifeste avant chaque indexation ; relecture le 17/12 |
| Démonstration qui échoue sur la machine cible | Haute | **Élevée** | Test sur la cible dès le 15/12 ; plan B ; sauvegarde complète |
| Sur-promesse (IA vivante, « l'IA comprend le territoire ») | Moyenne | Moyenne | Dire précisément ce qui est fait ; liste des limites dans chaque présentation |

## 5. Contraintes qui deviennent des choix de conception

| Contrainte | Choix retenu | Où |
|---|---|---|
| Local + CPU + peu de données | RAG sur SLM local, retriever lexical par défaut | ADR 0001, 0002, 0003 |
| Plusieurs solutions, un seul moteur | Contrat d'API commun + registre de capacités | ADR 0004, doc 10 |
| PLUS refuse le pistage | Aucune personnalisation fondée sur l'historique | ADR 0005 |
| Traçabilité | Manifeste obligatoire, hash, citations | Doc 06 |
