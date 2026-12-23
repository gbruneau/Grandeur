// State shared between the header toolbar and the pages.
// The page on screen says what the Share button shares (registerShare); the
// toolbar opens the share dialog and the measure dialog.
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'

export const shareOpen = ref(false)
const source = shallowRef(null) // { groups: () => shareGroups, enabled: () => boolean, reply: boolean }

export const canShare = computed(() => !!source.value && source.value.enabled())
export const shareSource = computed(() => source.value)

/** Called by a page while it is shown. */
export function registerShare(options) {
  source.value = options
  onBeforeUnmount(() => {
    if (source.value === options) source.value = null
    shareOpen.value = false
  })
}

// The measure dialog: null (closed), { id } to edit a measure, or
// { categoryId } for a new one.
export const measureDialog = ref(null)

export function openMeasure(options = {}) {
  measureDialog.value = options
}
