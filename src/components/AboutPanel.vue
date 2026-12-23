<script setup>
import AppIcon from '@/components/AppIcon.vue'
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
        <p>Vos mesures sous la main quand vous magasinez : meubles, fenêtres, portes, pièces…</p>
      </div>
    </section>

    <section class="card">
      <h2>Crédits</h2>
      <p>Conçue par <strong>Guy Bruneau</strong>.</p>
      <ul class="links">
        <li v-for="link in LINKS" :key="link.href">
          <a :href="link.href" target="_blank" rel="noopener" class="with-icon">
            <AppIcon :name="link.icon" :size="20" /> {{ link.label }}
          </a>
        </li>
      </ul>
      <p>
        Programmée avec l’aide de <strong>Claude</strong>, l’IA d’Anthropic, au moyen de
        <a href="https://claude.com/claude-code" target="_blank" rel="noopener">Claude Code</a>.
      </p>
      <p class="small">
        Construite avec <a href="https://vuejs.org" target="_blank" rel="noopener">Vue</a> et
        <a href="https://vite.dev" target="_blank" rel="noopener">Vite</a>. Icônes inspirées de
        <a href="https://fonts.google.com/icons" target="_blank" rel="noopener">Material Symbols</a> (Apache 2.0).
      </p>
    </section>

    <section class="card">
      <h2 class="with-icon"><AppIcon name="lock" :size="20" /> Confidentialité</h2>
      <p>
        Vos mesures et vos catégories restent dans votre navigateur, sur cet appareil. Il n’y a ni compte ni
        serveur. Un lien de partage contient les mesures elles-mêmes : seules les personnes à qui vous l’envoyez peuvent les voir.
      </p>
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
