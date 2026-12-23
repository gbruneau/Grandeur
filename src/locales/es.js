// Spanish texts. Any missing text falls back to English.
const s = (n, one, other) => (n === 1 ? one : other)

export default {
  // Toolbar, footer, tabs
  'nav.toolbar': 'Barra de herramientas',
  'nav.new': 'Nueva medida',
  'nav.mine': 'Mis medidas',
  'nav.light': 'Cambiar a modo claro',
  'nav.dark': 'Cambiar a modo oscuro',
  'nav.help': 'Ayuda',
  'nav.about': 'Acerca de',
  'nav.info': 'Información',
  'nav.settings': 'Ajustes',
  'nav.share': 'Compartir mis medidas',
  'nav.reply': 'Devolver estas medidas',
  'settings.categories': 'Categorías',
  'settings.prefs': 'Preferencias',
  'settings.backup': 'Copia',

  // Common
  'common.add': 'Añadir',
  'common.cancel': 'Cancelar',
  'common.close': 'Cerrar',
  'common.delete': 'Eliminar',
  'common.up': 'Subir',
  'common.down': 'Bajar',

  // Default categories and what they measure
  'dcat.furniture': 'Muebles',
  'dcat.windows': 'Ventanas',
  'dcat.doors': 'Puertas',
  'dcat.rooms': 'Habitaciones',
  'dcat.appliances': 'Electrodomésticos',
  'dcat.beds': 'Camas y colchones',
  'dcat.rugs': 'Alfombras y cortinas',
  'dcat.frames': 'Cuadros y espejos',
  'dcat.shoes': 'Zapatos',
  'dcat.clothes': 'Ropa',
  'dcat.accessories': 'Accesorios',
  'dprop.height': 'Alto',
  'dprop.width': 'Ancho',
  'dprop.depth': 'Profundidad',
  'dprop.inHeight': 'Alto interior',
  'dprop.inWidth': 'Ancho interior',
  'dprop.outHeight': 'Alto exterior',
  'dprop.outWidth': 'Ancho exterior',
  'dprop.length': 'Largo',
  'dprop.ceiling': 'Altura del techo',
  'dprop.shoeSize': 'Talla de zapato',
  'dprop.footLength': 'Largo del pie',
  'dprop.footWidth': 'Ancho del pie',
  'dprop.usualSize': 'Talla habitual',
  'dprop.neck': 'Cuello',
  'dprop.chest': 'Pecho',
  'dprop.waist': 'Cintura',
  'dprop.hips': 'Cadera',
  'dprop.sleeve': 'Largo de manga',
  'dprop.inseam': 'Entrepierna',
  'dprop.head': 'Contorno de cabeza',
  'dprop.wrist': 'Muñeca',
  'dprop.finger': 'Dedo',

  // Kinds of property
  'kind.length': 'Longitud',
  'kind.shoe': 'Talla de zapato',
  'kind.text': 'Texto',

  // Units
  'unit.label.cm': 'Centímetros (cm)',
  'unit.label.m': 'Metros (m)',
  'unit.label.mm': 'Milímetros (mm)',
  'unit.label.po': 'Pulgadas (pulg)',
  'unit.label.pi': 'Pies y pulgadas (pie pulg)',
  'unit.in': 'pulg',
  'unit.ft': ({ n }) => (n === 1 ? 'pie' : 'pies'),

  // Sexes and shoe sizes
  'sex.f': 'Mujer',
  'sex.h': 'Hombre',
  'sexShort.f': 'M',
  'sexShort.h': 'H',
  'shoe.na': 'Norteamérica (US)',
  'shoe.eu': 'Europa (EU)',
  'shoe.uk': 'Reino Unido (UK)',
  'shoe.err.length': 'Longitud no reconocida.',
  'shoe.err.foot': 'Largo de pie poco probable.',
  'shoe.err.word': 'No se entiende «{word}».',
  'shoe.err.size': 'Talla no reconocida.',
  'shoe.err.sex': 'Para una talla US, elija Mujer u Hombre.',
  'shoe.err.adult': 'No es una talla de adulto.',
  'shoe.placeholder': 'p. ej. {sys} 9, EU 42, 26,5 cm',
  'shoe.placeholderEu': 'p. ej. 42, US 9, 26,5 cm',
  'shoe.bare': 'Un número solo es una talla {sys} (EU a partir de 30).',

  // Length field
  'len.placeholder': 'p. ej. 120, 1,2 m, 47 pulg, 3\' 11"',
  'len.error': 'Medida no reconocida. P. ej.: 120 cm, 1,2 m, 47 1/2 pulg, 3 pies 11 pulg.',
  'len.bare': 'Un número solo está en {unit}.',

  // My measurements
  'list.search': 'Buscar una medida…',
  'list.filter': 'Filtrar por categoría',
  'list.all': 'Todas',
  'list.emptyTitle': 'Aún no hay medidas',
  'list.emptyText':
    'Mida sus ventanas, puertas, muebles o habitaciones, anote sus tallas de zapato y de ropa, y téngalo todo a mano en la tienda.',
  'list.add': 'Añadir una medida',
  'list.chooseCat': 'Elija una categoría para tener las medidas correctas que tomar:',
  'list.noMatch': 'Ninguna medida coincide con «{q}».',
  'list.addIn': 'Añadir en {name}',
  'list.addInAria': 'Añadir una medida en {name}',
  'list.edit': 'Modificar {name}',
  'list.summary': ({ n }) => s(n, `${n} medida`, `${n} medidas`),
  'list.summaryOf': ({ n, total }) => `${s(n, `${n} medida`, `${n} medidas`)} de ${total}`,

  // Measure dialog
  'dlg.new': 'Nueva medida',
  'dlg.edit': 'Modificar la medida',
  'dlg.name': 'Nombre',
  'dlg.namePh': 'p. ej. Ventana de la cocina',
  'dlg.namePhPerson': 'p. ej. María',
  'dlg.category': 'Categoría',
  'dlg.for': 'Para',
  'dlg.unspecified': 'Sin precisar',
  'dlg.measures': 'Medidas',
  'dlg.textPh': 'p. ej. M, 10, 32 × 30',
  'dlg.noProps': 'Esta categoría no tiene nada que medir. Añada medidas (alto, ancho…) en Ajustes, Categorías.',
  'dlg.note': 'Nota',
  'dlg.notePh': 'p. ej. Medido sin el marco',
  'dlg.save': 'Guardar',
  'dlg.confirmDelete': '¿Eliminar «{name}»?',

  // Settings: categories
  'cat.order': 'Orden de las categorías',
  'cat.alpha': 'Alfabético',
  'cat.custom': 'Personalizado',
  'cat.dragHint': 'Arrastre las categorías por el asa ⠿ para ponerlas en el orden deseado.',
  'cat.move': 'Mover «{name}»',
  'cat.moveAria': 'Mover «{name}» (flechas arriba y abajo)',
  'cat.name': 'Nombre de la categoría',
  'cat.count': ({ n }) => s(n, `${n} medida`, `${n} medidas`),
  'cat.props': 'Lo que se mide en «{name}»',
  'cat.cantDelete': 'No es posible: esta categoría tiene medidas',
  'cat.deleteAria': 'Eliminar «{name}»',
  'cat.confirmDelete': '¿Eliminar la categoría «{name}»?',
  'cat.person': 'Medidas de una persona (mujer u hombre)',
  'cat.toMeasure': 'Por medir',
  'cat.propName': 'Nombre de la medida {n}',
  'cat.removeProp': 'Quitar «{name}»',
  'cat.confirmRemoveProp': ({ name, n }) =>
    n
      ? `¿Dejar de medir «${name}»? Este valor se borrará de ${s(n, `${n} medida`, `${n} medidas`)}.`
      : `¿Dejar de medir «${name}»?`,
  'cat.noProps': 'Nada que medir por ahora.',
  'cat.newPropPh': 'p. ej. Altura del asiento',
  'cat.newPropAria': 'Nueva medida por tomar',
  'cat.kind': 'Tipo de medida',
  'cat.edit': 'Modificar la categoría',
  'cat.editAria': 'Modificar «{name}»',
  'cat.newTitle': 'Nueva categoría',
  'cat.addProp': 'Añadir una medida por tomar',
  'cat.nothing': 'Nada que medir',
  'cat.err.name': 'Dé un nombre a la categoría.',
  'cat.err.exists': 'La categoría «{name}» ya existe.',
  'cat.err.propDup': '«{name}» está repetida.',
  'cat.losses': ({ n }) => `Se borrarán valores en ${s(n, `${n} medida`, `${n} medidas`)}. ¿Continuar?`,
  'cat.new': 'Nueva categoría',

  // Settings: preferences
  'prefs.language': 'Idioma',
  'prefs.languageAuto': 'Automático ({name})',
  'prefs.languageHint': 'Los nombres de las categorías originales siguen el idioma, salvo si los cambió.',
  'prefs.display': 'Visualización',
  'prefs.unit': 'Unidad principal',
  'prefs.also': 'Mostrar también',
  'prefs.none': 'Nada más',
  'prefs.example': 'Ejemplo:',
  'prefs.shoes': 'Tallas de zapato',
  'prefs.shoesFirst': 'Mostrar primero las tallas de',
  'prefs.shoesExample': 'Ejemplo (hombre):',
  'prefs.shoesHint':
    'Una talla escrita sin sistema está en este (un número de 30 o más es europeo). Las tallas US difieren para mujer y hombre; la equivalencia entre sistemas es aproximada, con media talla de margen.',
  'prefs.input': 'Escritura',
  'prefs.inputUnit': 'Un número escrito sin unidad está en',
  'prefs.inputHint':
    'Siempre puede indicar la unidad: «1,2 m», «120 cm», «47 1/2 pulg», «47 ½"», «3 pies 11 pulg», «3\' 11"». Las medidas se guardan en centímetros.',

  // Settings: backup
  'backup.export': 'Exportar',
  'backup.exportHint':
    'Guarda sus medidas, sus categorías (con lo que se mide en ellas) y sus preferencias en un archivo JSON. Útil como copia de seguridad, o para copiarlo todo a otro dispositivo. Las longitudes están en centímetros.',
  'backup.import': 'Importar',
  'backup.importHint': 'Reemplaza sus medidas, categorías y preferencias por las de un archivo exportado.',
  'backup.importBtn': 'Importar un archivo…',
  'backup.exported': ({ m, c }) => `Exportado: ${s(m, `${m} medida`, `${m} medidas`)} y ${c} categorías.`,
  'backup.badJson': 'Este archivo no es un JSON válido.',
  'backup.confirm': ({ cur, n }) =>
    `¿Reemplazar sus ${s(cur, `${cur} medida`, `${cur} medidas`)} y categorías por las del archivo (${s(n, `${n} medida`, `${n} medidas`)})?`,
  'backup.imported': ({ m, c }) => `Importado: ${s(m, `${m} medida`, `${m} medidas`)} y ${c} categorías.`,
  'backup.wrongFile': 'Este archivo no es una copia de Grandeur.',

  // Sharing
  'share.title': 'Medidas',
  'share.messageLabel': 'Mensaje (opcional)',
  'share.placeholder': 'P. ej.: Las medidas de la sala, para el sofá.',
  'share.copy': 'Copiar el enlace',
  'share.failed': 'Este navegador no puede crear el enlace.',
  'share.copied': 'Enlace copiado al portapapeles. Péguelo en un mensaje.',
  'share.copyThis': 'Copie este enlace y envíelo:',
  'share.linkAria': 'Enlace para compartir',
  'share.send': 'Enviar…',

  // Received measurements
  'shared.title': 'Medidas compartidas',
  'shared.intro': 'Se muestran en sus unidades. Añádalas a sus medidas para conservarlas.',
  'shared.bad': 'Este enlace de medidas está incompleto o dañado.',
  'shared.back': 'Volver a mis medidas',
  'shared.message': 'Mensaje',
  'shared.none': 'Este envío no contiene medidas.',
  'shared.mine': 'ya en mis medidas',
  'shared.addAll': 'Añadir a mis medidas',
  'shared.added': ({ a, k }) =>
    `${s(a, `${a} medida añadida`, `${a} medidas añadidas`)}${k ? `, ${s(k, `${k} ya estaba`, `${k} ya estaban`)}` : ''}.`,

  // About
  'about.tagline': 'Sus medidas a mano cuando va de compras: muebles, ventanas, puertas, habitaciones, tallas…',
  'about.credits': 'Créditos',
  'about.madeBy': 'Diseñada por',
  'about.claudeBefore': 'Programada con la ayuda de',
  'about.claudeAfter': ', la IA de Anthropic, mediante',
  'about.builtWith': 'Hecha con',
  'about.and': 'y',
  'about.icons': 'Iconos inspirados en',
  'about.privacy': 'Privacidad',
  'about.privacyText':
    'Sus medidas y categorías se quedan en su navegador, en este dispositivo. No hay cuenta ni servidor. Un enlace para compartir contiene las propias medidas: solo las personas a quienes lo envía pueden verlas.',

  // Help
  help: [
    {
      title: 'Mis medidas',
      icon: 'ruler',
      topics: [
        { icons: ['ruler'], name: 'Mis medidas', text: 'La regla en la parte superior de la pantalla vuelve a sus medidas, agrupadas por categoría.' },
        { icons: ['add'], name: 'Nueva medida', text: 'El + arriba a la izquierda abre una ficha: un nombre, una categoría y luego las medidas que tomar para esa categoría. El + junto a una categoría añade directamente en ella.' },
        { icons: ['pencil'], name: 'Modificar', text: 'El lápiz vuelve a abrir la ficha para corregir una medida, cambiar de categoría o eliminarla.' },
        { icons: ['filter'], name: 'Filtrar', text: 'Debajo de la búsqueda, toque una categoría para ver solo esa; «Todas» las vuelve a mostrar. El número indica cuántas medidas tiene. Compartir envía lo que se muestra.' },
        { icons: ['search'], name: 'Buscar', text: 'Busca en los nombres, las notas y las categorías, sin tener en cuenta acentos ni mayúsculas.' },
      ],
    },
    {
      title: 'Las unidades',
      topics: [
        { badge: 'cm', name: 'Guardadas en centímetros', text: 'Las medidas se guardan en centímetros y se muestran en sus unidades (Ajustes, Preferencias). Cambiar de unidad no pierde nada.' },
        { badge: 'm pulg', name: 'Escribir una medida', text: 'Escriba como habla: «120», «1,2 m», «1 m 20», «45 mm», «47 1/2 pulg», «47 ½"», «3 pies 11 pulg», «3\' 11"». Debajo del campo aparece enseguida la medida entendida.' },
        { badge: '123', name: 'Un número solo', text: 'Un número sin unidad está en la unidad de escritura elegida (centímetros al principio). Después de metros cuenta centímetros; después de pies, pulgadas.' },
      ],
    },
    {
      title: 'Tallas de zapato y de ropa',
      topics: [
        { badge: 'M H', name: 'Para una persona', text: 'Zapatos, Ropa y Accesorios son para una persona: indique su nombre y elija Mujer u Hombre.' },
        { badge: 'US', name: 'Talla de zapato', text: 'Escriba «9», «9 ½», «US 10», «EU 42», «UK 8» o el largo del pie («26,5 cm»). Se muestra en los tres sistemas. La talla US depende del sexo (mujer = hombre + 1 ½).' },
        { badge: '≈', name: 'Aproximado', text: 'Las equivalencias entre sistemas varían según la marca, en media talla aproximadamente. Anote también el largo del pie: es la medida más fiable. Solo tallas de adulto.' },
        { badge: 'M', name: 'Talla habitual', text: 'Un campo de texto libre para anotar «M», «10» o «32 × 30». Los contornos (cuello, pecho, cintura, cadera) se muestran en centímetros y pulgadas.' },
      ],
    },
    {
      title: 'Compartir',
      topics: [
        { icons: ['share'], name: 'Compartir', text: 'El botón de compartir, arriba a la derecha, crea un enlace con sus medidas (o las encontradas por la búsqueda) y un mensaje corto, y lo copia. Péguelo en un correo o un mensaje de texto.' },
        { icons: ['addTo'], name: 'Medidas recibidas', text: 'Quien abre el enlace ve las medidas en sus propias unidades e idioma, y puede añadirlas a las suyas.' },
      ],
    },
    {
      title: 'Ajustes',
      icon: 'gear',
      topics: [
        { icons: ['pencil'], name: 'Modificar una categoría', text: 'En Categorías, el + de una categoría añade una medida en ella. Toque la categoría (o su lápiz) para abrir su ficha: su nombre y lo que se mide en ella (alto, ancho, profundidad; interior y exterior para ventanas y puertas…). Añada medidas (longitud, talla de zapato o texto), cámbieles el nombre, reordénelas o quítelas, y luego Guardar. Marque «Medidas de una persona» para pedir Mujer u Hombre. Una categoría que tiene medidas no se puede eliminar.' },
        { icons: ['sortAlpha'], name: 'Orden alfabético', text: 'Las categorías se ordenan de la A a la Z.' },
        { icons: ['grip'], name: 'Orden personalizado', text: 'Arrastre una categoría por su asa para colocarla donde quiera. Este orden se conserva si pasa al orden alfabético y vuelve.' },
        { badge: 'ES', name: 'Idioma', text: 'En Preferencias: francés, inglés o español. En modo automático, el idioma del dispositivo (inglés para los demás idiomas).' },
        { icons: ['download', 'upload'], name: 'Copia de seguridad', text: 'Exporte todo (medidas, categorías, preferencias) a un archivo JSON e impórtelo en otro dispositivo.' },
      ],
    },
    {
      title: 'La aplicación',
      topics: [
        { icons: ['moon', 'sun'], name: 'Modo oscuro o claro', text: 'El botón de luna o sol cambia la visualización. Su elección se recuerda en este dispositivo.' },
        { icons: ['install'], name: 'Instalar', text: 'En Chrome o Edge, elija «Instalar aplicación» (o «Añadir a la pantalla de inicio») para abrirla como una aplicación.' },
        { icons: ['offline'], name: 'Sin conexión', text: 'Una vez abierta, la aplicación funciona incluso sin red, al fondo de la tienda.' },
        { icons: ['lock'], name: 'Sus datos', text: 'Sus medidas se quedan en su dispositivo. Sin cuenta, sin servidor.' },
      ],
    },
  ],
}
