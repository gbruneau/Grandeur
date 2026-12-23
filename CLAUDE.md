# Grandeur

An app (French, English, Spanish) to keep measurements at hand while shopping: furniture, windows,
doors, rooms… Each category defines what is measured (e.g. Meubles: hauteur,
largeur, profondeur; Fenêtres and Portes: inside and outside height and
width). Lengths are stored in centimetres and shown in the user's units.
Vue 3 + Vite, plain JavaScript (no TypeScript), no back end: all data lives in
the browser's localStorage. Installable (PWA) and works offline.

It was built from the Épicerie app (`/gbdata/Dev/épicerie`) and shares its
layout, toolbar, share dialog, theme and conventions.

- Live at https://grandeur.guybruneau.app (Cloudflare Workers static assets,
  see `wrangler.jsonc`). Repo: github.com/gbruneau/Grandeur.
- The owner works remotely from an Android phone: send screenshots of visible
  changes, and test at phone width (360–390 px) first.

## Commands

```bash
npm run dev        # dev server (the preview config uses port 5176)
npm run lint       # oxlint + eslint, both with --fix
npm run build      # production build into dist/
npm run preview    # serve dist/ (service worker only runs in a production build)
npx wrangler deploy   # publish dist/ (run build first)
```

Always run `npm run lint` and `npm run build` before calling work done. There
is no unit test suite; changes are verified in a browser (headless Chrome).

## Workflow with the owner

- Ask before committing, pushing or publishing; the usual answer is "Yes, all
  three" = commit, `git push`, then `npm run build && npx wrangler deploy`.
- After deploying, check the live site actually serves the new version.
- Commit messages end with the Co-Authored-By line for Claude.
- `screenshots/` is git-ignored scratch space for those screenshots.

## Layout

| Path | What it is |
| --- | --- |
| `src/i18n.js` | Languages fr/en/es. `t(key, params)` for text, `tm(key)` for structured content (Help). Choice in Settings › Préférences (key `grandeur:lang`); automatic = device language, English for any other. Missing text falls back to English. French typography (no-break spaces before `: ; ? !` and inside « ») is added automatically. |
| `src/locales/` | `fr.js`, `en.js`, `es.js`: every user-facing text, same keys in each. Values may be functions of params (plurals). |
| `src/units.js` | `parseLength(text, defaultUnit)` → cm (null if empty, NaN if unreadable): comma decimals, fractions (`1/2`, `½`), mm/cm/m/po/pi, `'` and `"`, compounds like `1 m 20` or `3' 11"`. `formatLength(cm, unit)` formats in the current language (po/pi, in/ft, pulg/pies); inches round to 1/16. Parsing accepts the unit words of all three languages. |
| `src/shoes.js` | Adult shoe sizes. Stored as foot length in cm; `sizeFrom`/`footFrom` convert to US (men = UK + 1, women = UK + 2.5), EU (1.5 × last) and UK (3 × last in − 25), last = foot + 1.5 cm. `parseShoe(text, sex, preferred)` reads "9 ½", "US 10", "EU 42", "26,5 cm"; `showShoe` gives "US 9 · EU 42 · UK 8". `parseShoe` errors are message keys (`shoe.err.*`). |
| `src/store.js` | The data: categories (each with its `properties`; `person: true` for Chaussures, Vêtements, Accessoires), measures (`values: { propertyId: cm or text }`, `sex` 'f'/'h'/''), and each measure’s own `extras` ([{ id, name, value cm or null }], in the order the user dragged them; also in backups and share links as the 5th item of a measure row), sort mode, units, preferred shoe system. Property `kind`: length (default, omitted), `shoe` (foot length cm) or `text`. Default categories and properties carry a `key` (`dcat.*`, `dprop.*`): their names follow the language until the user renames them (`relabel`), and a default name in any language matches the same category (sharing, import). Reactive, saved to localStorage key `grandeur:v1`. All mutations go through its exported functions. |
| `src/search.js` | Forgiving French matching: `fold()` drops case, accents, œ/æ, punctuation. Also used by `sameName` to detect duplicates. |
| `src/share.js` | Share links: measures + optional message → JSON → deflate-raw → base64url in `#/partage?l=…`. Categories and properties travel by name. |
| `src/session.js` | Where the user was (key `grandeur:view`): last page, category filter (`filters`, several ids; an old single `filter` is read too), search, list scroll. Opening the app with no page in the address goes back to the last page (a received share is never reopened). Imported first in `main.js`, before the router reads the address. |
| `src/filter.js` | Category filter of the list (toolbar funnel, `FilterDialog`), stored in `view.filters`. A saved measure joins the filter so it stays visible. Sharing sends what is shown, so it follows the filter; the share dialog says so. |
| `src/toolbar.js` | Header toolbar state: `registerShare()` (what Share shares) and `openMeasure()` (the measure dialog). |
| `src/theme.js` | Light/dark toggle (`data-theme` on `<html>`, key `grandeur:theme`). `index.html` applies it before the app loads. |
| `src/views/` | `MeasuresView` (my measures), `SharedView` (measures received by link, can be added to mine), `SettingsView` (tabs Catégories / Préférences / Sauvegarde; routes stay `categories`, `unites`, `sauvegarde`), `InfoView` (Aide / À propos). |
| `src/components/` | `AppIcon` (the single icon set), `MeasureDialog` and `ShareBox` (modal `<dialog>`s), `LengthInput` (one length field with a live hint), the Settings editors, `HelpPanel`, `AboutPanel`. |
| `src/assets/main.css` | Colour variables (light + dark), shared classes (`.card`, `.dialog`, `button.secondary`…). |
| `public/` | Favicon (SVG ruler), icons, `manifest.webmanifest`, `sw.js`, `_headers` (Cloudflare caching). |

## Conventions

- **All user-facing text goes through `t()`** with its key in all three
  `src/locales` files; never write text directly in a component. French is
  Québec usage with « … » and ’. Code comments are in English.
- **Lengths are always stored in centimetres** (rounded to 0.001). Only display
  and parsing depend on the user's units. Never store a formatted string.
- Body measurements (person categories) are shown in inches, never feet.
- Measure values are keyed by property id; a category change in the measure
  dialog keeps values whose property names match.
- Hash routing (`#/reglages/categories`) so it works on any static host. Every
  page is imported statically (no lazy chunks) so the app works offline.
- Icons: add new ones to `AppIcon.vue` (24-unit SVG paths); no icon font or
  library. Help shows the same icons as the buttons, so update Help when a
  feature or its icon changes.
- Colours come from the CSS variables only. The accent is amber (`#b45309`
  light, `#f5a524` dark); keep text on it at WCAG AA contrast.
- Text fields that react while typing (search, length and shoe hints, names, share message) use `:value` + `@input`, not `v-model`: Android keyboards keep the current word "in composition", and `v-model` only updates once the word is committed.
- Dialogs are native `<dialog>` opened with `showModal()`, styled by the shared
  `.dialog` classes.
- Name comparisons go through `sameName` / `fold`, never `===`.
- Changing the stored data shape needs care: users' data lives under
  `grandeur:v1`, backups (JSON) must still import, and share links already sent
  must keep opening (keep `decodeMeasures` able to read `v: 1`).

## Service worker

`public/sw.js` (cache `grandeur-v1`): page loads are network-first, other
same-origin files cache-first (Vite hashes their names). It is registered only
in production builds. If you change the caching strategy or the precached file
list, bump the cache name so old caches are deleted.
