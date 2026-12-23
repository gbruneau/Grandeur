<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AboutPanel from '@/components/AboutPanel.vue'
import AppIcon from '@/components/AppIcon.vue'
import HelpPanel from '@/components/HelpPanel.vue'
import { t } from '@/i18n'

const route = useRoute()
const tab = computed(() => (route.name === 'about' ? 'about' : 'help'))
</script>

<template>
  <div>
    <nav class="tabs" role="tablist" :aria-label="t('nav.info')">
      <RouterLink to="/aide" role="tab" :aria-selected="tab === 'help'" :class="{ active: tab === 'help' }">
        <AppIcon name="help" :size="18" /> {{ t('nav.help') }}
      </RouterLink>
      <RouterLink to="/a-propos" role="tab" :aria-selected="tab === 'about'" :class="{ active: tab === 'about' }">
        <AppIcon name="info" :size="18" /> {{ t('nav.about') }}
      </RouterLink>
    </nav>
    <HelpPanel v-if="tab === 'help'" role="tabpanel" />
    <AboutPanel v-else role="tabpanel" />
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  border-bottom: 2px solid var(--line);
  margin-bottom: 1rem;
}
.tabs a {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 0.25rem;
  color: var(--muted);
  text-decoration: none;
  font-weight: 600;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
}
.tabs a:hover {
  color: var(--text);
}
.tabs a.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}
</style>
