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
 * groups: [{ name, properties: [name], measures: [{ name, note, values: { propertyName: cm } }] }]
 */
export async function encodeMeasures(groups, message = '') {
  const data = {
    v: 1,
    c: groups.map((g) => [
      g.name,
      g.properties,
      g.measures.map((m) => [m.name, m.note || '', g.properties.map((p) => m.values[p] ?? null)]),
    ]),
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
  const groups = data.c.map(([name, properties, measures]) => {
    const props = (Array.isArray(properties) ? properties : []).map(String)
    return {
      name: String(name || 'Sans catégorie'),
      properties: props,
      measures: (Array.isArray(measures) ? measures : []).map(([n, note, values]) => {
        const byName = {}
        props.forEach((p, i) => {
          const cm = Array.isArray(values) ? values[i] : null
          if (typeof cm === 'number' && Number.isFinite(cm)) byName[p] = cm
        })
        return { name: String(n), note: String(note || ''), values: byName }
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
      properties: cat.properties.map((p) => p.name),
      measures: measures.map((m) => {
        const values = {}
        for (const p of cat.properties) if (m.values[p.id] != null) values[p.name] = m.values[p.id]
        return { name: m.name, note: m.note, values }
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
