// Forgiving search for French product names: capitals, accents, ligatures,
// apostrophes and hyphens don't matter, so "era" finds "Sirop d'érable" and
// "oeuf" finds "Œufs".

/** Lowercase, without accents or punctuation: "Sirop d’Érable" → "sirop d erable". */
export function fold(text) {
  return String(text)
    .toLocaleLowerCase('fr')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

/**
 * How well a name matches a search, or 0 for no match. Every word typed must
 * appear in the name. Names starting with the search come first, then names
 * with a word starting with it, then the rest.
 */
export function matchScore(name, query) {
  const q = fold(query)
  if (!q) return 0
  const n = fold(name)
  if (!q.split(' ').every((word) => n.includes(word))) return 0
  if (n.startsWith(q)) return 3
  if ((' ' + n).includes(' ' + q)) return 2
  return 1
}

const collator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true })

/** The products matching a search, best first, then alphabetical. */
export function searchProducts(products, query, limit = Infinity) {
  return products
    .map((product) => ({ product, score: matchScore(product.name, query) }))
    .filter((m) => m.score)
    .sort((a, b) => b.score - a.score || collator.compare(a.product.name, b.product.name))
    .slice(0, limit)
    .map((m) => m.product)
}
