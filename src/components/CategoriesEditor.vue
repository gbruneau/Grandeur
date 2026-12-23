<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { onBeforeUnmount, ref } from 'vue'
import {
  addCategory,
  KINDS,
  addProperty,
  deleteCategory,
  deleteProperty,
  measureCount,
  moveCategory,
  moveCategoryTo,
  moveProperty,
  propertyUse,
  renameCategory,
  renameProperty,
  setPerson,
  setCategorySort,
  sortedCategories,
  state,
} from '@/store'

const newName = ref('')

function add() {
  if (addCategory(newName.value)) newName.value = ''
}

function rename(category, event) {
  if (!renameCategory(category.id, event.target.value)) event.target.value = category.name
}

function remove(category) {
  if (confirm(`Supprimer la catégorie « ${category.name} » ?`)) deleteCategory(category.id)
}

// ---- What is measured in a category (opened one at a time) ----------------

const openId = ref(null)
const newProperty = ref('')
const newKind = ref('length')

function toggle(category) {
  openId.value = openId.value === category.id ? null : category.id
  newProperty.value = ''
  newKind.value = 'length'
}

function addProp(category) {
  if (addProperty(category.id, newProperty.value, newKind.value)) {
    newProperty.value = ''
    newKind.value = 'length'
  }
}

function renameProp(category, property, event) {
  if (!renameProperty(category.id, property.id, event.target.value)) event.target.value = property.name
}

function removeProp(category, property) {
  const n = propertyUse(property.id)
  const msg = n
    ? `Ne plus mesurer « ${property.name} » ? Cette valeur sera effacée de ${n} mesure(s).`
    : `Ne plus mesurer « ${property.name} » ?`
  if (confirm(msg)) deleteProperty(category.id, property.id)
}

// ---- Drag and drop (mouse, touch and pen, via pointer events) ------------
// Grab a row by its handle (⠿) and move it; the list reorders as you go.
// The handle also works from the keyboard with the up and down arrows.

const list = ref(null)
const dragId = ref(null)
let lastY = 0
let scrollTimer = null

function startDrag(event, category) {
  if (event.button > 0) return
  event.preventDefault()
  dragId.value = category.id
  lastY = event.clientY
  // Listen on the window: the row moves in the page as it is reordered, and
  // the browser stops sending events to an element that has moved.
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

/** Puts the dragged row where the pointer is: after every other row whose middle is above it. */
function reorder() {
  // offsetTop ignores the slide animation, so rows don't jitter while they move.
  const ol = list.value.$el
  const top = ol.getBoundingClientRect().top
  const rows = [...ol.children].filter((row) => row.dataset.id !== dragId.value)
  const index = rows.filter((row) => top + row.offsetTop + row.offsetHeight / 2 < lastY).length
  moveCategoryTo(dragId.value, index)
}

/** Scrolls the page while dragging near the top or bottom of the screen. */
function autoScroll() {
  const edge = 70
  const speed = lastY < edge ? -(edge - lastY) / 5 : lastY > innerHeight - edge ? (lastY - (innerHeight - edge)) / 5 : 0
  if (speed) {
    scrollBy(0, speed)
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

function keyMove(event, category, delta) {
  moveCategory(category.id, delta)
  // Keep the focus on the moved row's handle.
  requestAnimationFrame(() => list.value.$el.querySelector(`[data-id="${category.id}"] .handle`)?.focus())
  event.preventDefault()
}
</script>

<template>
  <section class="card">
    <fieldset class="sort">
      <legend>Ordre des catégories</legend>
      <label>
        <input type="radio" :checked="state.categorySort === 'alpha'" @change="setCategorySort('alpha')" />
        Alphabétique
      </label>
      <label>
        <input type="radio" :checked="state.categorySort === 'custom'" @change="setCategorySort('custom')" />
        Personnalisé
      </label>
    </fieldset>
    <p v-if="state.categorySort === 'custom'" class="hint">
      Faites glisser les catégories par la poignée ⠿ pour les placer dans l’ordre voulu.
    </p>

    <TransitionGroup ref="list" tag="ol" name="row" :class="{ dragging: dragId }">
      <li
        v-for="category in sortedCategories"
        :key="category.id"
        :data-id="category.id"
        :class="{ lifted: dragId === category.id }"
      >
        <button
          v-if="state.categorySort === 'custom'"
          type="button"
          class="icon handle"
          :title="`Déplacer « ${category.name} »`"
          :aria-label="`Déplacer « ${category.name} » (flèches haut et bas)`"
          @pointerdown="startDrag($event, category)"
          @keydown.up="keyMove($event, category, -1)"
          @keydown.down="keyMove($event, category, 1)"
        >
          <AppIcon name="grip" :size="20" />
        </button>
        <div class="cat">
          <input :value="category.name" aria-label="Nom de la catégorie" @change="rename(category, $event)" />
          <span class="count" :title="`${measureCount(category.id)} mesure(s)`">{{ measureCount(category.id) }}</span>
          <button
            type="button"
            class="icon"
            :class="{ open: openId === category.id }"
            :aria-expanded="openId === category.id"
            :title="`Ce qu’on mesure dans « ${category.name} »`"
            :aria-label="`Ce qu’on mesure dans « ${category.name} »`"
            @click="toggle(category)"
          >
            <AppIcon name="ruler" :size="20" />
          </button>
          <button
            type="button"
            class="icon danger"
            :disabled="measureCount(category.id) > 0"
            :title="measureCount(category.id) ? 'Impossible : cette catégorie contient des mesures' : 'Supprimer'"
            :aria-label="`Supprimer « ${category.name} »`"
            @click="remove(category)"
          >
            <AppIcon name="close" :size="18" />
          </button>
        </div>

        <div v-if="openId === category.id" class="props">
          <label class="person">
            <input type="checkbox" :checked="!!category.person" @change="setPerson(category.id, $event.target.checked)" />
            Mesures d’une personne (femme ou homme)
          </label>
          <p class="props__title">À mesurer</p>
          <ul>
            <li v-for="(prop, i) in category.properties" :key="prop.id">
              <input :value="prop.name" :aria-label="`Nom de la mesure ${i + 1}`" @change="renameProp(category, prop, $event)" />
              <span v-if="prop.kind" class="kind">{{ KINDS[prop.kind].toLowerCase() }}</span>
              <button type="button" class="icon" :disabled="i === 0" title="Monter" aria-label="Monter" @click="moveProperty(category.id, prop.id, -1)">
                <AppIcon name="arrowUp" :size="20" />
              </button>
              <button
                type="button"
                class="icon"
                :disabled="i === category.properties.length - 1"
                title="Descendre"
                aria-label="Descendre"
                @click="moveProperty(category.id, prop.id, 1)"
              >
                <AppIcon name="arrowDown" :size="20" />
              </button>
              <button type="button" class="icon danger" :title="`Retirer « ${prop.name} »`" :aria-label="`Retirer « ${prop.name} »`" @click="removeProp(category, prop)">
                <AppIcon name="close" :size="18" />
              </button>
            </li>
          </ul>
          <p v-if="!category.properties.length" class="hint">Rien à mesurer pour l’instant.</p>
          <form class="row" @submit.prevent="addProp(category)">
            <input v-model="newProperty" placeholder="ex. Hauteur du dossier" aria-label="Nouvelle mesure à prendre" />
            <select v-model="newKind" aria-label="Type de mesure">
              <option v-for="(label, key) in KINDS" :key="key" :value="key">{{ label }}</option>
            </select>
            <button type="submit" :disabled="!newProperty.trim()">Ajouter</button>
          </form>
        </div>
      </li>
    </TransitionGroup>

    <form class="row" @submit.prevent="add">
      <input v-model="newName" placeholder="Nouvelle catégorie" aria-label="Nouvelle catégorie" />
      <button type="submit" :disabled="!newName.trim()">Ajouter</button>
    </form>
  </section>
</template>

<style scoped>
.sort {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  border: none;
  padding: 0;
  margin: 0 0 0.5rem;
}
.sort legend {
  font-weight: 600;
  margin-bottom: 0.4rem;
  padding: 0;
}
.sort label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
}
.hint {
  color: var(--muted);
  font-size: 0.9rem;
  margin: 0 0 0.5rem;
}
ol {
  list-style: none;
  position: relative; /* rows measure their offsetTop from the list */
  padding: 0;
  margin: 0.75rem 0;
}
ol > li {
  display: flex;
  align-items: flex-start;
  gap: 0.35rem;
  padding: 0.25rem 0.25rem;
  border-radius: 10px;
  background: var(--surface);
  flex-wrap: wrap;
}
.cat {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
}
.cat input {
  flex: 1;
  min-width: 0;
}
.icon.open {
  background: var(--accent);
  color: var(--on-accent);
}
.props {
  box-sizing: border-box;
  flex-basis: 100%;
  min-width: 0;
  margin: 0.25rem 0 0.5rem;
  padding: 0.6rem 0.75rem;
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  background: color-mix(in srgb, var(--accent) 6%, var(--surface));
}
.person {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0 0 0.6rem;
  font-size: 0.9rem;
  cursor: pointer;
}
.kind {
  margin-right: 0.2rem;
  padding: 0.05rem 0.45rem;
  border-radius: 999px;
  font-size: 0.72rem;
  color: var(--muted);
  border: 1px solid var(--line);
}
.props .row select {
  flex: 0 0 auto;
  max-width: 7rem;
}
.props__title {
  margin: 0 0 0.4rem;
  font-weight: 600;
  font-size: 0.9rem;
}
.props ul {
  list-style: none;
  margin: 0 0 0.5rem;
  padding: 0;
}
.props li {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0.15rem 0;
}
.props li input {
  flex: 1;
  min-width: 0;
  margin-right: 0.15rem;
}
.props li .icon {
  min-width: 2rem;
  padding: 0.25rem;
}
.props .row input {
  min-width: 0;
}
.count {
  min-width: 2rem;
  text-align: center;
  font-size: 0.8rem;
  color: var(--muted);
}

.handle {
  cursor: grab;
  touch-action: none; /* lets a finger drag the row instead of scrolling the page */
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

/* Other rows slide out of the way. */
.row-move {
  transition: transform 0.15s ease;
}
.lifted.row-move {
  transition: none;
}
</style>
