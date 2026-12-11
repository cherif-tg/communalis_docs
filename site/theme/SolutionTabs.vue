<script setup lang="ts">
// Onglets des solutions HubCity : une rangée pour choisir la solution,
// une rangée pour les pages de la solution courante. Affiché sur toutes les pages /solutions/.
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'

const SOLUTIONS = [
  { id: 'syswoe', name: 'SysWoe', desc: 'Monnaie locale WOE' },
  { id: 'scope', name: 'SCoPE', desc: 'Collecte du plastique' },
  { id: 'kiosk', name: 'Kiosk Kollectif', desc: "Prêt d'outils" },
  { id: 'plus', name: 'PLUS', desc: 'Réseau culturel' },
]
const BASE_PAGES = [
  { slug: '', label: "Vue d'ensemble" },
  { slug: 'cas-usage', label: "Cas d'usage" },
  { slug: 'etude-technique', label: 'Étude technique' },
  { slug: 'integration', label: 'Intégration' },
]
const EXTRA: Record<string, { slug: string; label: string; before: string }[]> = {
  kiosk: [{ slug: 'modele-de-donnees', label: 'Modèle de données', before: 'integration' }],
}

function pagesFor(sol: string) {
  const pages = [...BASE_PAGES]
  for (const extra of EXTRA[sol] || []) {
    const i = pages.findIndex((p) => p.slug === extra.before)
    pages.splice(i < 0 ? pages.length : i, 0, { slug: extra.slug, label: extra.label })
  }
  return pages
}

const route = useRoute()
const current = computed(() => {
  const m = route.path.match(/\/solutions\/([^/]+)\/?([^/]*)/)
  if (!m) return { inSolutions: route.path.includes('/solutions'), sol: '', page: '' }
  return { inSolutions: true, sol: m[1], page: m[2].replace(/\.html$/, '').replace(/^index$/, '') }
})
const link = (sol: string, slug = '') => withBase(`/solutions/${sol}/${slug}`)
</script>

<template>
  <nav v-if="current.inSolutions" class="sol-tabs" aria-label="Solutions HubCity">
    <div class="sol-row">
      <a
        v-for="s in SOLUTIONS"
        :key="s.id"
        :href="link(s.id)"
        class="sol"
        :class="{ active: current.sol === s.id }"
        :aria-current="current.sol === s.id ? 'true' : undefined"
      >
        <span class="name">{{ s.name }}</span>
        <span class="desc">{{ s.desc }}</span>
      </a>
    </div>
    <div v-if="current.sol" class="page-row">
      <a
        v-for="p in pagesFor(current.sol)"
        :key="p.slug"
        :href="link(current.sol, p.slug)"
        class="page"
        :class="{ active: current.page === p.slug }"
        :aria-current="current.page === p.slug ? 'page' : undefined"
      >{{ p.label }}</a>
    </div>
  </nav>
</template>

<style scoped>
.sol-tabs { margin: 0 0 32px; }
.sol-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1.5px solid var(--vp-c-text-1);
}
.sol {
  display: block;
  padding: 12px 14px;
  text-decoration: none;
  color: var(--vp-c-text-1);
  border-right: 1px solid var(--vp-c-text-1);
  transition: background 0.2s, color 0.2s;
}
.sol:last-child { border-right: 0; }
.sol:hover { background: var(--vp-c-bg-soft); }
.sol .name { display: block; font-weight: 700; font-size: 15px; line-height: 1.2; }
.sol .desc {
  display: block;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
  margin-top: 3px;
}
.sol.active { background: var(--c-ink, #15140F); color: var(--c-yellow, #F2CC2F); }
.sol.active .desc { color: #BDB8A6; }
.dark .sol.active { background: var(--c-yellow, #F2CC2F); color: var(--c-ink, #15140F); }
.dark .sol.active .desc { color: #3A372E; }
.page-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 22px;
  border-bottom: 1.5px solid var(--vp-c-text-1);
  padding: 12px 2px 0;
}
.page {
  position: relative;
  padding: 0 0 10px;
  text-decoration: none;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}
.page::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1.5px;
  height: 3px;
  background: var(--vp-c-text-1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s cubic-bezier(0.7, 0, 0.2, 1);
}
.page:hover { color: var(--vp-c-text-1); }
.page:hover::after { transform: scaleX(0.35); }
.page.active { color: var(--vp-c-text-1); font-weight: 700; }
.page.active::after { transform: scaleX(1); }
@media (max-width: 640px) {
  .sol-row { grid-template-columns: repeat(2, 1fr); }
  .sol:nth-child(2) { border-right: 0; }
  .sol:nth-child(-n + 2) { border-bottom: 1px solid var(--vp-c-text-1); }
}
@media (prefers-reduced-motion: reduce) { .page::after { transition: none; } }
</style>
