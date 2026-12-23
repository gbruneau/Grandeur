// Where the user was, so the app reopens as they left it: the page, the
// category filter (several categories), the search and the list's scroll position. Saved on this
// device (localStorage key grandeur:view); the data itself is in store.js.
import { reactive, watch } from 'vue'

const KEY = 'grandeur:view'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved && typeof saved === 'object') return saved
  } catch {
    // Nothing usable saved: start fresh.
  }
  return {}
}

const saved = load()
export const view = reactive({
  route: typeof saved.route === 'string' ? saved.route : '/',
  // Category ids chosen with the toolbar filter (empty = all). Older versions kept one id in "filter".
  filters: Array.isArray(saved.filters)
    ? saved.filters.filter((id) => typeof id === 'string')
    : typeof saved.filter === 'string' && saved.filter
      ? [saved.filter]
      : [],
  query: typeof saved.query === 'string' ? saved.query : '',
  scroll: Number.isFinite(saved.scroll) ? saved.scroll : 0,
})

watch(view, () => localStorage.setItem(KEY, JSON.stringify(view)), { deep: true })

// Opening the app without a page in the address (home screen icon, bare
// address) goes back to the last page. This runs before the router reads the
// address. A shared link or any other page in the address wins.
if ((location.hash === '' || location.hash === '#/') && view.route !== '/') {
  history.replaceState(history.state, '', `#${view.route}`)
}

/** Remembers the page; a received share is not a place to reopen on. */
export function rememberRoute(route) {
  if (route.name !== 'shared') view.route = route.fullPath
}

// The list's scroll position, saved while the user scrolls it.
let timer = 0
addEventListener(
  'scroll',
  () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      if (location.hash === '' || location.hash === '#/') view.scroll = Math.round(scrollY)
    }, 150)
  },
  { passive: true },
)
