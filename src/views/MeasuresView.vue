<script setup>
// "Mes mesures": every measure, grouped by category, with a search box.
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { matchScore } from '@/search'
import { toShareGroups } from '@/share'
import { SEXES } from '@/shoes'
import { groupMeasures, showValue, sortedCategories, state } from '@/store'
import { openMeasure, registerShare } from '@/toolbar'

const query = ref('')

// The search looks in the name, the note and the category.
const groups = computed(() => {
  const q = query.value.trim()
  const names = new Map(state.categories.map((c) => [c.id, c.name]))
  const shown = q
    ? state.measures.filter((m) => matchScore(`${m.name} ${m.note} ${names.get(m.categoryId) ?? ''}`, q))
    : state.measures
  return groupMeasures(shown)
})
const shownCount = computed(() => groups.value.reduce((n, g) => n + g.measures.length, 0))

// Share what is shown (all measures, or the search results).
registerShare({ groups: () => toShareGroups(groups.value), enabled: () => shownCount.value > 0 })
</script>

<template>
  <section>
    <div v-if="state.measures.length" class="search">
      <AppIcon name="search" :size="20" />
      <input v-model="query" type="search" placeholder="Rechercher une mesure…" aria-label="Rechercher une mesure" />
    </div>

    <div v-if="!state.measures.length" class="welcome card">
      <AppIcon name="ruler" :size="40" />
      <h2>Aucune mesure pour l’instant</h2>
      <p>Mesurez vos fenêtres, portes, meubles ou pièces, notez vos pointures et tailles, et gardez tout sous la main au magasin.</p>
      <button type="button" class="with-icon" @click="openMeasure()"><AppIcon name="add" :size="20" /> Ajouter une mesure</button>
      <p class="small">Choisissez une catégorie pour avoir les bonnes mesures à prendre :</p>
      <ul class="chips">
        <li v-for="c in sortedCategories" :key="c.id">
          <button type="button" class="secondary" @click="openMeasure({ categoryId: c.id })">{{ c.name }}</button>
        </li>
      </ul>
    </div>

    <p v-else-if="!groups.length" class="empty">Aucune mesure ne correspond à « {{ query }} ».</p>

    <div v-for="group in groups" :key="group.category.id" class="group">
      <div class="group__head">
        <h2>{{ group.category.name }}</h2>
        <button
          type="button"
          class="icon"
          :title="`Ajouter dans ${group.category.name}`"
          :aria-label="`Ajouter une mesure dans ${group.category.name}`"
          @click="openMeasure({ categoryId: group.category.id })"
        >
          <AppIcon name="add" :size="20" />
        </button>
      </div>
      <ul class="measures">
        <li v-for="m in group.measures" :key="m.id">
          <article class="measure card">
            <header>
              <h3>{{ m.name }}</h3>
              <span v-if="group.category.person && SEXES[m.sex]" class="tag">{{ SEXES[m.sex] }}</span>
              <button type="button" class="icon" :title="`Modifier ${m.name}`" :aria-label="`Modifier ${m.name}`" @click="openMeasure({ id: m.id })">
                <AppIcon name="pencil" :size="18" />
              </button>
            </header>
            <dl>
              <div v-for="p in group.category.properties" :key="p.id" :class="{ missing: m.values[p.id] == null }">
                <dt>{{ p.name }}</dt>
                <dd>{{ m.values[p.id] != null ? showValue(p, m.values[p.id], m.sex, group.category.person) : '—' }}</dd>
              </div>
            </dl>
            <p v-if="m.note" class="note">{{ m.note }}</p>
          </article>
        </li>
      </ul>
    </div>

    <p v-if="state.measures.length" class="summary">
      {{ shownCount }} mesure{{ shownCount > 1 ? 's' : '' }}
      <template v-if="shownCount !== state.measures.length"> sur {{ state.measures.length }}</template>
    </p>
  </section>
</template>

<style scoped>
.search {
  position: relative;
  margin-bottom: 1.25rem;
}
.search svg {
  position: absolute;
  left: 0.7rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted);
  pointer-events: none;
}
.search input {
  width: 100%;
  padding-left: 2.4rem;
}
.welcome {
  text-align: center;
}
.welcome > svg {
  color: var(--accent);
}
.welcome h2 {
  margin: 0.3rem 0 0.4rem;
  font-size: 1.2rem;
}
.welcome p {
  color: var(--muted);
}
.small {
  font-size: 0.85rem;
  margin: 1.25rem 0 0.5rem;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.chips button {
  padding: 0.35rem 0.75rem;
  font-size: 0.9rem;
}
.group + .group {
  margin-top: 1.5rem;
}
.group__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2px solid var(--accent);
  margin-bottom: 0.6rem;
}
h2 {
  margin: 0;
  padding: 0.2rem 0;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}
.group__head .icon {
  color: var(--accent);
}
.measures {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.measures > li {
  border: none;
  padding: 0;
}
.measure {
  padding: 0.75rem 0.9rem;
}
.measure header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
h3 {
  flex: 1;
  margin: 0;
  font-size: 1.05rem;
}
.tag {
  padding: 0.1rem 0.55rem;
  border-radius: 999px;
  font-size: 0.78rem;
  background: color-mix(in srgb, var(--accent) 15%, var(--surface));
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
  white-space: pre-line;
}
.summary {
  margin-top: 1.5rem;
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
