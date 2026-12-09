import { defineConfig } from 'vitepress'
import path from 'node:path'

// Adresse du dépôt GitHub (lien « Modifier cette page » et liens vers le code hors de docs/).
// À définir dans Vercel : Settings › Environment Variables › DOCS_REPO_URL
const REPO = (process.env.DOCS_REPO_URL || 'https://github.com/cherif-tg/communalis_docs').replace(/\/$/, '')
const BRANCH = process.env.DOCS_REPO_BRANCH || 'main'

export default defineConfig({
  lang: 'fr-FR',
  title: 'Communalis',
  titleTemplate: ':title · Communalis',
  description: "Étude, conception et faisabilité de Communalis, l'intelligence territoriale de l'écosystème HubCity.",
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md', '**/_*.md'],
  // Fichiers servis tels quels depuis docs/public (présentations, maquette)
  ignoreDeadLinks: [/^\/presentations\//, /^\/maquette\//],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#15140F' }],
    ['meta', { property: 'og:title', content: 'Communalis · Documentation' }],
    ['meta', { property: 'og:description', content: "L'intelligence territoriale de l'écosystème HubCity : étude, cas d'usage, faisabilité." }],
  ],

  markdown: {
    lineNumbers: false,
    config(md) {
      // Les liens relatifs qui sortent de docs/ (code, README racine…) pointent vers le dépôt GitHub.
      const base = md.renderer.rules.link_open
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const href = tokens[idx].attrGet('href')
        if (href && href.startsWith('../') && env?.relativePath) {
          const target = path.posix.normalize(path.posix.join('docs', path.posix.dirname(env.relativePath), href))
          if (!target.startsWith('docs/')) {
            tokens[idx].attrSet('href', `${REPO}/blob/${BRANCH}/${target}`)
            tokens[idx].attrSet('target', '_blank')
            tokens[idx].attrSet('rel', 'noopener')
          }
        }
        return base ? base(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
      }
    },
  },

  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: 'Communalis' },
    siteTitle: 'COMMUNALIS',

    nav: [
      { text: 'Étude', link: '/01-contexte-et-vision', activeMatch: '^/(0|1)\\d-' },
      { text: "Cas d'usage", link: '/cas-usage/', activeMatch: '^/cas-usage/' },
      { text: 'Faisabilité', link: '/faisabilite/', activeMatch: '^/faisabilite/' },
      { text: 'Conception', link: '/05-architecture', activeMatch: '^/(adr|integrations|brand)/' },
      {
        text: 'Ressources',
        items: [
          { text: 'Maquette interactive', link: '/ressources/maquette' },
          { text: 'Présentations', link: '/ressources/presentations' },
          { text: 'Glossaire', link: '/ressources/glossaire' },
          { text: 'Préparation du bootcamp', link: '/preparation/guide' },
          { text: 'Journal', link: '/journal' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Commencer',
        items: [
          { text: 'Accueil', link: '/' },
          { text: "Guide de lecture", link: '/lire' },
          { text: 'Glossaire', link: '/ressources/glossaire' },
        ],
      },
      {
        text: "Dossier d'étude",
        collapsed: false,
        items: [
          { text: '01 · Contexte et vision', link: '/01-contexte-et-vision' },
          { text: "02 · Inventaire de l'existant", link: '/02-inventaire-existant' },
          { text: "03 · Cas d'usage (étude initiale)", link: '/03-cas-usage' },
          { text: '04 · Contraintes', link: '/04-contraintes' },
          { text: '05 · Architecture', link: '/05-architecture' },
          { text: '06 · Données et connaissances', link: '/06-donnees-et-connaissances' },
          { text: '07 · Modèles et entraînement', link: '/07-modeles-et-entrainement' },
          { text: '08 · Déploiement', link: '/08-deploiement' },
          { text: '09 · Inférence', link: '/09-inference' },
          { text: '10 · Intégration', link: '/10-integration' },
          { text: '11 · Évaluation et gouvernance', link: '/11-evaluation-et-gouvernance' },
          { text: '12 · Plan du bootcamp', link: '/12-plan-bootcamp' },
          { text: '13 · Questions ouvertes', link: '/13-questions-ouvertes' },
          { text: '14 · Design, UX et intégration', link: '/14-design-ux-et-integration' },
        ],
      },
      {
        text: "Cas d'usage PLUS et SysWoe",
        collapsed: false,
        items: [
          { text: "Vue d'ensemble et méthode", link: '/cas-usage/' },
          { text: 'PLUS', link: '/cas-usage/plus' },
          { text: 'SysWoe', link: '/cas-usage/syswoe' },
          { text: 'Mise en œuvre commune', link: '/cas-usage/mise-en-oeuvre' },
        ],
      },
      {
        text: 'Faisabilité et étude technique',
        collapsed: false,
        items: [
          { text: 'Synthèse, socle et méthode', link: '/faisabilite/' },
          { text: 'PLUS', link: '/faisabilite/plus' },
          { text: 'SysWoe', link: '/faisabilite/syswoe' },
          { text: "Plan d'exécution", link: '/faisabilite/execution' },
        ],
      },
      {
        text: 'Intégration par solution',
        collapsed: true,
        items: [
          { text: 'PLUS', link: '/integrations/plus' },
          { text: 'SysWoe', link: '/integrations/syswoe' },
          { text: 'SCoPE', link: '/integrations/scope' },
          { text: 'Kiosk Kollectif', link: '/integrations/kiosk' },
        ],
      },
      {
        text: "Décisions d'architecture",
        collapsed: true,
        items: [
          { text: '0001 · RAG avant entraînement', link: '/adr/0001-rag-avant-entrainement' },
          { text: "0002 · Local d'abord", link: '/adr/0002-local-first' },
          { text: '0003 · Recherche lexicale par défaut', link: '/adr/0003-retriever-lexical-par-defaut' },
          { text: "0004 · Contrat d'API commun", link: '/adr/0004-contrat-api-commun' },
          { text: '0005 · Pas de profilage', link: '/adr/0005-pas-de-profilage' },
          { text: '0006 · Licence', link: '/adr/0006-licence' },
          { text: '0007 · Widget, API et MCP', link: '/adr/0007-integration-widget-api-mcp' },
        ],
      },
      {
        text: 'Préparation et données',
        collapsed: true,
        items: [
          { text: 'Guide de préparation', link: '/preparation/guide' },
          { text: 'Collecte et stockage des données', link: '/preparation/collecte-donnees' },
        ],
      },
      {
        text: 'Ressources',
        collapsed: true,
        items: [
          { text: 'Maquette interactive', link: '/ressources/maquette' },
          { text: 'Identité visuelle', link: '/brand/' },
          { text: 'Présentations', link: '/ressources/presentations' },
          { text: 'Journal du bootcamp', link: '/journal' },
          { text: 'Déployer ce site', link: '/ressources/deploiement-site' },
        ],
      },
    ],

    outline: { level: [2, 3], label: 'Sur cette page' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
          modal: {
            displayDetails: 'Afficher le détail',
            resetButtonTitle: 'Effacer la recherche',
            backButtonTitle: 'Fermer la recherche',
            noResultsText: 'Aucun résultat pour',
            footer: { selectText: 'choisir', navigateText: 'naviguer', closeText: 'fermer' },
          },
        },
      },
    },
    editLink: { pattern: `${REPO}/edit/${BRANCH}/docs/:path`, text: 'Modifier cette page sur GitHub' },
    socialLinks: [{ icon: 'github', link: REPO }],
    docFooter: { prev: 'Page précédente', next: 'Page suivante' },
    lastUpdated: { text: 'Mis à jour le', formatOptions: { dateStyle: 'long' } },
    darkModeSwitchLabel: 'Apparence',
    lightModeSwitchTitle: 'Passer en clair',
    darkModeSwitchTitle: 'Passer en sombre',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Haut de page',
    langMenuLabel: 'Langue',
    notFound: {
      title: 'PAGE INTROUVABLE',
      quote: "Pas de source, pas de réponse : cette page n'existe pas.",
      linkText: "Retour à l'accueil",
    },
    footer: {
      message: 'Bootcamp Communalis · HubCity · WoeLab · Lomé, décembre 2026. Code sous licence MIT (provisoire) ; les corpus gardent leur licence propre.',
      copyright: 'Équipe 2 · PLUS',
    },
  },
})
