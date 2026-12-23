<script setup>
import { watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import MeasureDialog from '@/components/MeasureDialog.vue'
import FilterDialog from '@/components/FilterDialog.vue'
import ShareBox from '@/components/ShareBox.vue'
import { filterIds, filterOpen } from '@/filter'
import { t } from '@/i18n'
import { isDark, toggleTheme } from '@/theme'
import { canShare, measureDialog, openMeasure, shareOpen, shareSource } from '@/toolbar'

const route = useRoute()
const router = useRouter()
const on = (prefix) => route.path.startsWith(prefix)

// The share panel belongs to the page it was opened on.
watch(() => route.fullPath, () => {
  shareOpen.value = false
  filterOpen.value = false
})

// After saving a measure, show it in "Mes mesures".
function closeMeasure(how) {
  measureDialog.value = null
  if (how === 'saved' && route.path !== '/') router.push('/')
}
</script>

<template>
  <header class="top">
    <nav class="bar" :aria-label="t('nav.toolbar')">
      <div class="side">
        <RouterLink to="/" class="logo" title="Grandeur" aria-label="Grandeur">
          <img src="/favicon.svg" alt="" width="36" height="36" />
        </RouterLink>
        <button type="button" class="round" :title="t('nav.new')" :aria-label="t('nav.new')" @click="openMeasure()">
          <AppIcon name="add" :size="26" />
        </button>
        <RouterLink to="/" class="round" :class="{ active: route.path === '/' }" :title="t('nav.mine')" :aria-label="t('nav.mine')">
          <AppIcon name="checklist" />
        </RouterLink>
        <button
          type="button"
          class="round filter"
          :title="t('nav.filter')"
          :aria-label="filterIds.length ? t('nav.filterOn', { n: filterIds.length }) : t('nav.filter')"
          :disabled="route.path !== '/'"
          @click="filterOpen = true"
        >
          <AppIcon name="filter" />
          <span v-if="filterIds.length" class="badge" aria-hidden="true">{{ filterIds.length }}</span>
        </button>
      </div>
      <div class="side">
        <button
          type="button"
          class="round"
          :title="isDark ? t('nav.light') : t('nav.dark')"
          :aria-label="isDark ? t('nav.light') : t('nav.dark')"
          @click="toggleTheme"
        >
          <!-- Sun in dark mode (to go light), moon in light mode (to go dark). -->
          <AppIcon :name="isDark ? 'sun' : 'moon'" />
        </button>
        <RouterLink to="/aide" class="round" :class="{ active: on('/aide') || on('/a-propos') }" :title="t('nav.help')" :aria-label="t('nav.help')">
          <AppIcon name="help" />
        </RouterLink>
        <RouterLink to="/reglages" class="round" :class="{ active: on('/reglages') }" :title="t('nav.settings')" :aria-label="t('nav.settings')">
          <AppIcon name="gear" />
        </RouterLink>
        <button
          type="button"
          class="round"
          :class="{ active: shareOpen }"
          :title="shareSource?.reply ? t('nav.reply') : t('nav.share')"
          :aria-label="shareSource?.reply ? t('nav.reply') : t('nav.share')"
          :aria-expanded="shareOpen"
          :disabled="!canShare"
          @click="shareOpen = !shareOpen"
        >
          <AppIcon name="share" />
        </button>
      </div>
    </nav>
  </header>
  <main>
    <ShareBox v-if="shareOpen && canShare" />
    <FilterDialog v-if="filterOpen" />
    <MeasureDialog v-if="measureDialog" :key="JSON.stringify(measureDialog)" v-bind="measureDialog" @close="closeMeasure" />
    <RouterView />
  </main>
  <footer class="bottom">
    <RouterLink to="/aide">{{ t('nav.help') }}</RouterLink>
    <span aria-hidden="true">·</span>
    <RouterLink to="/a-propos">{{ t('nav.about') }}</RouterLink>
  </footer>
</template>

<style scoped>
.top {
  position: sticky;
  top: 0;
  z-index: 10;
  margin: 0 -1rem 1.25rem;
  padding: 0.5rem 1rem;
  background: var(--bg);
  border-bottom: 1px solid var(--line);
}
.bar {
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.side {
  display: flex;
  align-items: center;
  gap: 0.1rem;
}
.logo {
  display: flex;
  margin-right: 0.35rem;
  border-radius: 9px;
}
.logo img {
  display: block;
  width: 2.25rem;
  height: 2.25rem;
}
.round {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  text-decoration: none;
}
.round:hover:not(:disabled) {
  color: var(--text);
  background: var(--line);
}
.filter {
  position: relative;
}
.filter .badge {
  position: absolute;
  top: 0.1rem;
  right: 0.05rem;
  min-width: 1.1rem;
  height: 1.1rem;
  padding: 0 0.25rem;
  border-radius: 999px;
  background: var(--accent);
  color: var(--on-accent);
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1.1rem;
  text-align: center;
}
.round:disabled {
  opacity: 0.35;
  cursor: default;
}
.round.active,
.round.active:hover {
  background: var(--accent);
  color: var(--on-accent);
}
/* Eight buttons on a narrow phone: slightly smaller (and more on the narrowest). */
@media (max-width: 340px) {
  .bar,
  .side {
    gap: 0;
  }
  .round {
    width: 2rem !important;
    height: 2rem !important;
  }
}
@media (max-width: 380px) {
  .round {
    width: 2.25rem;
    height: 2.25rem;
  }
  .logo {
    margin-right: 0.15rem;
  }
  .logo img {
    width: 2.1rem;
    height: 2.1rem;
  }
}
.bottom {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 3rem;
  font-size: 0.85rem;
  color: var(--muted);
}
.bottom a {
  color: var(--muted);
}
.bottom a:hover {
  color: var(--accent);
}
</style>
