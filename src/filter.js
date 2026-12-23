// Category filter of the measurements list (toolbar filter button,
// FilterDialog). Empty = everything shown. Kept with the rest of the view in
// session.js, so the app reopens filtered the same way.
import { computed, ref } from 'vue'
import { view } from '@/session'
import { state } from '@/store'

export const filterOpen = ref(false)

/** The chosen category ids that still exist. */
export const filterIds = computed(() => {
  const known = new Set(state.categories.map((c) => c.id))
  return view.filters.filter((id) => known.has(id))
})
export const filterActive = computed(() => filterIds.value.length > 0)

export const isShown = (categoryId) => !filterActive.value || filterIds.value.includes(categoryId)

export function toggleCategory(id) {
  view.filters = filterIds.value.includes(id) ? filterIds.value.filter((x) => x !== id) : [...filterIds.value, id]
}

export function clearFilter() {
  view.filters = []
}

/** A measurement just saved stays visible: its category joins the filter. */
export function showCategory(categoryId) {
  if (filterActive.value && categoryId && !filterIds.value.includes(categoryId)) view.filters = [...filterIds.value, categoryId]
}
