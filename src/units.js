// Lengths are stored in centimetres. They can be typed in metric or imperial
// units, the way people write them in Québec:
//   "120"  "120 cm"  "1,2 m"  "1 m 20"  "1m20"  "45 mm"
//   "36 po"  "36\""  "36 1/2 po"  "36½"  "3 pi"  "3'"  "5' 6\""  "5 pi 6 po"
// A number without a unit uses the default unit, except right after metres
// (then centimetres) or feet (then inches).

export const UNITS = {
  cm: { label: 'Centimètres (cm)', short: 'cm' },
  m: { label: 'Mètres (m)', short: 'm' },
  mm: { label: 'Millimètres (mm)', short: 'mm' },
  po: { label: 'Pouces (po)', short: 'po' },
  pi: { label: 'Pieds et pouces (pi po)', short: 'pi' },
}

const CM_PER = { mm: 0.1, cm: 1, m: 100, po: 2.54, pi: 30.48 }

const UNIT_WORDS = [
  ['mm', /^(mm|millim[eè]tres?)$/],
  ['cm', /^(cm|centim[eè]tres?)$/],
  ['m', /^(m|m[eè]tres?)$/],
  ['po', /^(po|pouces?|in|inch|inches|")$/],
  ['pi', /^(pi|pieds?|ft|feet|foot|')$/],
]

const FRACTIONS = { '½': ' 1/2', '¼': ' 1/4', '¾': ' 3/4', '⅛': ' 1/8', '⅜': ' 3/8', '⅝': ' 5/8', '⅞': ' 7/8' }

function unitOf(word) {
  for (const [unit, re] of UNIT_WORDS) if (re.test(word)) return unit
  return null
}

/**
 * Text → centimetres. Returns null for empty text, NaN when the text can't be
 * read as a length.
 */
export function parseLength(text, defaultUnit = 'cm') {
  let s = String(text ?? '')
    .toLowerCase()
    .replace(/[½¼¾⅛⅜⅝⅞]/g, (f) => FRACTIONS[f])
    .replace(/[″“”]/g, '"')
    .replace(/[′’‘`]/g, "'")
    .replace(/(\d),(\d)/g, '$1.$2')
    .trim()
  if (!s) return null

  // number: "12 1/2", "1/2", "12", "12.5" (longest forms first)
  const token = /\s*(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?|\.\d+)\s*([a-zèé]+|"|')?\s*/y
  let total = 0
  let previous = null
  let count = 0
  token.lastIndex = 0
  while (token.lastIndex < s.length) {
    const start = token.lastIndex
    const m = token.exec(s)
    if (!m || m.index !== start) return NaN
    const value = m[1].split(/\s+/).reduce((sum, part) => {
      if (part.includes('/')) {
        const [a, b] = part.split('/').map(Number)
        return sum + (b ? a / b : NaN)
      }
      return sum + Number(part)
    }, 0)
    let unit = m[2] ? unitOf(m[2]) : null
    if (m[2] && !unit) return NaN
    if (!unit) unit = previous === 'm' ? 'cm' : previous === 'pi' ? 'po' : defaultUnit
    if (!Number.isFinite(value)) return NaN
    total += value * CM_PER[unit]
    previous = unit
    count++
    if (count > 4) return NaN
  }
  return count ? Math.round(total * 1000) / 1000 : NaN
}

const fr = (n, digits) => n.toLocaleString('fr-CA', { maximumFractionDigits: digits, useGrouping: false })

/** Whole inches plus the nearest 1/16, as "36 1/2". */
function inches(totalInches) {
  const sixteenths = Math.round(totalInches * 16)
  let whole = Math.floor(sixteenths / 16)
  let num = sixteenths % 16
  let den = 16
  while (num && num % 2 === 0) {
    num /= 2
    den /= 2
  }
  return { whole, fraction: num ? `${num}/${den}` : '' }
}

/** Centimetres → text in a unit ("120,5 cm", "47 1/2 po", "3 pi 11 1/2 po"). */
export function formatLength(cm, unit = 'cm') {
  if (cm == null || !Number.isFinite(cm)) return ''
  switch (unit) {
    case 'm':
      return `${fr(cm / 100, 3)} m`
    case 'mm':
      return `${fr(cm * 10, 0)} mm`
    case 'po': {
      const { whole, fraction } = inches(cm / 2.54)
      return `${[whole || (fraction ? '' : '0'), fraction].filter(Boolean).join(' ')} po`
    }
    case 'pi': {
      const total = inches(cm / 2.54)
      const feet = Math.floor(total.whole / 12)
      const rest = total.whole % 12
      const restText = [rest || (total.fraction ? '' : '0'), total.fraction].filter(Boolean).join(' ')
      if (!feet) return `${restText} po`
      return rest || total.fraction ? `${feet} pi ${restText} po` : `${feet} pi`
    }
    default:
      return `${fr(cm, 1)} cm`
  }
}
