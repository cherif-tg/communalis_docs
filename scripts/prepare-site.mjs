// Copie la configuration et le thème du site (site/) vers docs/.vitepress/, où VitePress les attend.
// Pourquoi : un dossier dont le nom commence par un point (.vitepress) est ignoré quand on envoie
// des fichiers par glisser-déposer sur github.com. Le garder hors du dépôt rend la construction
// indépendante de la façon dont les fichiers ont été envoyés.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'site')
const dest = join(root, 'docs', '.vitepress')

if (!existsSync(join(src, 'config.mts'))) {
  console.error('site/config.mts introuvable : la configuration du site manque.')
  process.exit(1)
}
for (const item of ['config.mts', 'theme']) rmSync(join(dest, item), { recursive: true, force: true })
mkdirSync(dest, { recursive: true })
cpSync(join(src, 'config.mts'), join(dest, 'config.mts'))
cpSync(join(src, 'theme'), join(dest, 'theme'), { recursive: true })
console.log('Configuration du site copiée dans docs/.vitepress/')
