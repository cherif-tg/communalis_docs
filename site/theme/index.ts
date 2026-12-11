import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import SolutionTabs from './SolutionTabs.vue'
import './fonts.css'
import './style.css'

export default {
  extends: DefaultTheme,
  // Onglets des solutions en tête de chaque page /solutions/
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-before': () => h(SolutionTabs) }),
} satisfies Theme
