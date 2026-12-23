<script setup>
// Add or edit a measure: its name, its category, then one length field per
// property of that category (height, width, …), and a note.
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import LengthInput from '@/components/LengthInput.vue'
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
    const cm = existing.values[p.id]
    if (cm == null) continue
    const text = formatLength(cm, state.unit)
    texts.value[p.name] = text
    original[p.name] = { text, cm }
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

const cmFor = (property) => {
  const text = textFor(property)
  const kept = Object.entries(original).find(([k]) => sameName(k, property.name))?.[1]
  if (kept && kept.text === text) return kept.cm
  return parseLength(text, state.inputUnit)
}

const invalid = computed(() => (category.value?.properties ?? []).some((p) => Number.isNaN(cmFor(p))))
const canSave = computed(() => name.value.trim() && category.value && !invalid.value)

onMounted(() => {
  dialog.value.showModal()
  if (!existing) nameInput.value?.focus()
})

function save() {
  if (!canSave.value) return
  const values = {}
  for (const p of category.value.properties) values[p.id] = cmFor(p)
  saveMeasure({ id: existing?.id, name: name.value, categoryId: categoryId.value, values, note: note.value })
  emit('close', 'saved')
}

function remove() {
  if (confirm(`Supprimer « ${existing.name} » ?`)) {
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
        {{ existing ? 'Modifier la mesure' : 'Nouvelle mesure' }}
      </h2>
      <button type="button" class="dialog__x" title="Fermer" aria-label="Fermer" @click="emit('close')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <form @submit.prevent="save">
      <div class="two">
        <div>
          <label for="measure-name">Nom</label>
          <input id="measure-name" ref="nameInput" v-model="name" autocomplete="off" placeholder="ex. Fenêtre de la cuisine" />
        </div>
        <div>
          <label for="measure-category">Catégorie</label>
          <select id="measure-category" v-model="categoryId">
            <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
      </div>

      <fieldset v-if="category?.properties.length" class="fields">
        <legend class="visually-hidden">Mesures</legend>
        <LengthInput
          v-for="p in category.properties"
          :id="'m-' + p.id"
          :key="p.id"
          :label="p.name"
          :model-value="textFor(p)"
          @update:model-value="setText(p, $event)"
        />
      </fieldset>
      <p v-else class="empty-props">
        Cette catégorie n’a rien à mesurer. Ajoutez des mesures (hauteur, largeur…) dans Réglages, Catégories.
      </p>

      <label for="measure-note">Note</label>
      <textarea id="measure-note" v-model="note" rows="2" placeholder="ex. Mesuré sans le cadrage" />

      <div class="dialog__actions">
        <button type="submit" class="with-icon" :disabled="!canSave">
          <AppIcon name="check" :size="18" /> Enregistrer
        </button>
        <button type="button" class="secondary" @click="emit('close')">Annuler</button>
        <button v-if="existing" type="button" class="secondary danger-text with-icon" @click="remove">
          <AppIcon name="delete" :size="18" /> Supprimer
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
