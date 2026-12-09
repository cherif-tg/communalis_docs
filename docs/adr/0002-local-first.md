# ADR 0002 — Local d'abord, fonctionnement hors ligne

- **Statut** : proposé
- **Contexte** : logique LowHighTech de HubCity ; souveraineté des données ; connexion instable ; le programme demande « dépendances, fonctionnement local, reproductibilité ».
- **Décision** : aucun composant du chemin de réponse n'appelle un service externe. Modèles, index et données résident sur la machine du WoeLab. Un kit hors ligne permet de tout réinstaller sans Internet.
- **Conséquences** :
  - (+) Souveraineté, robustesse aux coupures, pas de coût d'API, vie privée.
  - (−) Modèles plus petits donc moins fluides ; maintenance locale à assurer.
  - Tout partenaire de calcul (Amini, AISCA) héberge des modèles que nous contrôlons, pas un service opaque.
- **Alternatives écartées** : API de modèle distante (dépendance, coût, données qui sortent).
