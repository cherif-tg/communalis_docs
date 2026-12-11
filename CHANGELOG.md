# Journal des changements

Format inspiré de *Keep a Changelog* ; versionnage sémantique.

## [Non publié]
### Ajouté
- Onglets par solution dans la documentation (`docs/solutions/`) : vue d'ensemble, cas d'usage, étude technique et intégration pour SysWoe, SCoPE, Kiosk Kollectif et PLUS.
- Kiosk Kollectif : 5 cas d'usage de l'équipe (UC1 à UC5), étude technique et modèle de données Prisma proposé.
- SCoPE : cas d'usage S1 à S5 et étude technique de premier niveau.
- Site de documentation VitePress (`docs/`), prêt pour Vercel (`package.json`, `vercel.json`) : dossier d'étude, cas d'usage PLUS et SysWoe, étude de faisabilité, préparation, ressources, glossaire.
- Présentations « Cas d'usage PLUS et SysWoe » et « Étude de faisabilité et étude technique » (`docs/public/presentations/`).
- Identité Communalis reprise du document et de l'affiche du bootcamp : symbole (« C » ouvert et point central), lockup, logotype affiche, jetons, polices embarquées (`docs/brand/`).
- Widget d'intégration `widget/communalis-widget.js` (icône flottante, Shadow DOM).
- Document 14 (design, UX, intégration, version avancée) et ADR 0007.
### Modifié
- Maquette, polices et présentations déplacées dans `docs/public/` ; charte dans `docs/brand/index.md`.
- Logo retiré de la page de titre des présentations (logo non officiel).
- Maquette interactive refondue (v3) : application web, intégration dans les solutions, agent simulé, marque ; sans emoji ni codes visuels génériques.
- Couleurs raffinées pour l'écran : sable et crème en surfaces, jaune chaud `#F2CC2F` en accent, encre `#15140F`, rouge brique, prune ; grain imprimé léger.
- Widget aux couleurs de l'identité, texte échappé (fonctionne sur une page hôte sans UTF-8).
- API : CORS configurable (`COMMUNALIS_CORS_ORIGINS`) pour le widget.

## [0.1.0] — 2026-12-03
### Ajouté
- Noyau Communalis : API `/v1/ask`, `/v1/solutions`, `/health`.
- Recherche BM25 sans dépendance ; retriever dense optionnel.
- Générateur extractif (défaut) et générateur SLM local (Ollama) avec repli.
- Seuil de refus, filtres de solution, de zone et de sensibilité.
- Manifeste de provenance, validation et ingestion.
- Registre des solutions avec lignes rouges.
- Évaluation (Recall@k, refus correct, latence).
- Corpus de démonstration (résumés des quatre solutions et de HubCity).
- Dossier d'étude (13 documents), 6 ADR, fiches d'intégration, maquette interactive.
