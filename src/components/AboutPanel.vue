<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { t } from '@/i18n'
import { version } from '../../package.json'

const LINKS = [
  { icon: 'globe', label: 'guybruneau.app', href: 'https://guybruneau.app' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/gbruneau' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/guybruneau1964/' },
]
</script>

<template>
  <div class="about">
    <section class="card intro">
      <img src="/favicon.svg" alt="" width="64" height="64" />
      <div>
        <h2>Grandeur</h2>
        <p class="version">Version {{ version }}</p>
        <p>{{ t('about.tagline') }}</p>
      </div>
    </section>

    <section class="card">
      <h2>{{ t('about.credits') }}</h2>
      <p>{{ t('about.madeBy') }} <strong>Guy Bruneau</strong>.</p>
      <ul class="links">
        <li v-for="link in LINKS" :key="link.href">
          <a :href="link.href" target="_blank" rel="noopener" class="with-icon">
            <AppIcon :name="link.icon" :size="20" /> {{ link.label }}
          </a>
        </li>
      </ul>
      <p>
        {{ t('about.claudeBefore') }} <strong>Claude</strong>{{ t('about.claudeAfter') }}
        <a href="https://claude.com/claude-code" target="_blank" rel="noopener">Claude Code</a>.
      </p>
      <p class="small">
        {{ t('about.builtWith') }} <a href="https://vuejs.org" target="_blank" rel="noopener">Vue</a> {{ t('about.and') }}
        <a href="https://vite.dev" target="_blank" rel="noopener">Vite</a>. {{ t('about.icons') }}
        <a href="https://fonts.google.com/icons" target="_blank" rel="noopener">Material Symbols</a> (Apache 2.0).
      </p>
    </section>

    <section class="card">
      <h2 class="with-icon"><AppIcon name="lock" :size="20" /> {{ t('about.privacy') }}</h2>
      <p>{{ t('about.privacyText') }}</p>
    </section>
  </div>
</template>

<style scoped>
.about {
  display: grid;
  gap: 1rem;
}
.intro {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.intro img {
  border-radius: 14px;
  flex: none;
}
.intro h2 {
  margin: 0;
  font-size: 1.4rem;
}
.version {
  margin: 0 0 0.35rem;
  color: var(--muted);
  font-size: 0.85rem;
}
.intro p:last-child {
  margin: 0;
}
h2 :deep(svg) {
  color: var(--accent);
}
p {
  margin: 0 0 0.75rem;
}
.small {
  font-size: 0.85rem;
  color: var(--muted);
  margin: 0;
}
a {
  color: var(--accent);
}
.links {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.links a {
  padding: 0.45rem 0.85rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  text-decoration: none;
  color: var(--text);
}
.links a:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
