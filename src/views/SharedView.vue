<script setup>
// Measures received by link: shown in this device's units, read-only, with a
// button to add them to "Mes mesures".
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { decodeMeasures } from '@/share'
import { t } from '@/i18n'
import { sexLabel } from '@/shoes'
import { addReceived, findCategoryByName, localName, sameName, showLength, showValue, state } from '@/store'
import { registerShare } from '@/toolbar'

const route = useRoute()
const shared = ref(null) // { message, groups }
const error = ref(false)
const result = ref(null) // { added, skipped } after "Ajouter à mes mesures"

watch(
  () => route.query.l,
  async (data) => {
    shared.value = null
    error.value = false
    result.value = null
    try {
      if (!data) throw new Error('no link')
      shared.value = await decodeMeasures(String(data))
    } catch {
      error.value = true
    }
  },
  { immediate: true },
)

const groups = computed(() => shared.value?.groups ?? [])
const count = computed(() => groups.value.reduce((n, g) => n + g.measures.length, 0))

// Already in my measures: same name in the same category (also when its
// default name is in another language).
const mine = (groupName, measureName) => {
  const category = findCategoryByName(groupName)
  return !!category && state.measures.some((m) => m.categoryId === category.id && sameName(m.name, measureName))
}

function addAll() {
  const list = groups.value.flatMap((g) => g.measures.map((m) => ({ ...m, category: g.name, person: g.person, properties: g.properties })))
  result.value = addReceived(list)
}

registerShare({ groups: () => groups.value, enabled: () => count.value > 0, reply: true })
</script>

<template>
  <section>
    <div class="banner">
      <AppIcon name="share" :size="20" />
      <div>
        <strong>{{ t('shared.title') }}</strong>
        <p>{{ t('shared.intro') }}</p>
      </div>
    </div>

    <p v-if="error" class="empty">
      {{ t('shared.bad') }}<br />
      <RouterLink to="/">{{ t('shared.back') }}</RouterLink>
    </p>

    <template v-else-if="shared">
      <blockquote v-if="shared.message" class="message">
        <span class="message__label">{{ t('shared.message') }}</span>
        <p class="message__text">{{ shared.message }}</p>
      </blockquote>

      <p v-if="!count" class="empty">{{ t('shared.none') }}</p>

      <div v-for="(group, g) in groups" :key="g" class="group">
        <h2>{{ localName('category', group.name) }}</h2>
        <ul class="measures">
          <li v-for="(m, i) in group.measures" :key="i">
            <article class="measure card">
              <header>
                <h3>{{ m.name }}</h3>
                <span v-if="group.person && sexLabel(m.sex)" class="tag">{{ sexLabel(m.sex) }}</span>
                <span v-if="mine(group.name, m.name)" class="tag">{{ t('shared.mine') }}</span>
              </header>
              <dl>
                <div v-for="p in group.properties" :key="p.name" :class="{ missing: m.values[p.name] == null }">
                  <dt>{{ localName('property', p.name) }}</dt>
                  <dd>{{ m.values[p.name] != null ? showValue(p, m.values[p.name], m.sex, group.person) : '—' }}</dd>
                </div>
                <div v-for="(x, i) in m.extras ?? []" :key="'x' + i" :class="{ missing: x.value == null }">
                  <dt>{{ x.name }}</dt>
                  <dd>{{ x.value != null ? showLength(x.value, group.person) : '—' }}</dd>
                </div>
              </dl>
              <p v-if="m.note" class="note">{{ m.note }}</p>
            </article>
          </li>
        </ul>
      </div>

      <p v-if="result" class="result" role="status">
        <AppIcon name="check" :size="18" />
        {{ t('shared.added', { a: result.added, k: result.skipped }) }}
      </p>

      <div class="toolbar">
        <button v-if="count && !result" type="button" class="with-icon" @click="addAll">
          <AppIcon name="addTo" :size="18" /> {{ t('shared.addAll') }}
        </button>
        <RouterLink to="/" class="with-icon">{{ t('shared.back') }}</RouterLink>
      </div>
    </template>
  </section>
</template>

<style scoped>
.banner {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 12%, var(--bg));
}
.banner > svg {
  flex: none;
  margin-top: 0.15rem;
  color: var(--accent);
}
.banner p {
  margin: 0.15rem 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}
.message {
  margin: 0 0 1.25rem;
  padding: 0.75rem 1rem;
  border-left: 4px solid var(--accent);
  border-radius: 0 10px 10px 0;
  background: var(--surface);
  font-size: 1.05rem;
}
.message__label {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.message__text {
  margin: 0.2rem 0 0;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.group + .group {
  margin-top: 1.5rem;
}
h2 {
  margin: 0 0 0.6rem;
  padding: 0.2rem 0;
  border-bottom: 2px solid var(--accent);
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}
.measures {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.measure {
  padding: 0.75rem 0.9rem;
}
.measure header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}
h3 {
  flex: 1;
  margin: 0;
  font-size: 1.05rem;
}
.tag {
  font-size: 0.75rem;
  color: var(--muted);
  white-space: nowrap;
}
dl {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: 0.15rem 1rem;
  margin: 0.4rem 0 0;
}
dl > div {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.25rem 0;
  border-bottom: 1px dashed var(--line);
}
dt {
  color: var(--muted);
}
dd {
  margin: 0;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.missing dd {
  color: var(--muted);
  font-weight: 400;
}
.note {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  font-style: italic;
  color: var(--muted);
}
.result {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 1.25rem;
}
.result svg {
  color: var(--accent);
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 1.25rem;
}
</style>
