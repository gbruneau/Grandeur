<script setup>
// Dialog of the toolbar's filter button: one button per category, pressed to
// show it on the list; none pressed shows everything. Changes apply at once.
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { t } from '@/i18n'
import { clearFilter, filterActive, filterIds, filterOpen, toggleCategory } from '@/filter'
import { sortedCategories, state } from '@/store'

const dialog = ref(null)

/** Every category, with how many measurements it has. */
const rows = computed(() =>
  sortedCategories.value.map((c) => ({ id: c.id, name: c.name, n: state.measures.filter((m) => m.categoryId === c.id).length })),
)

onMounted(() => dialog.value.showModal())

function close() {
  filterOpen.value = false
}

function backdrop(event) {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <dialog ref="dialog" class="dialog" aria-labelledby="filter-title" @close="close" @click="backdrop">
    <div class="dialog__head">
      <h2 id="filter-title" class="with-icon"><AppIcon name="filter" :size="22" /> {{ t('filter.title') }}</h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="close">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <p class="hint">{{ t('filter.hint') }}</p>
    <div class="cats">
      <button
        v-for="row in rows"
        :key="row.id"
        type="button"
        class="chip"
        :class="{ on: filterIds.includes(row.id), empty: !row.n }"
        :aria-pressed="filterIds.includes(row.id)"
        :title="t('filter.count', { n: row.n })"
        @click="toggleCategory(row.id)"
      >
        <AppIcon v-if="filterIds.includes(row.id)" name="check" :size="16" />
        {{ row.name }}
        <span class="count">{{ row.n }}</span>
      </button>
    </div>

    <div class="dialog__actions">
      <button type="button" class="secondary with-icon" :disabled="!filterActive" @click="clearFilter">
        <AppIcon name="filterOff" :size="18" /> {{ t('filter.clear') }}
      </button>
      <button type="button" @click="close">{{ t('common.close') }}</button>
    </div>
  </dialog>
</template>

<style scoped>
.hint {
  color: var(--muted);
  font-size: 0.85rem;
  margin: 0 0 0.5rem;
}
.cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  max-height: 55vh;
  overflow-y: auto;
  padding: 0.1rem;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: 0.95rem;
  cursor: pointer;
}
.chip:hover {
  border-color: var(--accent);
}
.chip.on {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}
.chip.empty:not(.on) {
  color: var(--muted);
}
.count {
  font-size: 0.75rem;
  opacity: 0.75;
}
</style>
