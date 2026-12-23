<script setup>
// Add or edit a measure: its name, its category, then one length field per
// property of that category (height, width, …), the measure's own extra
// dimensions (added, removed and reordered by dragging), and a note.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import LengthInput from '@/components/LengthInput.vue'
import ShoeInput from '@/components/ShoeInput.vue'
import { t } from '@/i18n'
import { showCategory } from '@/filter'
import { SEXES, SHOE_SYSTEMS, formatSize, parseShoe, sexLabel, sizeFrom } from '@/shoes'
import { deleteMeasure, findCategory, findMeasure, sameName, saveMeasure, showLength, sortedCategories, state, uid } from '@/store'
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

// ---- The measure's own dimensions -------------------------------------------
// Rows { id, name, text, kept }: kept = the stored value and the text first
// shown for it, so an untouched value is saved exactly as it was.
const extras = ref(
  (existing?.extras ?? []).map((x) => {
    const text = x.value == null ? '' : formatLength(x.value, state.unit)
    return { id: x.id, name: x.name, text, kept: { text, value: x.value } }
  }),
)
const extraList = ref(null)
const body = computed(() => !!category.value?.person)

const extraValue = (x) => (x.kept && x.kept.text === x.text ? x.kept.value : parseLength(x.text, state.inputUnit))
const extraInvalid = (x) => Number.isNaN(extraValue(x))
const extraNoName = (x) => !x.name.trim() && x.text.trim() !== ''

function addExtra() {
  extras.value.push({ id: uid(), name: '', text: '', kept: null })
  nextTick(() => extraList.value?.$el.querySelector('li:last-child input')?.focus())
}

function removeExtra(x) {
  extras.value = extras.value.filter((y) => y !== x)
}

function moveExtraTo(id, index) {
  const list = extras.value
  const from = list.findIndex((x) => x.id === id)
  if (from < 0 || from === index) return
  const [x] = list.splice(from, 1)
  list.splice(Math.max(0, Math.min(index, list.length)), 0, x)
}

// Drag and drop by the handle (⠿), with mouse, finger or pen; arrows from the keyboard.
const dragId = ref(null)
let lastY = 0
let scrollTimer = null

function startDrag(event, x) {
  if (event.button > 0) return
  event.preventDefault()
  dragId.value = x.id
  lastY = event.clientY
  // Listen on the window: the row moves as it is reordered, and the browser
  // stops sending events to an element that has moved.
  addEventListener('pointermove', onDrag)
  addEventListener('pointerup', endDrag)
  addEventListener('pointercancel', endDrag)
  scrollTimer = setInterval(autoScroll, 16)
}

function onDrag(event) {
  if (!dragId.value) return
  lastY = event.clientY
  reorder()
}

/** Puts the dragged row after every other row whose middle is above the pointer. */
function reorder() {
  const ol = extraList.value?.$el
  if (!ol) return
  const top = ol.getBoundingClientRect().top
  const rows = [...ol.children].filter((row) => row.dataset.id !== dragId.value)
  moveExtraTo(dragId.value, rows.filter((row) => top + row.offsetTop + row.offsetHeight / 2 < lastY).length)
}

/** Scrolls the dialog while dragging near its top or bottom. */
function autoScroll() {
  const box = dialog.value?.getBoundingClientRect()
  if (!box) return
  const edge = 60
  const speed = lastY < box.top + edge ? -(box.top + edge - lastY) / 5 : lastY > box.bottom - edge ? (lastY - (box.bottom - edge)) / 5 : 0
  if (speed) {
    dialog.value.scrollBy(0, speed)
    reorder()
  }
}

function endDrag() {
  dragId.value = null
  clearInterval(scrollTimer)
  removeEventListener('pointermove', onDrag)
  removeEventListener('pointerup', endDrag)
  removeEventListener('pointercancel', endDrag)
}

onBeforeUnmount(endDrag)

function keyMove(event, x, delta) {
  event.preventDefault()
  moveExtraTo(x.id, extras.value.indexOf(x) + delta)
  requestAnimationFrame(() => extraList.value?.$el.querySelector(`[data-id="${x.id}"] .handle`)?.focus())
}

const invalid = computed(
  () =>
    (category.value?.properties ?? []).some((p) => Number.isNaN(valueFor(p))) ||
    extras.value.some((x) => extraInvalid(x) || extraNoName(x)),
)
const canSave = computed(() => name.value.trim() && category.value && !invalid.value)

onMounted(() => {
  dialog.value.showModal()
  if (!existing) nameInput.value?.focus()
})

function save() {
  if (!canSave.value) return
  const values = {}
  for (const p of category.value.properties) values[p.id] = valueFor(p)
  saveMeasure({
    id: existing?.id,
    name: name.value,
    categoryId: categoryId.value,
    values,
    note: note.value,
    sex: sex.value,
    extras: extras.value.map((x) => ({ id: x.id, name: x.name, value: extraValue(x) })),
  })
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

      <fieldset class="extras">
        <legend>{{ t('dlg.extras') }}</legend>
        <p v-if="extras.length > 1" class="extras__hint">{{ t('dlg.extrasHint') }}</p>
        <TransitionGroup ref="extraList" tag="ol" name="row" :class="{ dragging: dragId }">
          <li v-for="x in extras" :key="x.id" :data-id="x.id" :class="{ lifted: dragId === x.id }">
            <button
              type="button"
              class="icon handle"
              :title="t('dlg.extraMove')"
              :aria-label="t('dlg.extraMoveAria', { name: x.name || '…' })"
              @pointerdown="startDrag($event, x)"
              @keydown.up="keyMove($event, x, -1)"
              @keydown.down="keyMove($event, x, 1)"
            >
              <AppIcon name="grip" :size="20" />
            </button>
            <div class="extra">
              <input
                :value="x.name"
                @input="x.name = $event.target.value"
                autocomplete="off"
                :placeholder="t('dlg.extraNamePh')"
                :aria-label="t('dlg.extraName')"
                :class="{ invalid: extraNoName(x) }"
              />
              <input
                :value="x.text"
                @input="x.text = $event.target.value"
                inputmode="text"
                autocomplete="off"
                :placeholder="t('len.placeholder')"
                :aria-label="t('dlg.extraValue', { name: x.name || '…' })"
                :class="{ invalid: extraInvalid(x) }"
              />
              <p class="hint" :class="{ error: extraInvalid(x) || extraNoName(x) }">
                <template v-if="extraInvalid(x)">{{ t('len.error') }}</template>
                <template v-else-if="extraNoName(x)">{{ t('dlg.extraNoName') }}</template>
                <template v-else-if="extraValue(x) != null">= {{ showLength(extraValue(x), body) }}</template>
              </p>
            </div>
            <button
              type="button"
              class="icon"
              :title="t('dlg.extraRemove', { name: x.name || '…' })"
              :aria-label="t('dlg.extraRemove', { name: x.name || '…' })"
              @click="removeExtra(x)"
            >
              <AppIcon name="close" :size="20" />
            </button>
          </li>
        </TransitionGroup>
        <button type="button" class="secondary with-icon add-extra" @click="addExtra">
          <AppIcon name="add" :size="18" /> {{ t('dlg.extraAdd') }}
        </button>
      </fieldset>

      <label for="measure-note">{{ t('dlg.note') }}</label>
      <textarea id="measure-note" :value="note" @input="note = $event.target.value" rows="2" :placeholder="t('dlg.notePh')" />

      <div class="dialog__actions">
        <button type="submit" class="dialog__btn" :disabled="!canSave" :title="t('dlg.save')" :aria-label="t('dlg.save')">
          <AppIcon name="check" :size="22" />
        </button>
        <button type="button" class="secondary dialog__btn" :title="t('common.cancel')" :aria-label="t('common.cancel')" @click="emit('close')">
          <AppIcon name="close" :size="22" />
        </button>
        <button
          v-if="existing"
          type="button"
          class="secondary danger-text dialog__btn"
          :title="t('common.delete')"
          :aria-label="t('common.delete')"
          @click="remove"
        >
          <AppIcon name="delete" :size="22" />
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
.extras {
  margin: 0 0 0.9rem;
  padding: 0;
  border: none;
}
.extras legend {
  padding: 0;
  margin-bottom: 0.3rem;
  font-weight: 600;
  font-size: 0.9rem;
}
.extras__hint {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.extras ol {
  list-style: none;
  margin: 0 0 0.4rem;
  padding: 0;
  display: grid;
  gap: 0.3rem;
}
.extras li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: start;
  gap: 0.25rem;
  padding: 0.35rem 0.2rem 0.1rem;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
}
.extra {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.35rem;
  min-width: 0;
}
.extra input {
  min-width: 0;
}
.extra input.invalid {
  border-color: var(--danger);
}
.extra .hint {
  grid-column: 1 / -1;
  margin: 0;
  min-height: 1.1rem;
  font-size: 0.8rem;
  color: var(--muted);
}
.extra .hint.error {
  color: var(--danger);
}
.add-extra {
  width: 100%;
  justify-content: center;
}
.handle {
  cursor: grab;
  touch-action: none; /* lets a finger drag the row instead of scrolling */
  display: flex;
  align-items: center;
  justify-content: center;
}
.dragging,
.dragging * {
  cursor: grabbing;
  user-select: none;
}
li.lifted {
  position: relative;
  z-index: 1;
  box-shadow: 0 6px 18px rgb(0 0 0 / 0.18);
  outline: 2px solid var(--accent);
}
li.lifted .handle {
  color: var(--accent);
}
.row-move {
  transition: transform 0.15s ease;
}
.lifted.row-move {
  transition: none;
}
.text-field {
  margin-bottom: 1.2rem;
}
.empty-props {
  font-size: 0.85rem;
  color: var(--muted);
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
