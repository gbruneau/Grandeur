// The app's data: categories (each with the properties to measure), the
// measures, and the display settings. Lengths are stored in centimetres.
// Everything is kept in the browser (localStorage), so it survives reloads.
import { computed, reactive, watch } from 'vue'
import { allTexts, lang, t } from '@/i18n'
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

// The categories offered at first. Each one, and each of its properties, has a
// key, so its name follows the interface language until the user renames it.
const HWD = ['height', 'width', 'depth']
const OPENING = ['inHeight', 'inWidth', 'outHeight', 'outWidth']
const DEFAULTS = [
  ['furniture', HWD],
  ['windows', OPENING],
  ['doors', OPENING],
  ['rooms', ['length', 'width', 'ceiling']],
  ['appliances', HWD],
  ['beds', ['length', 'width', 'height']],
  ['rugs', ['length', 'width']],
  ['frames', ['height', 'width']],
  // About a person (their measures say woman or man):
  ['shoes', [['shoeSize', 'shoe'], 'footLength', 'footWidth'], true],
  ['clothes', [['usualSize', 'text'], 'neck', 'chest', 'waist', 'hips', 'sleeve', 'inseam'], true],
  ['accessories', ['head', 'wrist', 'finger'], true],
]
const CATEGORY_KEYS = DEFAULTS.map(([key]) => key)
const PROPERTY_KEYS = [...new Set(DEFAULTS.flatMap(([, props]) => props.map((p) => (Array.isArray(p) ? p[0] : p))))]

// What a property holds: a length (default, in cm), a shoe size (stored as the
// foot length in cm) or free text ("M", "32 × 30"). Names: t(`kind.${kind}`).
export const KINDS = { length: true, shoe: true, text: true }

/** A property from a name or { name, kind, key }; kind is stored only when not a length. */
function makeProperty(def) {
  const name = (typeof def === 'string' ? def : def?.name ?? '').trim()
  const kind = typeof def === 'object' && def?.kind in KINDS && def.kind !== 'length' ? def.kind : undefined
  const key = typeof def === 'object' && PROPERTY_KEYS.includes(def?.key) ? def.key : undefined
  return { id: uid(), name, ...(kind ? { kind } : {}), ...(key ? { key } : {}) }
}

function defaultProperty(spec) {
  const [key, kind] = Array.isArray(spec) ? spec : [spec]
  return makeProperty({ key, kind, name: t(`dprop.${key}`) })
}

function defaultCategory([key, properties, person]) {
  return { id: uid(), key, name: t(`dcat.${key}`), ...(person ? { person: true } : {}), properties: properties.map(defaultProperty) }
}

/** The default key whose name, in any language, is this name. */
const keyFor = (prefix, keys, name) => keys.find((k) => allTexts(`${prefix}.${k}`).some((n) => sameName(n, name)))

/** Gives keys to categories and properties that still have a default name (data from before keys). */
function assignKeys(categories) {
  for (const c of categories) {
    if (!c.key) {
      const key = keyFor('dcat', CATEGORY_KEYS, c.name)
      if (key && !categories.some((x) => x.key === key)) c.key = key
    }
    for (const p of c.properties ?? []) if (!p.key) p.key = keyFor('dprop', PROPERTY_KEYS, p.name)
  }
}

/** Puts default names in the current language; names the user changed stay. */
function relabel(categories) {
  for (const c of categories) {
    if (c.key && allTexts(`dcat.${c.key}`).some((n) => sameName(n, c.name))) c.name = t(`dcat.${c.key}`)
    for (const p of c.properties ?? []) {
      if (p.key && allTexts(`dprop.${p.key}`).some((n) => sameName(n, p.name))) p.name = t(`dprop.${p.key}`)
    }
  }
}

function defaults() {
  return {
    categories: DEFAULTS.map(defaultCategory),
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
      assignKeys(saved.categories)
      if (!('shoeSystem' in saved)) {
        for (const c of defaults().categories) if (c.person && !saved.categories.some((x) => x.key === c.key)) saved.categories.push(c)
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

// Default names follow the interface language.
relabel(state.categories)
watch(lang, () => relabel(state.categories))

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

/** A category by name, or by the same default name in another language. */
export function findCategoryByName(name) {
  const key = keyFor('dcat', CATEGORY_KEYS, name)
  return state.categories.find((c) => sameName(c.name, name)) ?? (key && state.categories.find((c) => c.key === key))
}

/** Categories in display order: alphabetical, or the custom order. */
export const sortedCategories = computed(() =>
  state.categorySort === 'alpha' ? [...state.categories].sort(byName) : state.categories,
)

export function setCategorySort(mode) {
  // The stored order is always the custom one; alphabetical is only a view.
  state.categorySort = mode
}

/** Adds a category, measured at first by height, width and depth. */
export function addCategory(name) {
  name = name.trim()
  if (!name) return null
  const existing = state.categories.find((c) => sameName(c.name, name))
  if (existing) return existing
  const category = { id: uid(), name, properties: HWD.map(defaultProperty) }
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

// ---- Editing a whole category at once (the category dialog) -------------------

/** The default properties of a new category: height, width and depth. */
export const newCategoryProperties = () => HWD.map((key) => ({ key, name: t(`dprop.${key}`) }))

/**
 * Checks a category draft { id?, name, person, properties: [{ id?, name, kind }] }.
 * Returns null when it can be saved, or { error, name } (error = message key).
 */
export function checkCategory({ id, name, properties }) {
  if (!name.trim()) return { error: 'cat.err.name' }
  if (state.categories.some((c) => c.id !== id && sameName(c.name, name.trim()))) return { error: 'cat.err.exists', name: name.trim() }
  const names = properties.map((p) => p.name.trim()).filter(Boolean)
  const dup = names.find((n, i) => names.findIndex((x) => sameName(x, n)) !== i)
  return dup ? { error: 'cat.err.propDup', name: dup } : null
}

/** Values the draft would clear: of removed properties, and of properties switched to or from text. */
export function categoryLosses({ id, properties }) {
  const category = findCategory(id)
  if (!category) return 0
  const kept = new Map(properties.filter((p) => p.id && p.name.trim()).map((p) => [p.id, p]))
  const lost = category.properties.filter((p) => {
    const next = kept.get(p.id)
    return !next || (p.kind === 'text') !== (next.kind === 'text')
  })
  return state.measures.filter((m) => m.categoryId === id && lost.some((p) => m.values[p.id] != null)).length
}

/** Creates or updates a category from a draft (see checkCategory). Returns the category, or null. */
export function saveCategory(draft) {
  if (checkCategory(draft)) return null
  let category = findCategory(draft.id)
  if (!category) {
    category = { id: uid(), name: '', properties: [] }
    state.categories.push(category)
  }
  category.name = draft.name.trim()
  if (draft.person) category.person = true
  else delete category.person

  const old = new Map(category.properties.map((p) => [p.id, p]))
  const next = []
  for (const d of draft.properties) {
    const name = d.name.trim()
    if (!name) continue
    const kind = d.kind in KINDS && d.kind !== 'length' ? d.kind : undefined
    const before = old.get(d.id)
    if (before) {
      if ((before.kind === 'text') !== (kind === 'text')) for (const m of state.measures) delete m.values[before.id]
      before.name = name
      if (kind) before.kind = kind
      else delete before.kind
      next.push(before)
      old.delete(d.id)
    } else {
      const property = makeProperty({ name, kind, key: d.key })
      if (!property.key) property.key = keyFor('dprop', PROPERTY_KEYS, name)
      if (!property.key) delete property.key
      next.push(property)
    }
  }
  // Properties left out are removed, with their values.
  for (const gone of old.values()) for (const m of state.measures) delete m.values[gone.id]
  category.properties = next
  return category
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
 * A measure's own extra dimensions, in their order: [{ id, name, value }] with
 * value in cm or null. Rows without a name are dropped.
 */
export function cleanExtras(list) {
  if (!Array.isArray(list)) return []
  return list
    .map((x) => ({
      id: typeof x?.id === 'string' && x.id ? x.id : uid(),
      name: typeof x?.name === 'string' ? x.name.trim() : '',
      value: typeof x?.value === 'number' && Number.isFinite(x.value) ? Math.round(x.value * 1000) / 1000 : null,
    }))
    .filter((x) => x.name)
}

/**
 * Creates or updates a measure. `values` maps property ids to centimetres, or
 * to text for text properties (null or missing = not measured). `sex` ('f',
 * 'h' or '') is kept for person categories. `extras` are the measure's own
 * dimensions ({ name, value in cm }), in order.
 */
export function saveMeasure({ id, name, categoryId, values, note, sex, extras }) {
  name = name.trim()
  const category = findCategory(categoryId)
  if (!name || !category) return null
  const clean = {}
  for (const [key, v] of Object.entries(values ?? {})) if (cleanValue(v) != null) clean[key] = cleanValue(v)
  const data = { name, categoryId, values: clean, note: (note ?? '').trim(), updatedAt: new Date().toISOString() }
  data.sex = category.person ? cleanSex(sex) : ''
  data.extras = cleanExtras(extras)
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
      const extras = (m.extras ?? []).map((x) => ({ name: x.name, value: x.value }))
      return { name: m.name, category: category?.name ?? null, sex: m.sex || undefined, values, extras: extras.length ? extras : undefined, note: m.note || undefined }
    }),
  }
}

/**
 * Finds or creates a category (and its properties) by name in a list.
 * Properties are names or { name, kind }. A default name in another language
 * ("Furniture" for "Meubles") finds the same category.
 */
function ensureCategory(categories, name, propertyDefs, person = false) {
  name = typeof name === 'string' ? name.trim() : ''
  if (!name) return null
  const key = keyFor('dcat', CATEGORY_KEYS, name)
  let category = categories.find((c) => sameName(c.name, name)) ?? (key && categories.find((c) => c.key === key))
  if (!category) {
    category = { id: uid(), name, ...(key ? { key } : {}), ...(person ? { person: true } : {}), properties: [] }
    categories.push(category)
  }
  for (const def of propertyDefs) {
    const property = makeProperty(def)
    property.key = keyFor('dprop', PROPERTY_KEYS, property.name)
    if (!property.key) delete property.key
    if (property.name && !findProperty(category, property.name)) category.properties.push(property)
  }
  return category
}

/** A category's property by name, or by the same default name in another language. */
function findProperty(category, name) {
  const key = keyFor('dprop', PROPERTY_KEYS, name)
  return category.properties.find((p) => sameName(p.name, name)) ?? (key && category.properties.find((p) => p.key === key))
}

/**
 * Builds measures from { name, category, person?, properties?, sex?,
 * values: { propertyName: cm or text }, extras?: [{ name, value }], note } into categories (creating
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
      const property = findProperty(category, pName)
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
      extras: cleanExtras(m.extras),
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
    throw new Error(t('backup.wrongFile'))
  }
  const categories = []
  for (const c of data.categories) ensureCategory(categories, c?.name ?? c, Array.isArray(c?.properties) ? c.properties : [], !!c?.person)
  const measures = measuresFrom(data.measures, categories)
  relabel(categories)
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
  relabel(state.categories)
  let added = 0
  for (const m of fresh) {
    if (state.measures.some((x) => x.categoryId === m.categoryId && sameName(x.name, m.name))) continue
    state.measures.push(m)
    added++
  }
  return { added, skipped: fresh.length - added }
}

/** A default category or property name, said in the current language ("Ventanas" → "Fenêtres"). */
export function localName(kind, name) {
  const key = kind === 'category' ? keyFor('dcat', CATEGORY_KEYS, name) : keyFor('dprop', PROPERTY_KEYS, name)
  return key ? t(`${kind === 'category' ? 'dcat' : 'dprop'}.${key}`) : name
}
