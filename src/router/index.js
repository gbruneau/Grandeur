import { createRouter, createWebHashHistory } from 'vue-router'
import InfoView from '@/views/InfoView.vue'
import MeasuresView from '@/views/MeasuresView.vue'
import SettingsView from '@/views/SettingsView.vue'
import SharedView from '@/views/SharedView.vue'
import { rememberRoute, view } from '@/session'

// Hash URLs (#/reglages) so the app works on any static host. Every page is
// in the main bundle, so the whole app works offline.
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'measures', component: MeasuresView },
    { path: '/partage', name: 'shared', component: SharedView },
    { path: '/reglages', redirect: '/reglages/categories' },
    { path: '/reglages/:tab(categories|unites|sauvegarde)', name: 'settings', component: SettingsView },
    { path: '/aide', name: 'help', component: InfoView },
    { path: '/a-propos', name: 'about', component: InfoView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  // Back/forward keeps its place; the list comes back where it was left
  // (also after closing the app); other pages open at the top.
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.name === 'measures') return new Promise((resolve) => setTimeout(() => resolve({ top: view.scroll }), 50))
    return { top: 0 }
  },
})

router.afterEach((to) => rememberRoute(to))

export default router
