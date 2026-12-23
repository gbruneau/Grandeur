<script setup>
// Add or edit a measure: its name, its category, then one length field per
// property of that category (height, width, …), and a note.
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import LengthInput from '@/components/LengthInput.vue'
import ShoeInput from '@/components/ShoeInput.vue'
import { t } from '@/i18n'
import { showCategory } from '@/filter'
import { SEXES, SHOE_SYSTEMS, formatSize, parseShoe, sexLabel, sizeFrom } from '@/shoes'
import { deleteMeasure, findCategory, findMeasure, sameName, saveMeasure, sortedCategories, state } from '@/store'
import { formatLength, parseLength } from '@/units'

const props = defineProps({
  id: { type: String, default: null }, // measure to edit; none = new measure
  categoryId: { type: String, default: null }, // category offered for a new measure
})
const emit = defineEmits(['close'])

const existing = props.id ? findMeasure(props.id) : null
const dialog = ref(null)
const nameInput = ref(null)

const name = ref(existing?.name ?? '')
const note = ref(existing?.note ?? '')
const sex = ref(existing?.sex ?? '')
const categoryId = ref(
  existing?.categoryId ?? (findCategory(props.categoryId) ? props.categoryId : sortedCategories.value[0]?.id ?? ''),
)
const category = computed(() => findCategory(categoryId.value))

// Field texts by property name, so switching category keeps what was typed
// for properties with the same name (Hauteur, Largeur…).
const texts = ref({})
const original = {} // text shown at first → exact stored value, kept if untouched
if (existing) {
  for (const p of findCategory(existing.categoryId)?.properties ?? []) {
    const value = existing.values[p.id]
    if (value == null) continue
    let text
    if (p.kind === 'text') text = String(value)
    else if (p.kind === 'shoe') {
      const system = state.shoeSystem === 'na' && !existing.sex ? 'eu' : state.shoeSystem
      text = `${SHOE_SYSTEMS[system].short} ${formatSize(sizeFrom(value, system, existing.sex))}`
    } else text = formatLength(value, state.unit)
    texts.value[p.name] = text
    original[p.name] = { text, value, sex: existing.sex ?? '' }
  }
}

const textFor = (property) => {
  const key = Object.keys(texts.value).find((k) => sameName(k, property.name))
  return key ? texts.value[key] : ''
}
const setText = (property, value) => {
  const key = Object.keys(texts.value).find((k) => sameName(k, property.name)) ?? property.name
  texts.value[key] = value
}

/** The value to save: cm, text, null (empty) or NaN (not understood). */
const valueFor = (property) => {
  const text = textFor(property)
  if (property.kind === 'text') return text.trim() || null
  const kept = Object.entries(original).find(([k]) => sameName(k, property.name))?.[1]
  if (kept && kept.text === text && (property.kind !== 'shoe' || kept.sex === sex.value)) return kept.value
  if (property.kind === 'shoe') {
    const r = parseShoe(text, sex.value, state.shoeSystem)
    return r == null ? null : r.error ? NaN : r.foot
  }
  return parseLength(text, state.inputUnit)
}

const invalid = computed(() => (category.value?.properties ?? []).some((p) => Number.isNaN(valueFor(p))))
const canSave = computed(() => name.value.trim() && category.value && !invalid.value)

onMounted(() => {
  dialog.value.showModal()
  if (!existing) nameInput.value?.focus()
})

function save() {
  if (!canSave.value) return
  const values = {}
  for (const p of category.value.properties) values[p.id] = valueFor(p)
  saveMeasure({ id: existing?.id, name: name.value, categoryId: categoryId.value, values, note: note.value, sex: sex.value })
  showCategory(categoryId.value)
  emit('close', 'saved')
}

function remove() {
  if (confirm(t('dlg.confirmDelete', { name: existing.name }))) {
    deleteMeasure(existing.id)
    emit('close', 'deleted')
  }
}

function backdrop(event) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="dialog measure" aria-labelledby="measure-title" @close="emit('close')" @click="backdrop">
    <div class="dialog__head">
      <h2 id="measure-title" class="with-icon">
        <AppIcon :name="existing ? 'pencil' : 'add'" :size="22" />
        {{ existing ? t('dlg.edit') : t('dlg.new') }}
      </h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="emit('close')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <form @submit.prevent="save">
      <div class="two">
        <div>
          <label for="measure-name">{{ t('dlg.name') }}</label>
          <input
            id="measure-name"
            ref="nameInput"
            :value="name"
            @input="name = $event.target.value"
            autocomplete="off"
            :placeholder="category?.person ? t('dlg.namePhPerson') : t('dlg.namePh')"
          />
        </div>
        <div>
          <label for="measure-category">{{ t('dlg.category') }}</label>
          <select id="measure-category" v-model="categoryId">
            <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
      </div>

      <fieldset v-if="category?.person" class="sex">
        <legend>{{ t('dlg.for') }}</legend>
        <label v-for="key in SEXES" :key="key">
          <input v-model="sex" type="radio" name="measure-sex" :value="key" /> {{ sexLabel(key) }}
        </label>
        <label><input v-model="sex" type="radio" name="measure-sex" value="" /> {{ t('dlg.unspecified') }}</label>
      </fieldset>

      <fieldset v-if="category?.properties.length" class="fields">
        <legend class="visually-hidden">{{ t('dlg.measures') }}</legend>
        <template v-for="p in category.properties" :key="p.id">
          <ShoeInput
            v-if="p.kind === 'shoe'"
            :id="'m-' + p.id"
            :label="p.name"
            :sex="sex"
            :model-value="textFor(p)"
            @update:model-value="setText(p, $event)"
          />
          <div v-else-if="p.kind === 'text'" class="text-field">
            <label :for="'m-' + p.id">{{ p.name }}</label>
            <input
              :id="'m-' + p.id"
              autocomplete="off"
              :placeholder="t('dlg.textPh')"
              :value="textFor(p)"
              @input="setText(p, $event.target.value)"
            />
          </div>
          <LengthInput
            v-else
            :id="'m-' + p.id"
            :label="p.name"
            :body="!!category.person"
            :model-value="textFor(p)"
            @update:model-value="setText(p, $event)"
          />
        </template>
      </fieldset>
      <p v-else class="empty-props">
        {{ t('dlg.noProps') }}
      </p>

      <label for="measure-note">{{ t('dlg.note') }}</label>
      <textarea id="measure-note" :value="note" @input="note = $event.target.value" rows="2" :placeholder="t('dlg.notePh')" />

      <div class="dialog__actions">
        <button type="submit" class="with-icon" :disabled="!canSave">
          <AppIcon name="check" :size="18" /> {{ t('dlg.save') }}
        </button>
        <button type="button" class="secondary" @click="emit('close')">{{ t('common.cancel') }}</button>
        <button v-if="existing" type="button" class="secondary danger-text with-icon" @click="remove">
          <AppIcon name="delete" :size="18" /> {{ t('common.delete') }}
        </button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
.measure {
  width: min(34rem, calc(100vw - 1.5rem));
  max-height: calc(100dvh - 1.5rem);
}
label {
  display: block;
  margin-bottom: 0.2rem;
  font-weight: 600;
  font-size: 0.9rem;
}
input,
select,
textarea {
  width: 100%;
}
textarea {
  font: inherit;
  color: inherit;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 0.5rem 0.65rem;
  resize: vertical;
}
.two {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.6rem;
  margin-bottom: 0.9rem;
}
.fields {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
  gap: 0.3rem 0.8rem;
  margin: 0 0 0.6rem;
  padding: 0.8rem 0.8rem 0.3rem;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 5%, var(--surface));
}
.sex {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.3rem 1rem;
  border: none;
  padding: 0;
  margin: 0 0 0.9rem;
}
.sex legend {
  float: left;
  margin-right: 0.4rem;
  padding: 0;
  font-weight: 600;
  font-size: 0.9rem;
}
.sex label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
  font-weight: 400;
  font-size: 1rem;
  cursor: pointer;
}
.sex input {
  width: auto;
}
.text-field {
  margin-bottom: 1.2rem;
}
.empty-props {
  font-size: 0.85rem;
  color: var(--muted);
}
.danger-text {
  margin-left: auto;
  color: var(--danger);
  border-color: color-mix(in srgb, var(--danger) 50%, transparent);
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
