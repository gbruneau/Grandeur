// English texts: also the fallback for any text missing in another language.
const s = (n, one, other) => (n === 1 ? one : other)

export default {
  // Toolbar, footer, tabs
  'nav.toolbar': 'Toolbar',
  'nav.new': 'New measurement',
  'nav.mine': 'My measurements',
  'nav.light': 'Switch to light mode',
  'nav.dark': 'Switch to dark mode',
  'nav.help': 'Help',
  'nav.about': 'About',
  'nav.info': 'Information',
  'nav.settings': 'Settings',
  'nav.share': 'Share my measurements',
  'nav.reply': 'Send these measurements back',
  'settings.categories': 'Categories',
  'settings.prefs': 'Preferences',
  'settings.backup': 'Backup',

  // Common
  'common.add': 'Add',
  'common.cancel': 'Cancel',
  'common.close': 'Close',
  'common.delete': 'Delete',
  'common.up': 'Move up',
  'common.down': 'Move down',

  // Default categories and what they measure
  'dcat.furniture': 'Furniture',
  'dcat.windows': 'Windows',
  'dcat.doors': 'Doors',
  'dcat.rooms': 'Rooms',
  'dcat.appliances': 'Appliances',
  'dcat.beds': 'Beds and mattresses',
  'dcat.rugs': 'Rugs and curtains',
  'dcat.frames': 'Frames and mirrors',
  'dcat.shoes': 'Shoes',
  'dcat.clothes': 'Clothing',
  'dcat.accessories': 'Accessories',
  'dprop.height': 'Height',
  'dprop.width': 'Width',
  'dprop.depth': 'Depth',
  'dprop.inHeight': 'Inside height',
  'dprop.inWidth': 'Inside width',
  'dprop.outHeight': 'Outside height',
  'dprop.outWidth': 'Outside width',
  'dprop.length': 'Length',
  'dprop.ceiling': 'Ceiling height',
  'dprop.shoeSize': 'Shoe size',
  'dprop.footLength': 'Foot length',
  'dprop.footWidth': 'Foot width',
  'dprop.usualSize': 'Usual size',
  'dprop.neck': 'Neck',
  'dprop.chest': 'Chest',
  'dprop.waist': 'Waist',
  'dprop.hips': 'Hips',
  'dprop.sleeve': 'Sleeve length',
  'dprop.inseam': 'Inseam',
  'dprop.head': 'Head',
  'dprop.wrist': 'Wrist',
  'dprop.finger': 'Finger',

  // Kinds of property
  'kind.length': 'Length',
  'kind.shoe': 'Shoe size',
  'kind.text': 'Text',

  // Units
  'unit.label.cm': 'Centimetres (cm)',
  'unit.label.m': 'Metres (m)',
  'unit.label.mm': 'Millimetres (mm)',
  'unit.label.po': 'Inches (in)',
  'unit.label.pi': 'Feet and inches (ft in)',
  'unit.in': 'in',
  'unit.ft': () => 'ft',

  // Sexes and shoe sizes
  'sex.f': 'Woman',
  'sex.h': 'Man',
  'sexShort.f': 'W',
  'sexShort.h': 'M',
  'shoe.na': 'North America (US)',
  'shoe.eu': 'Europe (EU)',
  'shoe.uk': 'United Kingdom (UK)',
  'shoe.err.length': 'Length not recognised.',
  'shoe.err.foot': 'Unlikely foot length.',
  'shoe.err.word': '“{word}” is not understood.',
  'shoe.err.size': 'Shoe size not recognised.',
  'shoe.err.sex': 'For a US size, choose Woman or Man.',
  'shoe.err.adult': 'Not an adult shoe size.',
  'shoe.placeholder': 'e.g. {sys} 9, EU 42, 26.5 cm',
  'shoe.placeholderEu': 'e.g. 42, US 9, 26.5 cm',
  'shoe.bare': 'A number alone is a {sys} size (EU from 30 up).',

  // Length field
  'len.placeholder': 'e.g. 120, 1.2 m, 47 in, 3\' 11"',
  'len.error': 'Measurement not recognised. E.g. 120 cm, 1.2 m, 47 1/2 in, 3 ft 11 in.',
  'len.bare': 'A number alone is in {unit}.',

  // My measurements
  'list.search': 'Search measurements…',
  'list.filter': 'Filter by category',
  'list.all': 'All',
  'list.emptyTitle': 'No measurements yet',
  'list.emptyText':
    'Measure your windows, doors, furniture or rooms, note shoe and clothing sizes, and keep it all at hand in the store.',
  'list.add': 'Add a measurement',
  'list.chooseCat': 'Pick a category to get the right measurements to take:',
  'list.noMatch': 'No measurement matches “{q}”.',
  'list.addIn': 'Add to {name}',
  'list.addInAria': 'Add a measurement to {name}',
  'list.edit': 'Edit {name}',
  'list.summary': ({ n }) => s(n, `${n} measurement`, `${n} measurements`),
  'list.summaryOf': ({ n, total }) => `${s(n, `${n} measurement`, `${n} measurements`)} of ${total}`,

  // Measure dialog
  'dlg.new': 'New measurement',
  'dlg.edit': 'Edit measurement',
  'dlg.name': 'Name',
  'dlg.namePh': 'e.g. Kitchen window',
  'dlg.namePhPerson': 'e.g. Mary',
  'dlg.category': 'Category',
  'dlg.for': 'For',
  'dlg.unspecified': 'Not specified',
  'dlg.measures': 'Measurements',
  'dlg.textPh': 'e.g. M, 10, 32 × 30',
  'dlg.noProps': 'This category has nothing to measure. Add some (height, width…) in Settings, Categories.',
  'dlg.note': 'Note',
  'dlg.notePh': 'e.g. Measured without the trim',
  'dlg.save': 'Save',
  'dlg.confirmDelete': 'Delete “{name}”?',

  // Settings: categories
  'cat.order': 'Category order',
  'cat.alpha': 'Alphabetical',
  'cat.custom': 'Custom',
  'cat.dragHint': 'Drag categories by their ⠿ handle to put them in the order you want.',
  'cat.move': 'Move “{name}”',
  'cat.moveAria': 'Move “{name}” (up and down arrows)',
  'cat.name': 'Category name',
  'cat.count': ({ n }) => s(n, `${n} measurement`, `${n} measurements`),
  'cat.props': 'What is measured in “{name}”',
  'cat.cantDelete': 'Not possible: this category has measurements',
  'cat.deleteAria': 'Delete “{name}”',
  'cat.confirmDelete': 'Delete the category “{name}”?',
  'cat.person': 'Measurements of a person (woman or man)',
  'cat.toMeasure': 'To measure',
  'cat.propName': 'Name of measurement {n}',
  'cat.removeProp': 'Remove “{name}”',
  'cat.confirmRemoveProp': ({ name, n }) =>
    n
      ? `Stop measuring “${name}”? This value will be cleared from ${s(n, `${n} measurement`, `${n} measurements`)}.`
      : `Stop measuring “${name}”?`,
  'cat.noProps': 'Nothing to measure yet.',
  'cat.newPropPh': 'e.g. Seat height',
  'cat.newPropAria': 'New measurement to take',
  'cat.kind': 'Kind of measurement',
  'cat.edit': 'Edit category',
  'cat.editAria': 'Edit “{name}”',
  'cat.newTitle': 'New category',
  'cat.addProp': 'Add a measurement to take',
  'cat.nothing': 'Nothing to measure',
  'cat.err.name': 'Give the category a name.',
  'cat.err.exists': 'The category “{name}” already exists.',
  'cat.err.propDup': '“{name}” is there twice.',
  'cat.losses': ({ n }) => `Values will be cleared in ${s(n, `${n} measurement`, `${n} measurements`)}. Continue?`,
  'cat.new': 'New category',

  // Settings: preferences
  'prefs.language': 'Language',
  'prefs.languageAuto': 'Automatic ({name})',
  'prefs.languageHint': 'The names of the original categories follow the language, unless you renamed them.',
  'prefs.display': 'Display',
  'prefs.unit': 'Main unit',
  'prefs.also': 'Also show',
  'prefs.none': 'Nothing else',
  'prefs.example': 'Example:',
  'prefs.shoes': 'Shoe sizes',
  'prefs.shoesFirst': 'Show shoe sizes first in',
  'prefs.shoesExample': 'Example (man):',
  'prefs.shoesHint':
    'A shoe size typed without a system is in this one (a number of 30 or more is European). US sizes differ for women and men; conversions between systems are approximate, within half a size.',
  'prefs.input': 'Typing',
  'prefs.inputUnit': 'A number typed without a unit is in',
  'prefs.inputHint':
    'You can always add the unit: “1.2 m”, “120 cm”, “47 1/2 in”, “47 ½"”, “3 ft 11 in”, “3\' 11"”. Measurements are kept in centimetres.',

  // Settings: backup
  'backup.export': 'Export',
  'backup.exportHint':
    'Saves your measurements, categories (with what is measured in them) and preferences to a JSON file. Useful as a backup, or to copy everything to another device. Lengths in it are in centimetres.',
  'backup.import': 'Import',
  'backup.importHint': 'Replaces your measurements, categories and preferences with those of an exported file.',
  'backup.importBtn': 'Import a file…',
  'backup.exported': ({ m, c }) => `Exported: ${s(m, `${m} measurement`, `${m} measurements`)} and ${c} categories.`,
  'backup.badJson': 'This file is not a valid JSON file.',
  'backup.confirm': ({ cur, n }) =>
    `Replace your ${s(cur, `${cur} measurement`, `${cur} measurements`)} and categories with those in the file (${s(n, `${n} measurement`, `${n} measurements`)})?`,
  'backup.imported': ({ m, c }) => `Imported: ${s(m, `${m} measurement`, `${m} measurements`)} and ${c} categories.`,
  'backup.wrongFile': 'This file is not a Grandeur backup.',

  // Sharing
  'share.title': 'Measurements',
  'share.messageLabel': 'Message (optional)',
  'share.placeholder': 'E.g. The living room measurements, for the sofa.',
  'share.copy': 'Copy the link',
  'share.failed': 'This browser can’t create the link.',
  'share.copied': 'Link copied to the clipboard. Paste it into a message.',
  'share.copyThis': 'Copy this link and send it:',
  'share.linkAria': 'Share link',
  'share.send': 'Send…',

  // Received measurements
  'shared.title': 'Shared measurements',
  'shared.intro': 'They are shown in your units. Add them to your measurements to keep them.',
  'shared.bad': 'This measurements link is incomplete or damaged.',
  'shared.back': 'Back to my measurements',
  'shared.message': 'Message',
  'shared.none': 'This share contains no measurements.',
  'shared.mine': 'already in my measurements',
  'shared.addAll': 'Add to my measurements',
  'shared.added': ({ a, k }) =>
    `${s(a, `${a} measurement added`, `${a} measurements added`)}${k ? `, ${k} already there` : ''}.`,

  // About
  'about.tagline': 'Your measurements at hand when you shop: furniture, windows, doors, rooms, shoe sizes…',
  'about.credits': 'Credits',
  'about.madeBy': 'Designed by',
  'about.claudeBefore': 'Programmed with the help of',
  'about.claudeAfter': ', Anthropic’s AI, using',
  'about.builtWith': 'Built with',
  'about.and': 'and',
  'about.icons': 'Icons based on',
  'about.privacy': 'Privacy',
  'about.privacyText':
    'Your measurements and categories stay in your browser, on this device. There is no account and no server. A share link contains the measurements themselves: only the people you send it to can see them.',

  // Help
  help: [
    {
      title: 'My measurements',
      icon: 'ruler',
      topics: [
        { icons: ['ruler'], name: 'My measurements', text: 'The ruler at the top of the screen brings you back to your measurements, grouped by category.' },
        { icons: ['add'], name: 'New measurement', text: 'The + at the top left opens a form: a name, a category, then the measurements to take for that category. The + next to a category adds straight into it.' },
        { icons: ['pencil'], name: 'Edit', text: 'The pencil reopens the form to correct a measurement, change its category or delete it.' },
        { icons: ['filter'], name: 'Filter', text: 'Under the search box, tap a category to see only it; “All” shows them all again. The number is how many measurements it has. Sharing sends what is shown.' },
        { icons: ['search'], name: 'Search', text: 'Searches names, notes and categories, ignoring accents and capitals.' },
      ],
    },
    {
      title: 'Units',
      topics: [
        { badge: 'cm', name: 'Kept in centimetres', text: 'Measurements are kept in centimetres and shown in your units (Settings, Preferences). Changing units loses nothing.' },
        { badge: 'm in', name: 'Typing a measurement', text: 'Write it the way you say it: “120”, “1.2 m”, “1 m 20”, “45 mm”, “47 1/2 in”, “47 ½"”, “3 ft 11 in”, “3\' 11"”. Under the field, what was understood shows right away.' },
        { badge: '123', name: 'A number alone', text: 'A number without a unit is in the chosen input unit (centimetres at first). After metres it counts centimetres; after feet, inches.' },
      ],
    },
    {
      title: 'Shoe and clothing sizes',
      topics: [
        { badge: 'W M', name: 'For a person', text: 'Shoes, Clothing and Accessories are for a person: give their name, then choose Woman or Man.' },
        { badge: 'US', name: 'Shoe size', text: 'Type “9”, “9 ½”, “US 10”, “EU 42”, “UK 8” or the foot length (“26.5 cm”). It is shown in all three systems. The US size depends on sex (women = men + 1 ½).' },
        { badge: '≈', name: 'Approximate', text: 'Conversions between systems vary from brand to brand, by about half a size. Note the foot length too: it is the most reliable measurement. Adult sizes only.' },
        { badge: 'M', name: 'Usual size', text: 'A free text field to note “M”, “10” or “32 × 30”. Body measurements (neck, chest, waist, hips) are shown in centimetres and inches.' },
      ],
    },
    {
      title: 'Sharing',
      topics: [
        { icons: ['share'], name: 'Share', text: 'The share button, at the top right, creates a link with your measurements (or those found by the search) and a short message, then copies it. Paste it into an email or a text message.' },
        { icons: ['addTo'], name: 'Received measurements', text: 'Whoever opens the link sees the measurements in their own units and language, and can add them to theirs.' },
      ],
    },
    {
      title: 'Settings',
      icon: 'gear',
      topics: [
        { icons: ['pencil'], name: 'Edit a category', text: 'In Categories, a category’s + adds a measurement to it. Tap the category (or its pencil) to open its form: its name and what is measured in it (height, width, depth; inside and outside for windows and doors…). Add measurements (length, shoe size or text), rename, reorder or remove them, then Save. Tick “Measurements of a person” to ask for Woman or Man. A category that has measurements cannot be deleted.' },
        { icons: ['sortAlpha'], name: 'Alphabetical order', text: 'Categories are sorted from A to Z.' },
        { icons: ['grip'], name: 'Custom order', text: 'Drag a category by its handle to put it where you want. This order is kept if you switch to alphabetical and back.' },
        { badge: 'EN', name: 'Language', text: 'In Preferences: French, English or Spanish. In automatic mode, the device’s language (English for any other language).' },
        { icons: ['download', 'upload'], name: 'Backup', text: 'Export everything (measurements, categories, preferences) to a JSON file, and import it on another device.' },
      ],
    },
    {
      title: 'The app',
      topics: [
        { icons: ['moon', 'sun'], name: 'Dark or light mode', text: 'The moon or sun button changes the display. Your choice is remembered on this device.' },
        { icons: ['install'], name: 'Install', text: 'In Chrome or Edge, choose “Install app” (or “Add to Home screen”) to open it like an app.' },
        { icons: ['offline'], name: 'Offline', text: 'Once opened, the app works even without a network, at the back of the store.' },
        { icons: ['lock'], name: 'Your data', text: 'Your measurements stay on your device. No account, no server.' },
      ],
    },
  ],
}
