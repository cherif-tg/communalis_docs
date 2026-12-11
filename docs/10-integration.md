# 10 — Intégration dans les solutions HubCity

Principe : Communalis **enrichit** les solutions sans les remplacer ni les rendre dépendantes. Chaque solution reste utilisable si Communalis est éteint.

## 1. Modèles d'intégration

| Modèle | Description | Quand |
|---|---|---|
| **A. Appel API synchrone** | La solution appelle `POST /v1/ask` depuis son interface (bouton « Demander à Communalis ») | Défaut ; tous les P0 |
| **B. Widget embarqué** | Petit composant web (fenêtre de questions) intégré dans la page de la solution | Solutions web (SysWoe, Kiosk, site SCoPE) |
| **C. Intégration mobile** | Écran dans l'application via le même appel API | PLUS (Android) |
| **D. Flux de données entrant** | La solution **envoie** ses contenus (nouvelle fiche, nouveaux relevés) vers l'ingestion | P1 : mise à jour du corpus sans copie manuelle |
| **E. Interface Communalis autonome** | Application ou page unique qui interroge toutes les solutions | Super-application (vision HubCity) |

Ordre recommandé : **A puis E**, B et C ensuite ; D quand les formats sont stables.

## 2. Contrat commun

- Un seul endpoint de question (`/v1/ask`), un seul format de réponse, **quel que soit le client**.
- Identité de la solution portée par la **clé d'API** (pas par un champ falsifiable).
- Périmètre par défaut = corpus de la solution + HubCity ; `scope = ecosystem` pour la recherche transversale, soumis à la gouvernance.
- Description des solutions et de leurs capacités : `GET /v1/solutions`.

## 3. Ce que chaque solution fournit et reçoit

| Solution | Fournit à Communalis | Reçoit de Communalis | Point d'intégration naturel |
|---|---|---|---|
| **PLUS** | Fiches acteurs, lieux, événements, expositions (publiés, consentis) | Guide conversationnel, parcours par quartier | Écran « Explorer » de l'app Android |
| **SCoPE** | Processus, FAQ, historique agrégé, relevés de capteurs | Assistant de tri, (P1) prévision de remplissage | Application utilisateur ; tableau de bord des collecteurs |
| **SysWoe** | Charte, règles, calendrier des Pop Up, offres/demandes | Assistant de la charte, (P1) mise en relation | Application QR ; fiche d'adhésion |
| **Kiosk** | Catalogue, fiches d'usage et de sécurité, disponibilité | Conseiller d'outils, (P1) appariement des dons | Page de réservation |

## 4. Scénarios transversaux (la valeur propre de Communalis)

Ces scénarios n'existent dans aucune solution isolée :

1. **De déchet à outil** — « J'ai 200 points SCoPE, que puis-je en faire ? » → points convertibles en WOE (SCoPE, SysWoe) → location d'un outil au conteneur (Kiosk) ou un événement culturel (PLUS). Exige : documents des trois solutions en `scope = ecosystem` et des règles de conversion **confirmées** (les documents indiquent la convertibilité en WOE, pas les taux).
2. **Territoire culturel et solidaire** — « Que se passe-t-il au WoeLab ce mois-ci ? » → événements PLUS + prochain Pop Up SysWoe + collecte SCoPE du quartier.
3. **Nouveau venu** — « Je viens d'arriver, par où commencer ? » → parcours d'adhésion : SysWoe (compte), SCoPE (kit), Kiosk (outil), PLUS (rencontres).

Prérequis communs : **identifiants partagés** (lieu, acteur, ressource), **glossaire commun**, décision de gouvernance sur le partage entre solutions (4 décembre).

## 5. Étapes d'intégration d'une solution (liste de contrôle)

1. Nommer le **propriétaire** des données de la solution.
2. Définir le **scénario P0** et 20 questions réelles.
3. Collecter et valider le corpus (manifeste complet).
4. Déclarer la solution et ses **lignes rouges** dans `connectors/registry.py`.
5. Générer une **clé d'API** dédiée.
6. Intégrer l'écran : appel `/v1/ask`, affichage de la réponse **et des sources**, bouton « signaler une erreur » (avec `trace_id`).
7. Évaluer avec le jeu de questions ; seuil calibré.
8. Tester avec 5 utilisateurs réels.
9. Documenter (`docs/solutions/<solution>/integration.md`, voir le modèle `docs/solutions/_modele-integration.md`).
10. Revue de gouvernance avant mise à disposition publique.

## 6. Exemples d'appel

```bash
# Une solution interroge Communalis
curl -s http://localhost:8000/v1/ask \
  -H "X-API-Key: <clé-de-la-solution>" -H "Content-Type: application/json" \
  -d '{"question":"Comment fonctionne EcoBeep ?","k":4}'
```

```python
# Client minimal (Python)
import httpx
r = httpx.post("http://localhost:8000/v1/ask",
               headers={"X-API-Key": KEY},
               json={"question": "Quels outils pour poncer une porte ?"}, timeout=30)
data = r.json()
print(data["answer"])
for s in data["sources"]:
    print(f'[{s["ref"]}] {s["title"]} — {s["license"]}')
```

```javascript
// Client minimal (web / Bubble via API Connector)
const r = await fetch("/v1/ask", {
  method: "POST",
  headers: { "Content-Type": "application/json", "X-API-Key": KEY },
  body: JSON.stringify({ question: "Comment convertir mes WOE ?" }),
});
const { answer, answerable, sources } = await r.json();
```

**Remarque pour Kiosk** : la plateforme envisagée utilise Bubble. Bubble appelle des API externes ; une instance locale du WoeLab n'est pas joignable depuis ses serveurs sans passerelle. À arbitrer : exposer l'API via un tunnel sécurisé **ou** intégrer côté navigateur sur le réseau local pour la démonstration.

## 7. Règles d'affichage pour les interfaces

- Toujours afficher les **sources** à côté de la réponse.
- Afficher distinctement un **refus** (« je ne sais pas ») : ce n'est pas une erreur.
- Mentionner « Communalis explique les règles de la charte ; il ne remplace pas l'équipe SysWoe » dans SysWoe.
- Mentionner « donnée simulée » pour toute démonstration avec capteurs fictifs.
- Un bouton **signaler** avec le `trace_id`.
- Textes courts, vocabulaire simple, peu de saisie.

## 8. Interface Communalis autonome (maquette)

La [maquette](/ressources/maquette) illustre l'idée « super-application » : un seul assistant, quatre solutions, vue des sources et vue de l'architecture. Réponses **simulées** ; elle sert à discuter le parcours avec les équipes et les habitants, non à mesurer la qualité du moteur.

## 9. Compatibilité et évolution

- Toute évolution du contrat est **additive** (nouveaux champs optionnels) ; un changement cassant passe en `/v2`.
- Les clients ignorent les champs inconnus.
- Chaque solution déclare la version de contrat qu'elle utilise.
- Tests de contrat automatisés dans `tests/` ; ajouter un test par nouvelle solution.

## 10. Intégration et vie privée par solution

| Solution | Précaution d'intégration |
|---|---|
| PLUS | Pas de lien entre une requête et un compte ; aucune donnée de messagerie |
| SCoPE | Relevés agrégés par zone ; pas d'adresse ni de nom |
| SysWoe | Pas de solde, pas de transaction individuelle ; réponses limitées aux règles |
| Kiosk | Pas de données d'identité ni de paiement ; consignes de sécurité sourcées |
