// French texts. Write a plain space before : ; ? ! » and after «: the app
// turns it into a no-break space. In French, 0 and 1 are singular.
const s = (n, one, other) => (n < 2 ? one : other)

export default {
  // Toolbar, footer, tabs
  'nav.toolbar': 'Barre d’outils',
  'nav.new': 'Nouvelle mesure',
  'nav.mine': 'Mes mesures',
  'nav.light': 'Passer au mode clair',
  'nav.dark': 'Passer au mode sombre',
  'nav.help': 'Aide',
  'nav.about': 'À propos',
  'nav.info': 'Informations',
  'nav.settings': 'Réglages',
  'nav.share': 'Partager mes mesures',
  'nav.reply': 'Renvoyer ces mesures',
  'settings.categories': 'Catégories',
  'settings.prefs': 'Préférences',
  'settings.backup': 'Sauvegarde',

  // Common
  'common.add': 'Ajouter',
  'common.cancel': 'Annuler',
  'common.close': 'Fermer',
  'common.delete': 'Supprimer',
  'common.up': 'Monter',
  'common.down': 'Descendre',

  // Default categories and what they measure
  'dcat.furniture': 'Meubles',
  'dcat.windows': 'Fenêtres',
  'dcat.doors': 'Portes',
  'dcat.rooms': 'Pièces',
  'dcat.appliances': 'Électroménagers',
  'dcat.beds': 'Lits et matelas',
  'dcat.rugs': 'Tapis et rideaux',
  'dcat.frames': 'Cadres et miroirs',
  'dcat.shoes': 'Chaussures',
  'dcat.clothes': 'Vêtements',
  'dcat.accessories': 'Accessoires',
  'dprop.height': 'Hauteur',
  'dprop.width': 'Largeur',
  'dprop.depth': 'Profondeur',
  'dprop.inHeight': 'Hauteur intérieure',
  'dprop.inWidth': 'Largeur intérieure',
  'dprop.outHeight': 'Hauteur extérieure',
  'dprop.outWidth': 'Largeur extérieure',
  'dprop.length': 'Longueur',
  'dprop.ceiling': 'Hauteur sous plafond',
  'dprop.shoeSize': 'Pointure',
  'dprop.footLength': 'Longueur du pied',
  'dprop.footWidth': 'Largeur du pied',
  'dprop.usualSize': 'Taille habituelle',
  'dprop.neck': 'Tour de cou',
  'dprop.chest': 'Tour de poitrine',
  'dprop.waist': 'Tour de taille',
  'dprop.hips': 'Tour de hanches',
  'dprop.sleeve': 'Longueur de manche',
  'dprop.inseam': 'Entrejambe',
  'dprop.head': 'Tour de tête',
  'dprop.wrist': 'Tour de poignet',
  'dprop.finger': 'Tour de doigt',

  // Kinds of property
  'kind.length': 'Longueur',
  'kind.shoe': 'Pointure',
  'kind.text': 'Texte',

  // Units
  'unit.label.cm': 'Centimètres (cm)',
  'unit.label.m': 'Mètres (m)',
  'unit.label.mm': 'Millimètres (mm)',
  'unit.label.po': 'Pouces (po)',
  'unit.label.pi': 'Pieds et pouces (pi po)',
  'unit.in': 'po',
  'unit.ft': () => 'pi',

  // Sexes and shoe sizes
  'sex.f': 'Femme',
  'sex.h': 'Homme',
  'sexShort.f': 'F',
  'sexShort.h': 'H',
  'shoe.na': 'Amérique du Nord (US)',
  'shoe.eu': 'Europe (EU)',
  'shoe.uk': 'Royaume-Uni (UK)',
  'shoe.err.length': 'Longueur non reconnue.',
  'shoe.err.foot': 'Longueur de pied peu probable.',
  'shoe.err.word': '« {word} » n’est pas compris.',
  'shoe.err.size': 'Pointure non reconnue.',
  'shoe.err.sex': 'Pour une pointure US, choisissez Femme ou Homme.',
  'shoe.err.adult': 'Pointure hors des tailles adultes.',
  'shoe.placeholder': 'ex. {sys} 9, EU 42, 26,5 cm',
  'shoe.placeholderEu': 'ex. 42, US 9, 26,5 cm',
  'shoe.bare': 'Un nombre seul : pointure {sys} (EU à partir de 30).',

  // Length field
  'len.placeholder': 'ex. 120, 1,2 m, 47 po, 3\' 11"',
  'len.error': 'Mesure non reconnue. Ex. : 120 cm, 1,2 m, 47 1/2 po, 3 pi 11 po.',
  'len.bare': 'Un nombre seul est en {unit}.',

  // My measures
  'list.search': 'Rechercher une mesure…',
  'list.filter': 'Filtrer par catégorie',
  'list.all': 'Toutes',
  'list.emptyTitle': 'Aucune mesure pour l’instant',
  'list.emptyText':
    'Mesurez vos fenêtres, portes, meubles ou pièces, notez vos pointures et tailles, et gardez tout sous la main au magasin.',
  'list.add': 'Ajouter une mesure',
  'list.chooseCat': 'Choisissez une catégorie pour avoir les bonnes mesures à prendre :',
  'list.noMatch': 'Aucune mesure ne correspond à « {q} ».',
  'list.addIn': 'Ajouter dans {name}',
  'list.addInAria': 'Ajouter une mesure dans {name}',
  'list.edit': 'Modifier {name}',
  'list.summary': ({ n }) => s(n, `${n} mesure`, `${n} mesures`),
  'list.summaryOf': ({ n, total }) => `${s(n, `${n} mesure`, `${n} mesures`)} sur ${total}`,

  // Measure dialog
  'dlg.new': 'Nouvelle mesure',
  'dlg.edit': 'Modifier la mesure',
  'dlg.name': 'Nom',
  'dlg.namePh': 'ex. Fenêtre de la cuisine',
  'dlg.namePhPerson': 'ex. Marie',
  'dlg.category': 'Catégorie',
  'dlg.for': 'Pour',
  'dlg.unspecified': 'Non précisé',
  'dlg.measures': 'Mesures',
  'dlg.textPh': 'ex. M, 10, 32 × 30',
  'dlg.noProps': 'Cette catégorie n’a rien à mesurer. Ajoutez des mesures (hauteur, largeur…) dans Réglages, Catégories.',
  'dlg.note': 'Note',
  'dlg.notePh': 'ex. Mesuré sans le cadrage',
  'dlg.save': 'Enregistrer',
  'dlg.confirmDelete': 'Supprimer « {name} » ?',

  // Settings: categories
  'cat.order': 'Ordre des catégories',
  'cat.alpha': 'Alphabétique',
  'cat.custom': 'Personnalisé',
  'cat.dragHint': 'Faites glisser les catégories par la poignée ⠿ pour les placer dans l’ordre voulu.',
  'cat.move': 'Déplacer « {name} »',
  'cat.moveAria': 'Déplacer « {name} » (flèches haut et bas)',
  'cat.name': 'Nom de la catégorie',
  'cat.count': ({ n }) => s(n, `${n} mesure`, `${n} mesures`),
  'cat.props': 'Ce qu’on mesure dans « {name} »',
  'cat.cantDelete': 'Impossible : cette catégorie contient des mesures',
  'cat.deleteAria': 'Supprimer « {name} »',
  'cat.confirmDelete': 'Supprimer la catégorie « {name} » ?',
  'cat.person': 'Mesures d’une personne (femme ou homme)',
  'cat.toMeasure': 'À mesurer',
  'cat.propName': 'Nom de la mesure {n}',
  'cat.removeProp': 'Retirer « {name} »',
  'cat.confirmRemoveProp': ({ name, n }) =>
    n
      ? `Ne plus mesurer « ${name} » ? Cette valeur sera effacée de ${s(n, `${n} mesure`, `${n} mesures`)}.`
      : `Ne plus mesurer « ${name} » ?`,
  'cat.noProps': 'Rien à mesurer pour l’instant.',
  'cat.newPropPh': 'ex. Hauteur du dossier',
  'cat.newPropAria': 'Nouvelle mesure à prendre',
  'cat.kind': 'Type de mesure',
  'cat.edit': 'Modifier la catégorie',
  'cat.editAria': 'Modifier « {name} »',
  'cat.newTitle': 'Nouvelle catégorie',
  'cat.addProp': 'Ajouter une mesure à prendre',
  'cat.nothing': 'Rien à mesurer',
  'cat.err.name': 'Donnez un nom à la catégorie.',
  'cat.err.exists': 'La catégorie « {name} » existe déjà.',
  'cat.err.propDup': '« {name} » est en double.',
  'cat.losses': ({ n }) => `Des valeurs seront effacées dans ${s(n, `${n} mesure`, `${n} mesures`)}. Continuer ?`,
  'cat.new': 'Nouvelle catégorie',

  // Settings: preferences
  'prefs.language': 'Langue',
  'prefs.languageAuto': 'Automatique ({name})',
  'prefs.languageHint': 'Les noms des catégories d’origine suivent la langue, sauf si vous les avez renommées.',
  'prefs.display': 'Affichage',
  'prefs.unit': 'Unité principale',
  'prefs.also': 'Afficher aussi',
  'prefs.none': 'Rien d’autre',
  'prefs.example': 'Exemple :',
  'prefs.shoes': 'Pointures',
  'prefs.shoesFirst': 'Afficher d’abord les pointures',
  'prefs.shoesExample': 'Exemple (homme) :',
  'prefs.shoesHint':
    'Une pointure tapée sans système est dans celui-ci (un nombre de 30 ou plus est européen). Les pointures américaines diffèrent pour femme et homme; l’équivalence entre systèmes est approximative, à une demi-pointure près.',
  'prefs.input': 'Saisie',
  'prefs.inputUnit': 'Un nombre tapé sans unité est en',
  'prefs.inputHint':
    'Vous pouvez toujours préciser l’unité : « 1,2 m », « 120 cm », « 47 1/2 po », « 47 ½" », « 3 pi 11 po », « 3\' 11" ». Les mesures sont gardées en centimètres.',

  // Settings: backup
  'backup.export': 'Exporter',
  'backup.exportHint':
    'Enregistre vos mesures, vos catégories (avec ce qu’on y mesure) et vos préférences dans un fichier JSON. Utile comme sauvegarde, ou pour tout copier sur un autre appareil. Les longueurs y sont en centimètres.',
  'backup.import': 'Importer',
  'backup.importHint': 'Remplace vos mesures, vos catégories et vos préférences par celles d’un fichier exporté.',
  'backup.importBtn': 'Importer un fichier…',
  'backup.exported': ({ m, c }) => `Exporté : ${s(m, `${m} mesure`, `${m} mesures`)} et ${c} catégories.`,
  'backup.badJson': 'Ce fichier n’est pas un fichier JSON valide.',
  'backup.confirm': ({ cur, n }) =>
    `Remplacer vos ${s(cur, `${cur} mesure`, `${cur} mesures`)} et vos catégories par celles du fichier (${s(n, `${n} mesure`, `${n} mesures`)}) ?`,
  'backup.imported': ({ m, c }) => `Importé : ${s(m, `${m} mesure`, `${m} mesures`)} et ${c} catégories.`,
  'backup.wrongFile': 'Ce fichier n’est pas une sauvegarde Grandeur.',

  // Sharing
  'share.title': 'Mesures',
  'share.messageLabel': 'Message (facultatif)',
  'share.placeholder': 'Ex. : Les mesures du salon, pour le divan.',
  'share.copy': 'Copier le lien',
  'share.failed': 'Impossible de créer le lien dans ce navigateur.',
  'share.copied': 'Lien copié dans le presse-papiers. Collez-le dans un message.',
  'share.copyThis': 'Copiez ce lien et envoyez-le :',
  'share.linkAria': 'Lien de partage',
  'share.send': 'Envoyer…',

  // Received measures
  'shared.title': 'Mesures partagées',
  'shared.intro': 'Elles sont affichées dans vos unités. Ajoutez-les à vos mesures pour les garder.',
  'shared.bad': 'Ce lien de mesures est incomplet ou endommagé.',
  'shared.back': 'Retour à mes mesures',
  'shared.message': 'Message',
  'shared.none': 'Ce partage ne contient aucune mesure.',
  'shared.mine': 'déjà dans mes mesures',
  'shared.addAll': 'Ajouter à mes mesures',
  'shared.added': ({ a, k }) =>
    `${s(a, `${a} mesure ajoutée`, `${a} mesures ajoutées`)}${k ? `, ${s(k, `${k} déjà présente`, `${k} déjà présentes`)}` : ''}.`,

  // About
  'about.tagline': 'Vos mesures sous la main quand vous magasinez : meubles, fenêtres, portes, pièces, pointures…',
  'about.credits': 'Crédits',
  'about.madeBy': 'Conçue par',
  'about.claudeBefore': 'Programmée avec l’aide de',
  'about.claudeAfter': ', l’IA d’Anthropic, au moyen de',
  'about.builtWith': 'Construite avec',
  'about.and': 'et',
  'about.icons': 'Icônes inspirées de',
  'about.privacy': 'Confidentialité',
  'about.privacyText':
    'Vos mesures et vos catégories restent dans votre navigateur, sur cet appareil. Il n’y a ni compte ni serveur. Un lien de partage contient les mesures elles-mêmes : seules les personnes à qui vous l’envoyez peuvent les voir.',

  // Help
  help: [
    {
      title: 'Mes mesures',
      icon: 'ruler',
      topics: [
        { icons: ['ruler'], name: 'Mes mesures', text: 'La règle en haut de l’écran ramène à vos mesures, classées par catégorie.' },
        { icons: ['add'], name: 'Nouvelle mesure', text: 'Le + en haut à gauche ouvre une fiche : un nom, une catégorie, puis les mesures à prendre pour cette catégorie. Le + à côté d’une catégorie ajoute directement dedans.' },
        { icons: ['pencil'], name: 'Modifier', text: 'Le crayon rouvre la fiche pour corriger une mesure, changer de catégorie ou la supprimer.' },
        { icons: ['filter'], name: 'Filtrer', text: 'Sous la recherche, touchez une catégorie pour ne voir qu’elle ; « Toutes » les remet. Le nombre indique ses mesures. Le partage envoie ce qui est affiché.' },
        { icons: ['search'], name: 'Rechercher', text: 'Cherche dans les noms, les notes et les catégories, sans tenir compte des accents ni des majuscules.' },
      ],
    },
    {
      title: 'Les unités',
      topics: [
        { badge: 'cm', name: 'Gardées en centimètres', text: 'Les mesures sont gardées en centimètres et affichées dans vos unités (Réglages, Préférences). Changer d’unité ne perd rien.' },
        { badge: 'm po', name: 'Écrire une mesure', text: 'Écrivez comme vous parlez : « 120 », « 1,2 m », « 1 m 20 », « 45 mm », « 47 1/2 po », « 47 ½" », « 3 pi 11 po », « 3\' 11" ». Sous le champ, la mesure comprise s’affiche aussitôt.' },
        { badge: '123', name: 'Un nombre seul', text: 'Un nombre sans unité est dans l’unité de saisie choisie (centimètres au départ). Après des mètres, il compte en centimètres; après des pieds, en pouces.' },
      ],
    },
    {
      title: 'Pointures et tailles',
      topics: [
        { badge: 'F H', name: 'Pour une personne', text: 'Chaussures, Vêtements et Accessoires sont faits pour une personne : donnez son nom, puis choisissez Femme ou Homme.' },
        { badge: 'US', name: 'Pointure', text: 'Écrivez « 9 », « 9 ½ », « US 10 », « EU 42 », « UK 8 » ou la longueur du pied (« 26,5 cm »). Elle s’affiche dans les trois systèmes. La pointure américaine dépend du sexe (femme = homme + 1 ½).' },
        { badge: '≈', name: 'Approximatif', text: 'Les équivalences entre systèmes varient d’une marque à l’autre, d’environ une demi-pointure. Notez aussi la longueur du pied : c’est la mesure la plus fiable. Pointures d’adultes seulement.' },
        { badge: 'M', name: 'Taille habituelle', text: 'Un champ de texte libre pour noter « M », « 10 » ou « 32 × 30 ». Les tours (cou, poitrine, taille, hanches) s’affichent en centimètres et en pouces.' },
      ],
    },
    {
      title: 'Partager',
      topics: [
        { icons: ['share'], name: 'Partager', text: 'Le bouton de partage, en haut à droite, crée un lien avec vos mesures (ou celles trouvées par la recherche) et un court message, puis le copie. Collez-le dans un courriel ou un texto.' },
        { icons: ['addTo'], name: 'Mesures reçues', text: 'La personne qui ouvre le lien voit les mesures dans ses propres unités et sa langue, et peut les ajouter aux siennes.' },
      ],
    },
    {
      title: 'Réglages',
      icon: 'gear',
      topics: [
        { icons: ['pencil'], name: 'Modifier une catégorie', text: 'Dans Catégories, le + d’une catégorie y ajoute une mesure. Touchez la catégorie (ou son crayon) pour ouvrir sa fiche : son nom et ce qu’on y mesure (hauteur, largeur, profondeur; intérieur et extérieur pour les fenêtres et portes…). Ajoutez des mesures (longueur, pointure ou texte), renommez-les, changez leur ordre ou retirez-les, puis Enregistrer. Cochez « Mesures d’une personne » pour demander Femme ou Homme. Une catégorie qui contient des mesures ne peut pas être supprimée.' },
        { icons: ['sortAlpha'], name: 'Ordre alphabétique', text: 'Les catégories sont classées de A à Z.' },
        { icons: ['grip'], name: 'Ordre personnalisé', text: 'Faites glisser une catégorie par sa poignée pour la placer où vous voulez. Cet ordre est conservé si vous passez en ordre alphabétique puis revenez.' },
        { badge: 'FR', name: 'Langue', text: 'Dans Préférences : français, anglais ou espagnol. En mode automatique, la langue de l’appareil (l’anglais pour les autres langues).' },
        { icons: ['download', 'upload'], name: 'Sauvegarde', text: 'Exportez tout (mesures, catégories, préférences) dans un fichier JSON, et importez-le sur un autre appareil.' },
      ],
    },
    {
      title: 'L’application',
      topics: [
        { icons: ['moon', 'sun'], name: 'Mode sombre ou clair', text: 'Le bouton lune ou soleil change l’affichage. Votre choix est retenu sur cet appareil.' },
        { icons: ['install'], name: 'Installer', text: 'Dans Chrome ou Edge, choisissez « Installer l’application » (ou « Ajouter à l’écran d’accueil ») pour l’ouvrir comme une application.' },
        { icons: ['offline'], name: 'Sans connexion', text: 'Une fois ouverte, l’application fonctionne même sans réseau, au fond du magasin.' },
        { icons: ['lock'], name: 'Vos données', text: 'Vos mesures restent sur votre appareil. Pas de compte, pas de serveur.' },
      ],
    },
  ],
}
