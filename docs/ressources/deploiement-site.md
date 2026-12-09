# Déployer ce site

Le site est construit avec [VitePress](https://vitepress.dev) à partir du dossier `docs/` du dépôt. Il est statique : aucun serveur n'est nécessaire.

## En local

```bash
npm install
npm run docs:dev       # aperçu sur http://localhost:5173
npm run docs:build     # site statique dans docs/.vitepress/dist
npm run docs:preview   # sert le résultat de la construction
```

Node.js 18 ou plus récent.

## Sur Vercel

1. Pousser le dépôt sur GitHub **en ligne de commande** (`git push`) ou avec GitHub Desktop. Le dossier caché `docs/.vitepress/` (configuration et thème) est indispensable : l'envoi par glisser-déposer sur le site de GitHub ignore les dossiers dont le nom commence par un point, et la construction échoue alors.
2. Sur Vercel : **Add New › Project**, importer le dépôt.
3. Laisser la racine du projet à la racine du dépôt. Les réglages sont lus dans `vercel.json` :
   - commande de construction : `npm run docs:build` ;
   - dossier publié : `docs/.vitepress/dist`.
4. **Deploy**. Chaque push sur `main` redéploie le site ; chaque branche ou PR obtient une URL d'aperçu.

## Variables utiles

| Variable | Rôle | Exemple |
|---|---|---|
| `DOCS_REPO_URL` | Adresse du dépôt GitHub : lien « Modifier cette page » et liens vers le code | `https://github.com/organisation/communalis` |

À définir dans Vercel (**Settings › Environment Variables**) ou en local avant `npm run docs:build`.

## Ajouter une page

1. Créer un fichier `.md` dans `docs/` (ou un sous-dossier).
2. L'ajouter à la barre latérale dans `docs/.vitepress/config.mts`.
3. Les images et fichiers à servir tels quels vont dans `docs/public/` et s'appellent par `/nom-du-fichier`.
