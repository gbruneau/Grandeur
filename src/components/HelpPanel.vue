<script setup>
import AppIcon from '@/components/AppIcon.vue'

// Each topic shows the icons of the buttons it explains.
const SECTIONS = [
  {
    title: 'Mes mesures',
    icon: 'ruler',
    topics: [
      { icons: ['ruler'], name: 'Mes mesures', text: 'La règle en haut de l’écran ramène à vos mesures, classées par catégorie.' },
      { icons: ['add'], name: 'Nouvelle mesure', text: 'Le + en haut à gauche ouvre une fiche : un nom, une catégorie, puis les mesures à prendre pour cette catégorie. Le + à côté d’une catégorie ajoute directement dedans.' },
      { icons: ['pencil'], name: 'Modifier', text: 'Le crayon rouvre la fiche pour corriger une mesure, changer de catégorie ou la supprimer.' },
      { icons: ['search'], name: 'Rechercher', text: 'Cherche dans les noms, les notes et les catégories, sans tenir compte des accents ni des majuscules.' },
    ],
  },
  {
    title: 'Les unités',
    topics: [
      { badge: 'cm', name: 'Gardées en centimètres', text: 'Les mesures sont gardées en centimètres et affichées dans vos unités (Réglages, Unités). Changer d’unité ne perd rien.' },
      { badge: 'm po', name: 'Écrire une mesure', text: 'Écrivez comme vous parlez : « 120 », « 1,2 m », « 1 m 20 », « 45 mm », « 47 1/2 po », « 47 ½" », « 3 pi 11 po », « 3\' 11" ». Sous le champ, la mesure comprise s’affiche aussitôt.' },
      { badge: '123', name: 'Un nombre seul', text: 'Un nombre sans unité est dans l’unité de saisie choisie (centimètres au départ). Après des mètres, il compte en centimètres; après des pieds, en pouces.' },
    ],
  },
  {
    title: 'Pointures et tailles',
    topics: [
      { badge: 'F H', name: 'Pour une personne', text: 'Chaussures, Vêtements et Accessoires sont faits pour une personne : donnez son nom, puis choisissez Femme ou Homme.' },
      { badge: 'US', name: 'Pointure', text: 'Écrivez « 9 », « 9 ½ », « US 10 », « EU 42 », « UK 8 » ou la longueur du pied (« 26,5 cm »). Elle s’affiche dans les trois systèmes. La pointure américaine dépend du sexe (femme = homme + 1 ½).' },
      { badge: '≈', name: 'Approximatif', text: 'Les équivalences entre systèmes varient d’une marque à l’autre, d’environ une demi-pointure. Notez aussi la longueur du pied : c’est la mesure la plus fiable. Pointures d’adultes seulement.' },
      { badge: 'M', name: 'Taille habituelle', text: 'Un champ de texte libre pour noter « M », « 10 » ou « 32 × 30 ». Les tours (cou, poitrine, taille, hanches) se mesurent en centimètres ou en pouces.' },
    ],
  },
  {
    title: 'Partager',
    topics: [
      { icons: ['share'], name: 'Partager', text: 'Le bouton de partage, en haut à droite, crée un lien avec vos mesures (ou celles trouvées par la recherche) et un court message, puis le copie. Collez-le dans un courriel ou un texto.' },
      { icons: ['addTo'], name: 'Mesures reçues', text: 'La personne qui ouvre le lien voit les mesures dans ses propres unités, et peut les ajouter aux siennes.' },
    ],
  },
  {
    title: 'Réglages',
    icon: 'gear',
    topics: [
      { icons: ['ruler'], name: 'Ce qu’on mesure', text: 'Dans Catégories, la règle d’une catégorie montre ce qu’on y mesure : hauteur, largeur, profondeur; intérieur et extérieur pour les fenêtres et les portes… Ajoutez-en (longueur, pointure ou texte), renommez, réordonnez ou retirez-les. Cochez « Mesures d’une personne » pour demander Femme ou Homme.' },
      { icons: ['sortAlpha'], name: 'Ordre alphabétique', text: 'Les catégories sont classées de A à Z.' },
      { icons: ['grip'], name: 'Ordre personnalisé', text: 'Faites glisser une catégorie par sa poignée pour la placer où vous voulez. Cet ordre est conservé si vous passez en ordre alphabétique puis revenez.' },
      { icons: ['download', 'upload'], name: 'Sauvegarde', text: 'Exportez tout (mesures, catégories, unités) dans un fichier JSON, et importez-le sur un autre appareil.' },
    ],
  },
  {
    title: 'L’application',
    topics: [
      { icons: ['moon', 'sun'], name: 'Mode sombre ou clair', text: 'Le bouton lune ou soleil change l’affichage. Votre choix est retenu sur cet appareil.' },
      { icons: ['install'], name: 'Installer', text: 'Dans Chrome ou Edge, choisissez « Installer l’application » (ou « Ajouter à l’écran d’accueil ») pour l’ouvrir comme une application.' },
      { icons: ['offline'], name: 'Sans connexion', text: 'Une fois ouverte, l’application fonctionne même sans réseau, au fond du magasin.' },
      { icons: ['lock'], name: 'Vos données', text: 'Vos mesures restent sur votre appareil. Pas de compte, pas de serveur.' },
    ],
  },
]
</script>

<template>
  <div class="help">
    <section v-for="section in SECTIONS" :key="section.title" class="card">
      <h2 class="with-icon">
        <AppIcon v-if="section.icon" :name="section.icon" :size="20" />
        {{ section.title }}
      </h2>
      <dl>
        <div v-for="topic in section.topics" :key="topic.name" class="topic">
          <dt>
            <span class="icons" aria-hidden="true">
              <span v-if="topic.badge" class="badge">{{ topic.badge }}</span>
              <AppIcon v-for="i in topic.icons" :key="i" :name="i" :size="20" />
            </span>
            {{ topic.name }}
          </dt>
          <dd>{{ topic.text }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.help {
  display: grid;
  gap: 1rem;
}
h2 {
  color: var(--text);
}
h2 :deep(svg) {
  color: var(--accent);
}
dl {
  margin: 0;
}
.topic + .topic {
  margin-top: 0.85rem;
}
dt {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
}
.icons {
  display: inline-flex;
  justify-content: center;
  gap: 0.15rem;
  min-width: 2.75rem;
  padding: 0.3rem 0.4rem;
  border-radius: 8px;
  background: color-mix(in srgb, var(--accent) 12%, var(--surface));
  color: var(--accent);
}
.badge {
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 20px;
}
dd {
  margin: 0.2rem 0 0 3.35rem;
  color: var(--muted);
  font-size: 0.92rem;
}
</style>
