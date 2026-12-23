<script setup>
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { tm } from '@/i18n'

// Each topic shows the icons of the buttons it explains (texts in src/locales).
const SECTIONS = computed(() => tm('help'))
</script>

<template>
  <div class="help">
    <section v-for="section in SECTIONS" :key="section.title" class="card">
      <h2 class="with-icon">
        <AppIcon v-if="section.icon" :name="section.icon" :size="20" />
        {{ section.title }}
      </h2>
      <dl>
        <div v-for="topic in section.topics" :key="topic.name" class="topic">
          <dt>
            <span class="icons" aria-hidden="true">
              <span v-if="topic.badge" class="badge">{{ topic.badge }}</span>
              <template v-for="i in topic.icons" :key="i">
                <img v-if="i === 'app'" src="/favicon.svg" alt="" width="20" height="20" />
                <AppIcon v-else :name="i" :size="20" />
              </template>
            </span>
            {{ topic.name }}
          </dt>
          <dd>{{ topic.text }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.help {
  display: grid;
  gap: 1rem;
}
h2 {
  color: var(--text);
}
h2 :deep(svg) {
  color: var(--accent);
}
dl {
  margin: 0;
}
.topic + .topic {
  margin-top: 0.85rem;
}
dt {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
}
.icons {
  display: inline-flex;
  justify-content: center;
  gap: 0.15rem;
  min-width: 2.75rem;
  padding: 0.3rem 0.4rem;
  border-radius: 8px;
  background: color-mix(in srgb, var(--accent) 12%, var(--surface));
  color: var(--accent);
}
.badge {
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 20px;
}
dd {
  margin: 0.2rem 0 0 3.35rem;
  color: var(--muted);
  font-size: 0.92rem;
}
</style>
