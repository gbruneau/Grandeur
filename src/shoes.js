// Shoe sizes (adults). A size is stored as the foot length in centimetres, so it
// can be shown in every system:
//   - Europe (Paris points): EU = 1.5 × last length (cm)
//   - United Kingdom: UK = 3 × last length (in) − 25
//   - North America: men = UK + 1, women = UK + 2.5 (so women = men + 1.5)
// The last (inside of the shoe) is taken as the foot length + 1.5 cm. Brands
// vary by about half a size, so the conversions are approximate.
import { lang, t } from '@/i18n'
import { parseLength } from '@/units'

// Systems: their names come from the language (t('shoe.na')…), the codes don't.
export const SHOE_SYSTEMS = { na: { short: 'US' }, eu: { short: 'EU' }, uk: { short: 'UK' } }
export const shoeSystemLabel = (system) => t(`shoe.${system}`)

// Sexes: 'f' (woman) and 'h' (man, "homme"); names via t('sex.f'), t('sex.h').
export const SEXES = ['f', 'h']
export const sexLabel = (sex) => (SEXES.includes(sex) ? t(`sex.${sex}`) : '')

const ALLOWANCE = 1.5 // cm between the foot and the last
const IN = 2.54
const naOffset = (sex) => (sex === 'f' ? 2.5 : 1)

/** The size in a system for a foot length (cm), unrounded. */
export function sizeFrom(foot, system, sex = 'h') {
  const last = foot + ALLOWANCE
  if (system === 'eu') return 1.5 * last
  const uk = (3 * last) / IN - 25
  return system === 'uk' ? uk : uk + naOffset(sex)
}

/** The foot length (cm) for a size in a system. */
export function footFrom(size, system, sex = 'h') {
  let last
  if (system === 'eu') last = size / 1.5
  else {
    const uk = system === 'uk' ? size : size - naOffset(sex)
    last = ((uk + 25) * IN) / 3
  }
  return Math.round((last - ALLOWANCE) * 100) / 100
}

/** A size rounded to the nearest half: "9", "9 ½". */
export function formatSize(size) {
  const half = Math.round(size * 2) / 2
  const whole = Math.floor(half)
  return half === whole ? String(whole) : `${whole} ½`
}

/**
 * A foot length shown as sizes, the preferred system first:
 * "US 9 · EU 42 · UK 8". With no sex, the US size is given for both.
 */
export function showShoe(foot, sex, preferred = 'na') {
  if (foot == null) return ''
  const order = [preferred, ...Object.keys(SHOE_SYSTEMS).filter((s) => s !== preferred)]
  return order
    .map((system) => {
      const short = SHOE_SYSTEMS[system].short
      if (system !== 'na') return `${short} ${formatSize(sizeFrom(foot, system))}`
      if (sex === 'f' || sex === 'h') return `${short} ${formatSize(sizeFrom(foot, 'na', sex))}`
      return `${short} ${t('sexShort.h')} ${formatSize(sizeFrom(foot, 'na', 'h'))} / ${t('sexShort.f')} ${formatSize(sizeFrom(foot, 'na', 'f'))}`
    })
    .join(' · ')
}

const SYSTEM_WORDS = {
  na: ['us', 'usa', 'na', 'can', 'ca', 'am', 'amerique', 'americaine', 'canadienne'],
  eu: ['eu', 'eur', 'europe', 'europeenne', 'europa', 'europea', 'fr'],
  uk: ['uk', 'gb', 'ru', 'anglaise', 'britannique', 'british'],
}
const SEX_WORDS = {
  f: ['f', 'femme', 'w', 'woman', 'women', 'womens', 'dame', 'mujer'],
  h: ['h', 'homme', 'man', 'men', 'mens', 'hombre'],
}
// "M" is "mujer" (woman) in Spanish, "man" otherwise.
const sexOfWord = (w) => (w === 'm' ? (lang.value === 'es' ? 'f' : 'h') : Object.keys(SEX_WORDS).find((s) => SEX_WORDS[s].includes(w)))
// Words that make the text a foot length. Not "m": in a shoe size it means man.
const LENGTH_WORDS = /^(mm|cm|po|pouces?|in|inch|inches|pulg|pulgadas?|pi|pieds?|ft|pies?)$/

/**
 * Reads a shoe size: "9", "9 ½", "US 10", "EU 42", "43 EU", "UK 8", or a foot
 * length ("26,5 cm", "10 po"). A bare number of 30 or more is European;
 * otherwise it is in the preferred system (North American when Europe is
 * preferred). A sex in the text ("US 9 F") wins over the given one.
 * Returns null when empty, { foot, system, sex } when understood, or
 * { error, word } where error is a message key (t(error, { word })).
 */
export function parseShoe(text, sex = '', preferred = 'na') {
  let t = String(text ?? '').trim()
  if (!t) return null
  const plain = t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
  const words = plain.match(/[a-z]+/g) ?? []
  if (words.some((w) => LENGTH_WORDS.test(w)) || /["'’″′]/.test(t)) {
    const foot = parseLength(t, 'cm')
    if (Number.isNaN(foot)) return { error: 'shoe.err.length' }
    return foot < 8 || foot > 40 ? { error: 'shoe.err.foot' } : { foot, system: 'cm', sex }
  }
  let system = ''
  for (const w of words) {
    const found = Object.keys(SYSTEM_WORDS).find((s) => SYSTEM_WORDS[s].includes(w))
    const foundSex = sexOfWord(w)
    if (found) system = found
    else if (foundSex) sex = foundSex
    else return { error: 'shoe.err.word', word: w }
  }
  t = t.replace(/(\d)\s*½/, '$1.5').replace(/(\d)\s+1\/2/, '$1.5').replace(',', '.')
  const number = t.match(/\d+(\.\d+)?/)
  if (!number) return { error: 'shoe.err.size' }
  const size = Number(number[0])
  if (!system) system = size >= 30 ? 'eu' : preferred === 'eu' ? 'na' : preferred
  if (system === 'na' && sex !== 'f' && sex !== 'h') {
    return { error: 'shoe.err.sex' }
  }
  const foot = footFrom(size, system, sex)
  if (foot < 15 || foot > 35) return { error: 'shoe.err.adult' }
  return { foot, system, sex }
}
