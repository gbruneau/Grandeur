<script setup>
// Dialog to create or edit a category: its name, whether it is about a
// person, and what is measured in it. Nothing changes until Save.
import { computed, nextTick, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { t } from '@/i18n'
import {
  KINDS,
  categoryLosses,
  checkCategory,
  deleteCategory,
  findCategory,
  measureCount,
  newCategoryProperties,
  saveCategory,
} from '@/store'

const props = defineProps({
  // The category to edit; none to create one.
  categoryId: { type: String, default: '' },
})
const emit = defineEmits(['close'])

const existing = findCategory(props.categoryId)
const dialog = ref(null)
const nameInput = ref(null)
const list = ref(null)

let tempId = 0
const name = ref(existing?.name ?? '')
const person = ref(!!existing?.person)
// Draft rows: { row (stable key), id (existing property) or key (default), name, kind }.
const rows = ref(
  (existing ? existing.properties : newCategoryProperties()).map((p) => ({
    row: `r${tempId++}`,
    id: p.id,
    key: p.key,
    name: p.name,
    kind: p.kind ?? 'length',
  })),
)

const draft = () => ({ id: existing?.id, name: name.value, person: person.value, properties: rows.value })
const problem = computed(() => checkCategory(draft()))
const count = existing ? measureCount(existing.id) : 0

onMounted(() => {
  dialog.value.showModal()
  if (!existing) nameInput.value?.focus()
})

async function addRow() {
  rows.value.push({ row: `r${tempId++}`, name: '', kind: 'length' })
  await nextTick()
  list.value?.querySelector('li:last-child input')?.focus()
}

function move(i, delta) {
  const [row] = rows.value.splice(i, 1)
  rows.value.splice(i + delta, 0, row)
}

function save() {
  if (problem.value) return
  const lost = existing ? categoryLosses(draft()) : 0
  if (lost && !confirm(t('cat.losses', { n: lost }))) return
  saveCategory(draft())
  emit('close', 'saved')
}

function remove() {
  if (confirm(t('cat.confirmDelete', { name: existing.name }))) {
    deleteCategory(existing.id)
    emit('close', 'deleted')
  }
}

function backdrop(event) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="dialog category" aria-labelledby="category-title" @close="emit('close')" @click="backdrop">
    <div class="dialog__head">
      <h2 id="category-title" class="with-icon">
        <AppIcon :name="existing ? 'pencil' : 'add'" :size="22" />
        {{ existing ? t('cat.edit') : t('cat.newTitle') }}
      </h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="emit('close')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <form @submit.prevent="save">
      <label for="category-name">{{ t('cat.name') }}</label>
      <input id="category-name" ref="nameInput" :value="name" @input="name = $event.target.value" autocomplete="off" :placeholder="t('cat.new')" />

      <label class="person">
        <input v-model="person" type="checkbox" />
        {{ t('cat.person') }}
      </label>

      <fieldset class="props">
        <legend>{{ t('cat.toMeasure') }}</legend>
        <ul ref="list">
          <li v-for="(row, i) in rows" :key="row.row">
            <input :value="row.name" @input="row.name = $event.target.value" :aria-label="t('cat.propName', { n: i + 1 })" :placeholder="t('cat.newPropPh')" />
            <select v-model="row.kind" :aria-label="t('cat.kind')">
              <option v-for="(_, key) in KINDS" :key="key" :value="key">{{ t(`kind.${key}`) }}</option>
            </select>
            <div class="props__buttons">
              <button type="button" class="icon" :disabled="i === 0" :title="t('common.up')" :aria-label="t('common.up')" @click="move(i, -1)">
                <AppIcon name="arrowUp" :size="20" />
              </button>
              <button
                type="button"
                class="icon"
                :disabled="i === rows.length - 1"
                :title="t('common.down')"
                :aria-label="t('common.down')"
                @click="move(i, 1)"
              >
                <AppIcon name="arrowDown" :size="20" />
              </button>
              <button
                type="button"
                class="icon danger"
                :title="t('cat.removeProp', { name: row.name })"
                :aria-label="t('cat.removeProp', { name: row.name })"
                @click="rows.splice(i, 1)"
              >
                <AppIcon name="close" :size="18" />
              </button>
            </div>
          </li>
        </ul>
        <p v-if="!rows.length" class="hint">{{ t('cat.noProps') }}</p>
        <button type="button" class="secondary with-icon add-prop" @click="addRow">
          <AppIcon name="add" :size="18" /> {{ t('cat.addProp') }}
        </button>
      </fieldset>

      <p v-if="problem && (name.trim() || rows.length) && problem.error !== 'cat.err.name'" class="error" role="alert">
        {{ t(problem.error, { name: problem.name }) }}
      </p>

      <div class="dialog__actions">
        <button type="submit" class="dialog__btn" :disabled="!!problem" :title="t('dlg.save')" :aria-label="t('dlg.save')">
          <AppIcon name="check" :size="22" />
        </button>
        <button type="button" class="secondary dialog__btn" :title="t('common.cancel')" :aria-label="t('common.cancel')" @click="emit('close')">
          <AppIcon name="close" :size="22" />
        </button>
        <button
          v-if="existing"
          type="button"
          class="secondary danger-text dialog__btn"
          :disabled="count > 0"
          :title="count ? t('cat.cantDelete') : t('common.delete')"
          :aria-label="t('common.delete')"
          @click="remove"
        >
          <AppIcon name="delete" :size="22" />
        </button>
      </div>
      <p v-if="existing && count" class="hint">{{ t('cat.cantDelete') }} ({{ t('cat.count', { n: count }) }}).</p>
    </form>
  </dialog>
</template>

<style scoped>
.category {
  width: min(34rem, calc(100vw - 1.5rem));
  max-height: calc(100dvh - 1.5rem);
}
label[for='category-name'] {
  display: block;
  margin-bottom: 0.2rem;
  font-weight: 600;
  font-size: 0.9rem;
}
#category-name {
  width: 100%;
}
.person {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0.75rem 0 0.9rem;
  font-size: 0.95rem;
  cursor: pointer;
}
.props {
  margin: 0 0 0.6rem;
  padding: 0.6rem 0.7rem 0.7rem;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 5%, var(--surface));
}
.props legend {
  padding: 0 0.3rem;
  font-weight: 600;
  font-size: 0.9rem;
}
.props ul {
  list-style: none;
  margin: 0 0 0.5rem;
  padding: 0;
}
.props li {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 0.3rem 0.35rem;
  padding: 0.35rem 0;
}
.props li + li {
  border-top: 1px solid var(--line);
}
.props li input {
  grid-column: 1 / -1;
  width: 100%;
  min-width: 0;
}
.props li select {
  min-width: 0;
  font-size: 0.9rem;
  padding-block: 0.3rem;
}
.props__buttons {
  display: flex;
}
.props__buttons .icon {
  min-width: 2.2rem;
  padding: 0.3rem;
}
.add-prop {
  width: 100%;
  justify-content: center;
}
.hint {
  color: var(--muted);
  font-size: 0.85rem;
  margin: 0.4rem 0 0;
}
.error {
  color: var(--danger);
  font-size: 0.9rem;
  margin: 0 0 0.6rem;
}
</style>
