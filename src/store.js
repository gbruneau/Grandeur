// The app's data: categories (each with the properties to measure), the
// measures, and the display settings. Lengths are stored in centimetres.
// Everything is kept in the browser (localStorage), so it survives reloads.
import { computed, reactive, watch } from 'vue'
import { fold } from '@/search'
import { SHOE_SYSTEMS, showShoe } from '@/shoes'
import { UNITS, formatLength } from '@/units'

const STORAGE_KEY = 'grandeur:v1'

const collator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true })
export const byName = (a, b) => collator.compare(a.name, b.name)
// "Pièce d’en avant" and "piece d'en avant" are the same name.
export const sameName = (a, b) => fold(a) === fold(b)

export function uid() {
  return globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)
}

const HWD = ['Hauteur', 'Largeur', 'Profondeur']
const OPENING = ['Hauteur intérieure', 'Largeur intérieure', 'Hauteur extérieure', 'Largeur extérieure']

// What a property holds: a length (default, in cm), a shoe size (stored as the
// foot length in cm) or free text ("M", "32 × 30").
export const KINDS = { length: 'Longueur', shoe: 'Pointure', text: 'Texte' }

/** A property from a name or { name, kind }; kind is stored only when not a length. */
function makeProperty(def) {
  const name = (typeof def === 'string' ? def : def?.name ?? '').trim()
  const kind = typeof def === 'object' && def?.kind in KINDS && def.kind !== 'length' ? def.kind : undefined
  return kind ? { id: uid(), name, kind } : { id: uid(), name }
}

// Categories about a person (shoes, clothes…): their measures say Femme or Homme.
const PERSON_CATEGORIES = [
  ['Chaussures', [{ name: 'Pointure', kind: 'shoe' }, 'Longueur du pied', 'Largeur du pied']],
  [
    'Vêtements',
    [{ name: 'Taille habituelle', kind: 'text' }, 'Tour de cou', 'Tour de poitrine', 'Tour de taille', 'Tour de hanches', 'Longueur de manche', 'Entrejambe'],
  ],
  ['Accessoires', ['Tour de tête', 'Tour de poignet', 'Tour de doigt']],
]

function defaults() {
  const cat = (name, properties, person = false) => ({
    id: uid(),
    name,
    ...(person ? { person: true } : {}),
    properties: properties.map(makeProperty),
  })
  return {
    categories: [
      cat('Meubles', HWD),
      cat('Fenêtres', OPENING),
      cat('Portes', OPENING),
      cat('Pièces', ['Longueur', 'Largeur', 'Hauteur sous plafond']),
      cat('Électroménagers', HWD),
      cat('Lits et matelas', ['Longueur', 'Largeur', 'Hauteur']),
      cat('Tapis et rideaux', ['Longueur', 'Largeur']),
      cat('Cadres et miroirs', ['Hauteur', 'Largeur']),
      ...PERSON_CATEGORIES.map(([name, properties]) => cat(name, properties, true)),
    ],
    categorySort: 'custom',
    measures: [],
    unit: 'cm', // main display unit
    alsoUnit: 'pi', // second unit shown beside it ('' for none)
    inputUnit: 'cm', // unit of a number typed without one
    shoeSystem: 'na', // shoe sizes shown first in this system
  }
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved && Array.isArray(saved.categories) && Array.isArray(saved.measures)) {
      // Data saved before person categories existed: add the missing ones.
      if (!('shoeSystem' in saved)) {
        for (const c of defaults().categories) if (c.person && !saved.categories.some((x) => sameName(x.name, c.name))) saved.categories.push(c)
      }
      return { ...defaults(), ...saved }
    }
  } catch {
    // Unreadable data: start again from the defaults.
  }
  return defaults()
}

export const state = reactive(load())

watch(state, () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state)), { deep: true })

// ---- Units -------------------------------------------------------------------

/**
 * A length in the chosen units: "120 cm · 3 pi 11 1/4 po". Body measurements
 * (person categories) use inches instead of feet: "41 cm · 16 1/8 po".
 */
export function showLength(cm, body = false) {
  if (cm == null) return ''
  const unit = body && state.unit === 'pi' ? 'po' : state.unit
  const alsoUnit = body && state.alsoUnit === 'pi' ? 'po' : state.alsoUnit
  const main = formatLength(cm, unit)
  const also = alsoUnit && alsoUnit !== unit ? formatLength(cm, alsoUnit) : ''
  return also ? `${main} · ${also}` : main
}

/** A measure's value for a property, as shown: a length, shoe sizes or text. */
export function showValue(property, value, sex = '', body = false) {
  if (value == null || value === '') return ''
  if (property?.kind === 'shoe') return showShoe(value, sex, state.shoeSystem)
  if (property?.kind === 'text') return String(value)
  return showLength(value, body)
}

export function setUnits({ unit, alsoUnit, inputUnit, shoeSystem }) {
  if (shoeSystem in SHOE_SYSTEMS) state.shoeSystem = shoeSystem
  if (unit in UNITS) state.unit = unit
  if (alsoUnit === '' || alsoUnit in UNITS) state.alsoUnit = alsoUnit
  if (inputUnit in UNITS && inputUnit !== 'pi') state.inputUnit = inputUnit
}

// ---- Categories ----------------------------------------------------------------

export const findCategory = (id) => state.categories.find((c) => c.id === id)

/** Categories in display order: alphabetical, or the custom order. */
export const sortedCategories = computed(() =>
  state.categorySort === 'alpha' ? [...state.categories].sort(byName) : state.categories,
)

export function setCategorySort(mode) {
  // The stored order is always the custom one; alphabetical is only a view.
  state.categorySort = mode
}

export function addCategory(name, properties = HWD) {
  name = name.trim()
  if (!name) return null
  const existing = state.categories.find((c) => sameName(c.name, name))
  if (existing) return existing
  const category = { id: uid(), name, properties: properties.map(makeProperty) }
  state.categories.push(category)
  return category
}

export function renameCategory(id, name) {
  const category = findCategory(id)
  name = name.trim()
  if (category && name && !state.categories.some((c) => c.id !== id && sameName(c.name, name))) {
    category.name = name
    return true
  }
  return false
}

/** Marks a category as being about a person (its measures say Femme or Homme). */
export function setPerson(id, person) {
  const category = findCategory(id)
  if (!category) return
  if (person) category.person = true
  else delete category.person
}

export const measureCount = (categoryId) => state.measures.filter((m) => m.categoryId === categoryId).length

/** Deletes a category that has no measures. */
export function deleteCategory(id) {
  if (measureCount(id)) return false
  state.categories = state.categories.filter((c) => c.id !== id)
  return true
}

/** Moves a category up (-1) or down (+1) in the custom order. */
export function moveCategory(id, delta) {
  const list = state.categories
  const from = list.findIndex((c) => c.id === id)
  const to = from + delta
  if (from < 0 || to < 0 || to >= list.length) return
  const [category] = list.splice(from, 1)
  list.splice(to, 0, category)
}

/** Moves a category to a position in the custom order (used by drag and drop). */
export function moveCategoryTo(id, index) {
  const list = state.categories
  const from = list.findIndex((c) => c.id === id)
  if (from < 0) return
  index = Math.max(0, Math.min(index, list.length - 1))
  if (index === from) return
  const [category] = list.splice(from, 1)
  list.splice(index, 0, category)
}

// ---- Properties of a category (what is measured) -------------------------------

export function addProperty(categoryId, name, kind = 'length') {
  const category = findCategory(categoryId)
  name = name.trim()
  if (!category || !name || category.properties.some((p) => sameName(p.name, name))) return null
  const property = makeProperty({ name, kind })
  category.properties.push(property)
  return property
}

export function renameProperty(categoryId, propertyId, name) {
  const category = findCategory(categoryId)
  const property = category?.properties.find((p) => p.id === propertyId)
  name = name.trim()
  if (!property || !name || category.properties.some((p) => p.id !== propertyId && sameName(p.name, name))) return false
  property.name = name
  return true
}

/** Changes what a property holds. Its values are cleared when they no longer fit. */
export function setPropertyKind(categoryId, propertyId, kind) {
  const property = findCategory(categoryId)?.properties.find((p) => p.id === propertyId)
  if (!property || !(kind in KINDS)) return
  const wasText = property.kind === 'text'
  if (kind === 'length') delete property.kind
  else property.kind = kind
  if (wasText !== (kind === 'text')) for (const m of state.measures) delete m.values[propertyId]
}

/** How many measures have a value for this property. */
export const propertyUse = (propertyId) => state.measures.filter((m) => m.values[propertyId] != null).length

/** Deletes a property, and its values in the measures. */
export function deleteProperty(categoryId, propertyId) {
  const category = findCategory(categoryId)
  if (!category) return
  category.properties = category.properties.filter((p) => p.id !== propertyId)
  for (const m of state.measures) delete m.values[propertyId]
}

export function moveProperty(categoryId, propertyId, delta) {
  const list = findCategory(categoryId)?.properties
  if (!list) return
  const from = list.findIndex((p) => p.id === propertyId)
  const to = from + delta
  if (from < 0 || to < 0 || to >= list.length) return
  const [property] = list.splice(from, 1)
  list.splice(to, 0, property)
}

// ---- Measures ------------------------------------------------------------------

export const findMeasure = (id) => state.measures.find((m) => m.id === id)

/** A value worth keeping: a finite number (cm), or non-empty text. */
const cleanValue = (v) => (typeof v === 'number' ? (Number.isFinite(v) ? v : null) : typeof v === 'string' && v.trim() ? v.trim() : null)
const cleanSex = (sex) => (sex === 'f' || sex === 'h' ? sex : '')

/**
 * Creates or updates a measure. `values` maps property ids to centimetres, or
 * to text for text properties (null or missing = not measured). `sex` ('f',
 * 'h' or '') is kept for person categories.
 */
export function saveMeasure({ id, name, categoryId, values, note, sex }) {
  name = name.trim()
  const category = findCategory(categoryId)
  if (!name || !category) return null
  const clean = {}
  for (const [key, v] of Object.entries(values ?? {})) if (cleanValue(v) != null) clean[key] = cleanValue(v)
  const data = { name, categoryId, values: clean, note: (note ?? '').trim(), updatedAt: new Date().toISOString() }
  data.sex = category.person ? cleanSex(sex) : ''
  const existing = id && findMeasure(id)
  if (existing) {
    Object.assign(existing, data)
    return existing
  }
  const measure = { id: uid(), ...data }
  state.measures.push(measure)
  return measure
}

export function deleteMeasure(id) {
  state.measures = state.measures.filter((m) => m.id !== id)
}

/** Measures grouped by category, in category order, alphabetical inside. */
export function groupMeasures(measures) {
  return sortedCategories.value
    .map((category) => ({
      category,
      measures: measures.filter((m) => m.categoryId === category.id).sort(byName),
    }))
    .filter((g) => g.measures.length)
}

export const groupedMeasures = computed(() => groupMeasures(state.measures))

// ---- Export / import of everything -----------------------------------------------

/** All the data as plain JSON, with names instead of internal ids. */
export function exportData() {
  return {
    app: 'grandeur',
    version: 1,
    exportedAt: new Date().toISOString(),
    units: { unit: state.unit, alsoUnit: state.alsoUnit, inputUnit: state.inputUnit, shoeSystem: state.shoeSystem, stored: 'cm' },
    categorySort: state.categorySort,
    categories: state.categories.map((c) => ({
      name: c.name,
      person: c.person || undefined,
      properties: c.properties.map((p) => (p.kind ? { name: p.name, kind: p.kind } : p.name)),
    })),
    measures: [...state.measures].sort(byName).map((m) => {
      const category = findCategory(m.categoryId)
      const values = {}
      for (const p of category?.properties ?? []) if (m.values[p.id] != null) values[p.name] = m.values[p.id]
      return { name: m.name, category: category?.name ?? null, sex: m.sex || undefined, values, note: m.note || undefined }
    }),
  }
}

/**
 * Finds or creates a category (and its properties) by name in a list.
 * Properties are names or { name, kind }.
 */
function ensureCategory(categories, name, propertyDefs, person = false) {
  name = typeof name === 'string' ? name.trim() : ''
  if (!name) return null
  let category = categories.find((c) => sameName(c.name, name))
  if (!category) categories.push((category = { id: uid(), name, ...(person ? { person: true } : {}), properties: [] }))
  for (const def of propertyDefs) {
    const property = makeProperty(def)
    if (property.name && !category.properties.some((x) => sameName(x.name, property.name))) category.properties.push(property)
  }
  return category
}

/**
 * Builds measures from { name, category, person?, properties?, sex?,
 * values: { propertyName: cm or text }, note } into categories (creating
 * missing categories and properties).
 */
export function measuresFrom(list, categories) {
  const measures = []
  for (const m of list) {
    const name = typeof m?.name === 'string' ? m.name.trim() : ''
    const values = m?.values && typeof m.values === 'object' ? m.values : {}
    const propertyDefs = Array.isArray(m?.properties) ? [...m.properties, ...Object.keys(values)] : Object.keys(values)
    const category = ensureCategory(categories, m?.category, propertyDefs, !!m?.person || !!cleanSex(m?.sex))
    if (!name || !category) continue
    const byId = {}
    for (const [pName, v] of Object.entries(values)) {
      const property = category.properties.find((p) => sameName(p.name, pName))
      const value = cleanValue(v)
      if (!property || value == null) continue
      if ((property.kind === 'text') === (typeof value === 'string')) byId[property.id] = value
    }
    measures.push({
      id: uid(),
      name,
      categoryId: category.id,
      values: byId,
      note: String(m.note ?? '').trim(),
      sex: category.person ? cleanSex(m.sex) : '',
      updatedAt: new Date().toISOString(),
    })
  }
  return measures
}

/**
 * Replaces everything with the content of an exported file.
 * Throws an Error with a French message when the file isn't usable.
 */
export function importData(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.categories) || !Array.isArray(data.measures)) {
    throw new Error('Ce fichier n’est pas une sauvegarde Grandeur.')
  }
  const categories = []
  for (const c of data.categories) ensureCategory(categories, c?.name ?? c, Array.isArray(c?.properties) ? c.properties : [], !!c?.person)
  const measures = measuresFrom(data.measures, categories)
  state.categories = categories
  state.measures = measures
  state.categorySort = data.categorySort === 'alpha' ? 'alpha' : 'custom'
  if (data.units) setUnits(data.units)
  return { categories: categories.length, measures: measures.length }
}

/**
 * Adds received measures to this device's data: missing categories and
 * properties are created; a measure with the same name in the same category
 * is skipped. Returns how many were added and skipped.
 */
export function addReceived(list) {
  const fresh = measuresFrom(list, state.categories)
  let added = 0
  for (const m of fresh) {
    if (state.measures.some((x) => x.categoryId === m.categoryId && sameName(x.name, m.name))) continue
    state.measures.push(m)
    added++
  }
  return { added, skipped: fresh.length - added }
}
