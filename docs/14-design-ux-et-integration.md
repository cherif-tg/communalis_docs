# 14 — Design, UX et formes d'intégration

*Rédigé le 4 décembre 2026, révisé le même jour (identité reprise du document du bootcamp). Complète les documents 05 (architecture) et 10 (intégration). Maquette : [maquette interactive](/ressources/maquette). Marque : [identité visuelle](/brand/).*

Statuts : **[Source]** établi · **[Hypothèse]** à vérifier · **[Recommandation]** proposé.

## 1. Ce que nous avons décidé

| Sujet | Décision |
|---|---|
| Nature | Communalis est un **service** : il se branche aux solutions HubCity par **API** ou **MCP** standardisés. |
| Version 1 | **RAG documenté** sur les documents de la communauté + un **modèle de génération** qui formule la réponse (sources citées, refus explicite). |
| Présence dans les solutions | Une **petite icône flottante** : un clic ouvre la conversation. |
| Interface web | Une application **indépendante**, avec la **même charte** que l'icône intégrée. |
| Version avancée | Un **agent** qui appelle des outils, agit dans les environnements de la communauté, crée des artefacts, utilise des informations actualisées et des géodonnées (geo-RAG). |
| Esprit | Identité du document et de l'affiche du bootcamp, raffinée pour l'écran (sable et crème, jaune chaud en accent, encre, rouge brique ; Poiret One, Anton, Syne Mono, Ubuntu) ; **petits mouvements** utiles. Pas d'emoji, pas de codes visuels d'« IA générative ». |

## 2. Principes de design

1. **Honnêteté d'abord** : chaque réponse montre ses sources ou dit qu'elle n'en a pas. Le refus est un état normal, pas une erreur.
2. **Discrète mais présente** : une icône, pas un écran. Elle propose (bulle d'invitation) sans jamais bloquer.
3. **Contextuelle** : dans une solution, la conversation sait où l'on est (« Dans SCoPE · Mes points EcoBeep ») et propose des questions adaptées.
4. **Une charte, deux formes** : widget et application web partagent jetons, logo et mouvements. Seule la mise en page change.
5. **LowHighTech** : fonctionne hors ligne (polices embarquées dans `docs/public/fonts/`), sur téléphone modeste (widget ≈ 10 Ko, sans dépendance).
6. **Respect** : pas de profil, pas de pistage, retour utilisateur explicite (utile / pas utile / signaler).
7. **Accessible** : contraste AA, navigation clavier, `aria-live` pour les réponses, mouvement réductible.
8. **Authentique** : une interface d'affiche et de programme imprimé, celle de la communauté. La trace de recherche, les notes de source et le tampon de refus sont les éléments signature.

## 3. Parcours (maquette)

| Vue | Montre | Pour qui |
|---|---|---|
| 1 · Application web | Accueil, périmètre par solution, questions suggérées, réponse + sources + pertinence, retour utilisateur, refus | Équipes, partenaires |
| 2 · Dans les solutions | Les 4 solutions hôtes avec l'icône flottante, panneau contextuel, code d'intégration | Chefs d'équipe, développeurs |
| 3 · Version avancée | Agent simulé : plan, outils, confirmation d'écriture, carte, fiche créée | Décideurs, jury |
| 4 · Marque | Logo, couleurs, mouvement | Design, communication |

Toutes les réponses de la maquette sont **écrites à la main**. Les points de collecte, valeurs et barèmes de la vue 3 sont **fictifs** et signalés comme tels.

## 4. Formes d'intégration

### 4.1 Trois niveaux, un seul noyau

| Niveau | Mécanisme | Quand |
|---|---|---|
| **Widget** | `communalis-widget.js` (Shadow DOM, ~10 Ko) : icône + panneau | Solutions web / PWA. Une ligne à ajouter. |
| **API REST** | `POST /v1/ask` (contrat commun, ADR 0004) | Applications natives (Android PLUS), Bubble (Kiosk), back-ends |
| **MCP** | Serveur MCP exposant les outils de Communalis | Agents et assistants compatibles ; **version avancée** |

Le widget n'est qu'un client de l'API : **un seul chemin de sécurité** (clé → solution → périmètre). Le serveur applique les lignes rouges, pas le navigateur.

### 4.2 Widget : comportement attendu

- **Icône** : disque jaune Communalis de 60 px cerné d'encre, symbole en rotation lente, halo discret ; étiquette d'invitation noire une fois par session.
- **Panneau** : 380 px max, plein écran utile sur mobile ; en-tête « Dans {solution} · {écran} » ; fermeture par Échap.
- **Configuration** : `data-api`, `data-solution`, `data-key`, `data-context`, `data-position`.
- **API JS** : `Communalis.open()`, `.close()`, `.ask("…")` pour qu'une solution déclenche une question depuis un bouton (« Pourquoi ce score ? »).
- **Isolation** : Shadow DOM, pas de CSS partagé avec l'hôte.
- **Vie privée** : aucun identifiant utilisateur envoyé, rien stocké dans le navigateur.
- **Android (PLUS)** : pas de script ; utiliser l'API depuis une feuille de dialogue native, même charte (logo, jetons, mouvements).
- **Bubble (Kiosk)** : plugin HTML + appel API ; clé conservée côté serveur, pas dans la page publique ([Hypothèse] à confirmer selon les capacités de Bubble).

**Point de sécurité** : une clé placée dans un widget web est lisible. Deux options : (a) un petit *proxy* côté solution qui ajoute la clé ; (b) des clés à portée réduite (lecture seule, limitées en débit, restreintes par origine). **[Recommandation]** : (a) pour la démo, (b) en complément.

### 4.3 Serveur MCP (Communalis comme fournisseur d'outils)

| Outil MCP | Rôle | Mode |
|---|---|---|
| `communalis.ask` | Question → réponse citée ou refus | lecture |
| `communalis.search_knowledge` | Passages sources, sans génération | lecture |
| `communalis.list_solutions` | Solutions et capacités déclarées | lecture |
| `communalis.get_document` | Document source et provenance | lecture |

[Hypothèse] On peut l'implémenter en une demi-journée au-dessus du pipeline existant. Communalis peut aussi être **client MCP** des solutions (version avancée) : chaque solution expose ses propres outils, et Communalis les appelle selon ses droits.

## 5. Version 1 : RAG documenté

Inchangée dans son principe (docs 05, 09). Précisions issues de cette décision :

- **Retrieval** : BM25 par défaut ; dense en option ; seuil de refus à 0,45.
- **Génération** : un SLM local reformule la réponse **uniquement à partir des passages**, avec consigne de citer ; repli extractif si le modèle manque (ADR 0001, 0003).
- **Corpus** : documents de la communauté sous manifeste (provenance, licence, consentement, hash).
- **Mesure de succès v1** : Recall@4 ≥ 0,8 ; refus correct ≥ 0,9 ; latence < 5 s sur la machine cible ; aucune réponse sans source.

## 6. Version avancée : agent à outils

### 6.1 Ce que ça ajoute

| Capacité | Exemple | Dépendance |
|---|---|---|
| **Choix d'outils** selon la demande | « Où déposer mes plastiques et combien de points ? » → recherche + géo + barème | Orchestrateur + registre d'outils |
| **Environnements de la communauté** | Lire/écrire dans les outils des solutions (avec droits) | API ou MCP de chaque solution |
| **Artefacts** | Fiche de dépôt, rapport mensuel de collecte, brouillon de charte | Outil de création de fichiers, stockage |
| **Informations actualisées** | Horaires, événements, cours | Recherche web sourcée (hors ligne = désactivé) |
| **Données des solutions** | Points d'un utilisateur *avec son accord*, agrégats de collecte | API SCoPE/SysWoe, droits explicites |
| **Geo-RAG** | Points de collecte, lieux culturels, outils disponibles *près de moi* | Géodonnées validées + index spatial |

### 6.2 Architecture cible

```
Utilisateur ──► Widget / App / MCP ──► Communalis Gateway (auth, périmètre, lignes rouges)
                                              │
                                        Orchestrateur (agent)
                              ┌──────────┬────┴─────┬─────────────┬───────────┐
                              ▼          ▼          ▼             ▼           ▼
                         RAG documents  Geo-RAG   Outils des    Web frais   Artefacts
                         (v1, lecture)  (PostGIS/  solutions     (optionnel) (écriture,
                                         SpatiaLite)(API/MCP)                confirmée)
                                              │
                                     Journal d'actions (empreintes) + évaluation
```

**Règles de l'orchestrateur [Recommandation]**
1. **Moindre privilège** : chaque solution déclare ses outils et leur mode (lecture / écriture) dans le registre (`connectors/registry.py`, déjà prévu avec les « lignes rouges »).
2. **Écriture = confirmation humaine** explicite, affichée dans l'interface (maquette, vue 3).
3. **Pas d'action irréversible** : jamais de modification de solde, de paiement, de suppression de données.
4. **Plan visible** : l'agent montre ses étapes et ses appels d'outils ; ils sont journalisés (empreintes, pas contenus).
5. **Budget** : nombre d'étapes et de secondes plafonné ; arrêt propre et honnête en cas d'échec.
6. **Sources** : toute affirmation issue d'un outil est attribuée (document, géodonnée, date).
7. **Injection de contenu** : les documents et pages web sont des *données*, jamais des instructions ; l'agent ignore toute consigne qui s'y trouve.

### 6.3 Geo-RAG

- **Données** [Hypothèse] : points de collecte SCoPE, lieux culturels PLUS, conteneurs Kiosk, commerçants acceptant le WOE. Aucune n'existe encore sous forme validée : à **collecter avec le WoeLab** (GeoJSON, licence ODbL ou accord communautaire).
- **Stockage** : SQLite + SpatiaLite (local, simple) ou PostGIS si un serveur existe ; index spatial R-tree.
- **Recherche** : filtre spatial (rayon, quartier) **puis** classement sémantique des fiches ; la réponse cite le lieu et la date de validation.
- **Vie privée** : la position est envoyée **à la demande**, arrondie (≈ 200 m), jamais stockée ni journalisée.
- **Fonds de carte** : hors ligne par défaut (carte schématique, tuiles locales si disponibles).

### 6.4 Prérequis avant d'activer l'agent

| Prérequis | Pourquoi |
|---|---|
| V1 évaluée et stable | Un agent bâti sur un RAG faible amplifie ses erreurs |
| API/MCP documentées pour au moins une solution | Sans outils réels, l'agent n'a rien à orchestrer |
| Droits et consentements explicites | Données des solutions = données de personnes |
| Journal d'actions et jeu d'évaluation « agent » | Mesurer les appels d'outils corrects, les refus, les abus |
| Modèle capable d'appels d'outils sur la machine cible | [Hypothèse] un SLM local fiable en appels d'outils est incertain ; prévoir un modèle plus grand sur un serveur, ou un orchestrateur à règles |

## 7. Jetons de design (extrait)

Voir `docs/brand/tokens.css` et la page [Identité visuelle](/brand/). Valeurs tirées du document « Synthèse Communalis » et de l'affiche, à faire valider par la coordination.

```css
--c-bg:#F3E9C6; --c-cream:#FBF6E6; --c-yellow:#F2CC2F; --c-yellow-2:#F8E39A; --c-ink:#15140F; --c-red:#B3261E; --c-prune:#9E1F7A;
--f-display:"Poiret One"; --f-heavy:Anton; --f-mono:"Syne Mono"; --f-text:Ubuntu;
--rule:2px solid var(--c-ink); --radius:0;
--ease:cubic-bezier(.2,.8,.2,1); --snap:cubic-bezier(.7,0,.2,1);
```

## 8. Plan de travail proposé

| Quand | Livrable | Responsable suggéré |
|---|---|---|
| Sem. 1 | Charte HubCity récupérée → jetons mis à jour ; maquette validée par les 4 équipes | Interface |
| Sem. 1–2 | Widget branché sur l'API locale ; test dans une page de chaque solution | Intégration |
| Sem. 2 | Génération par SLM local + évaluation v1 | Moteur IA |
| Sem. 2 | Serveur MCP minimal (`ask`, `search_knowledge`) | Intégration |
| Sem. 3 | Démo : application web + icône dans 1–2 solutions réelles | Toutes |
| Après bootcamp | Pilote agent (1 solution, 2–3 outils en lecture), puis geo-RAG | À décider |

## 9. Risques

| Risque | Parade |
|---|---|
| La coordination ajuste la charte | Jetons centralisés ; remplacement en 10 min |
| Une solution hôte a déjà un fond jaune | Icône cernée de noir ; variante jaune sur noir prévue |
| Clé d'API exposée dans le navigateur | Proxy côté solution, clés à portée réduite |
| Icône perçue comme intrusive | Une seule invitation par session, fermeture mémorisée localement |
| Promesses de l'agent trop fortes en démo | Étiquette « simulé » ; présenter v1 comme livrable, v2 comme feuille de route |
| Réponses fausses sur sujets sensibles (argent, sécurité) | Lignes rouges serveur + refus explicite (maquette : « solde », « diagnostic »…) |
| Géodonnées inexactes | Date de validation affichée ; signalement par les habitants |

## 10. Questions ouvertes

- La coordination valide-t-elle l'identité reprise du document (jaune, noir, rouge ; Poiret One, Anton, Syne Mono) et le symbole dérivé du « C » de l'affiche ?
- Vouvoiement ou tutoiement dans l'interface ?
- Quelle machine cible, donc quel modèle de génération ? (impacte la latence promise)
- Quelles solutions peuvent héberger le widget pendant la démo ? Android (PLUS) et Bubble (Kiosk) imposent l'API plutôt que le script.
- Qui détient et valide les géodonnées ?
