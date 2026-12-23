// Sharing measures by link. The measures (grouped by category, with the
// category's properties) and an optional short message are compressed and put
// in the link itself, so nothing is stored on a server:
//   https://…/#/partage?l=<data>
import { findCategory } from '@/store'

export const MESSAGE_MAX = 200

function toBase64Url(bytes) {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(text) {
  const s = atob(text.replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(s, (c) => c.charCodeAt(0))
}

async function pipe(bytes, stream) {
  const out = new Response(new Blob([bytes]).stream().pipeThrough(stream))
  return new Uint8Array(await out.arrayBuffer())
}

/**
 * Groups → compact JSON → deflate → base64url.
 * groups: [{ name, person, properties: [{ name, kind }],
 *            measures: [{ name, note, sex, values: { propertyName: cm or text } }] }]
 * In the link a property is its name, or [name, kind] when it isn't a length;
 * a group is [name, properties, measures, person?]; a measure is
 * [name, note, values, sex?, extras?] with extras [[name, cm or null], …].
 */
export async function encodeMeasures(groups, message = '') {
  const data = {
    v: 1,
    c: groups.map((g) => {
      const props = g.properties.map((p) => (typeof p === 'string' ? { name: p } : p))
      const group = [
        g.name,
        props.map((p) => (p.kind && p.kind !== 'length' ? [p.name, p.kind] : p.name)),
        g.measures.map((m) => {
          const row = [m.name, m.note || '', props.map((p) => m.values[p.name] ?? null)]
          const extras = (m.extras ?? []).map((x) => [x.name, x.value ?? null])
          if (m.sex || extras.length) row.push(m.sex || '')
          if (extras.length) row.push(extras)
          return row
        }),
      ]
      if (g.person) group.push(1)
      return group
    }),
  }
  message = message.trim().slice(0, MESSAGE_MAX)
  if (message) data.m = message
  const bytes = new TextEncoder().encode(JSON.stringify(data))
  return toBase64Url(await pipe(bytes, new CompressionStream('deflate-raw')))
}

/** The reverse of encodeMeasures: { message, groups }. Throws if the link is damaged. */
export async function decodeMeasures(text) {
  const bytes = await pipe(fromBase64Url(text), new DecompressionStream('deflate-raw'))
  const data = JSON.parse(new TextDecoder().decode(bytes))
  if (data?.v !== 1 || !Array.isArray(data.c)) throw new Error('bad link')
  const groups = data.c.map(([name, properties, measures, person]) => {
    const props = (Array.isArray(properties) ? properties : []).map((p) =>
      Array.isArray(p) ? { name: String(p[0]), kind: ['shoe', 'text'].includes(p[1]) ? p[1] : 'length' } : { name: String(p), kind: 'length' },
    )
    return {
      name: String(name || '?'),
      person: !!person,
      properties: props,
      measures: (Array.isArray(measures) ? measures : []).map(([n, note, values, sex, extras]) => {
        const byName = {}
        props.forEach((p, i) => {
          const v = Array.isArray(values) ? values[i] : null
          if (p.kind === 'text' ? typeof v === 'string' && v : typeof v === 'number' && Number.isFinite(v)) byName[p.name] = v
        })
        const own = (Array.isArray(extras) ? extras : [])
          .filter((x) => Array.isArray(x) && typeof x[0] === 'string' && x[0].trim())
          .map(([name, v]) => ({ name: name.trim(), value: typeof v === 'number' && Number.isFinite(v) ? v : null }))
        return { name: String(n), note: String(note || ''), sex: sex === 'f' || sex === 'h' ? sex : '', values: byName, extras: own }
      }),
    }
  })
  return { message: typeof data.m === 'string' ? data.m.slice(0, MESSAGE_MAX) : '', groups }
}

/** Store groups ({ category, measures }) → shareable groups (names instead of ids). */
export function toShareGroups(groups) {
  return groups.map(({ category, measures }) => {
    const cat = findCategory(category.id) ?? category
    return {
      name: cat.name,
      person: !!cat.person,
      properties: cat.properties.map((p) => ({ name: p.name, kind: p.kind ?? 'length' })),
      measures: measures.map((m) => {
        const values = {}
        for (const p of cat.properties) if (m.values[p.id] != null) values[p.name] = m.values[p.id]
        const extras = (m.extras ?? []).map((x) => ({ name: x.name, value: x.value }))
        return { name: m.name, note: m.note, sex: cat.person ? m.sex || '' : '', values, extras }
      }),
    }
  })
}

export async function shareLink(groups, message = '') {
  const base = location.href.split('#')[0]
  return `${base}#/partage?l=${await encodeMeasures(groups, message)}`
}

/** Copies text to the clipboard; returns false if the browser refused. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.append(area)
    area.select()
    let ok
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    return ok
  }
}
