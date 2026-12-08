# Mise à jour du dépôt : site de documentation

Ce zip contient uniquement les fichiers créés ou modifiés, à leur emplacement final. Copiez son contenu à la racine du dépôt, puis supprimez les anciens emplacements (les fichiers ont été déplacés) :

```bash
git rm -r docs/mockup docs/presentations docs/brand/fonts docs/brand/README.md
git add -A
git commit -m "Ajouter le site de documentation VitePress"
git push
```

Ensuite, sur Vercel : Add New › Project › importer le dépôt › Deploy. Les réglages sont lus dans vercel.json.
Variable d'environnement à définir dans Vercel : DOCS_REPO_URL = l'adresse de votre dépôt GitHub.

Vérifier en local : npm install, puis npm run docs:dev.
