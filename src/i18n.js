// Interface language: French, English or Spanish. Chosen in Settings, or
// "automatic": the device's language when it is one of the three, otherwise
// English. A text missing in a language falls back to English.
import { computed, ref, watch } from 'vue'
import en from '@/locales/en'
import es from '@/locales/es'
import fr from '@/locales/fr'

export const LANGUAGES = { fr: 'Français', en: 'English', es: 'Español' }
const MESSAGES = { fr, en, es }
const KEY = 'grandeur:lang'
const NUMBER_LOCALES = { fr: 'fr-CA', en: 'en-CA', es: 'es' }

function detect() {
  for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const code = String(tag ?? '').slice(0, 2).toLowerCase()
    if (code in LANGUAGES) return code
  }
  return 'en'
}

/** The choice in Settings: 'fr', 'en', 'es' or '' (automatic). */
export const langChoice = ref(localStorage.getItem(KEY) in LANGUAGES ? localStorage.getItem(KEY) : '')
export const detectedLang = detect()
export const lang = computed(() => langChoice.value || detectedLang)
/** Locale for numbers: "1,2" in French and Spanish, "1.2" in English. */
export const numberLocale = computed(() => NUMBER_LOCALES[lang.value])

export function setLang(code) {
  langChoice.value = code in LANGUAGES ? code : ''
  if (langChoice.value) localStorage.setItem(KEY, langChoice.value)
  else localStorage.removeItem(KEY)
}

watch(lang, (code) => (document.documentElement.lang = code), { immediate: true })

// French typography: a no-break space before : ; ? ! » and after «.
const frTypo = (text) => text.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ')

function format(message, params, code) {
  const text = typeof message === 'function' ? message(params) : String(message)
  const filled = text.replace(/\{(\w+)\}/g, (_, k) => (params[k] ?? ''))
  return code === 'fr' ? frTypo(filled) : filled
}

/** A message in a given language (English, then the key, when missing). */
export function tIn(code, key, params = {}) {
  const own = MESSAGES[code]?.[key]
  if (own != null) return format(own, params, code)
  return MESSAGES.en[key] != null ? format(MESSAGES.en[key], params, 'en') : key
}

/** A message in the current language: t('nav.help'), t('list.summary', { n: 3 }). */
export const t = (key, params = {}) => tIn(lang.value, key, params)

/** Structured content (arrays, objects) in the current language, e.g. the Help sections. */
export function tm(key) {
  const fix = (v) => (typeof v === 'string' ? (lang.value === 'fr' ? frTypo(v) : v) : Array.isArray(v) ? v.map(fix) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fix(x)])) : v)
  return fix(MESSAGES[lang.value]?.[key] ?? MESSAGES.en[key])
}

/** Every language's text for a key (to recognise default names in any language). */
export const allTexts = (key) => Object.keys(LANGUAGES).map((code) => tIn(code, key))
