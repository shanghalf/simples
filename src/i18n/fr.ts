import type { Strings } from './en.ts';

// French sets a space before : ; ? ! and inside « ». It is written \u00a0 here (a space that never
// breaks the line), so that no line of the page starts with a lone colon or question mark.

const n = (value: number) => value.toLocaleString('fr');
/** In French 0 and 1 are singular. */
const plural = (count: number, one: string, many: string) => (count > 1 ? many : one);
const records = (count: number) => `${n(count)} ${plural(count, 'observation', 'observations')}`;

/** Used on their own, as headings: "Digestion", "Sommeil". */
const purpose: Strings['purpose'] = {
  digestion: 'digestion',
  sleep: 'sommeil',
  mood: 'stress et humeur',
  immunity: 'immunité',
  respiratory: 'toux et rhume',
  skin: 'peau et plaies',
  pain: 'douleurs et articulations',
  heart: 'cœur et circulation',
  cognition: 'mémoire et concentration',
  urinary: 'vessie et prostate',
  energy: 'énergie et endurance',
  metabolic: 'glycémie et cholestérol',
};

export const fr: Strings = {
  locale: 'fr',
  siteTitle: 'Simples\u00a0: plantes et champignons médicinaux',
  pageTitle: (common, latin) => `${common} (${latin}) | Simples`,

  nav: {
    main: 'Principal',
    allSpecies: 'Toutes les espèces',
    about: 'À propos et sources',
    setLocation: 'Indiquer ma position',
    language: 'Langue',
  },

  footer: {
    disclaimer:
      'Simples est un ouvrage de référence, pas un avis médical. Parlez à un médecin ou à un pharmacien avant d’utiliser une plante ou un champignon comme remède, surtout si vous êtes enceinte ou si vous prenez d’autres médicaments. Ne mangez jamais ce que vous ne savez pas identifier avec certitude.',
    sources:
      'Les observations proches viennent d’iNaturalist, les cartes de répartition de GBIF et les dessins de structures de PubChem.',
    creditsLink: 'Sources et crédits photo',
  },

  notFound: {
    title: 'Cette page n’existe pas',
    body: 'L’adresse est peut-être mal saisie, ou l’espèce a été renommée.',
    link: 'Voir toutes les espèces',
  },

  kind: { plant: 'Plante', mushroom: 'Champignon' },
  tags: { medicine: 'Remède', food: 'Aliment', needsCare: 'Précautions' },

  purpose,
  evidence: {
    trials: {
      short: 'Essais cliniques',
      long: 'Plusieurs essais contrôlés chez l’humain vont dans le même sens.',
    },
    early: {
      short: 'Premiers essais',
      long: 'Des essais chez l’humain existent, mais ils sont petits, peu nombreux ou contradictoires.',
    },
    traditional: {
      short: 'Usage traditionnel',
      long: 'Usage ancien, étayé au mieux par des études en laboratoire ou chez l’animal.',
    },
  },
  continent: {
    europe: 'Europe',
    asia: 'Asie',
    africa: 'Afrique',
    'north-america': 'Amérique du Nord',
    'south-america': 'Amérique du Sud',
    oceania: 'Océanie',
  },
  // These three sets are shown next to a plant or a mushroom, a feminine and a masculine word: they
  // are worded so that nothing has to agree.
  caution: {
    low: 'Bonne tolérance chez la plupart des gens',
    medium: 'À utiliser avec prudence',
    high: 'Demandez d’abord l’avis d’un médecin ou d’un pharmacien',
  },
  risk: {
    deadly: 'Danger mortel',
    toxic: 'Toxique',
    irritant: 'Peut irriter',
    harmless: 'Sans danger',
  },
  foodRating: {
    choice: 'Excellent comestible',
    good: 'Bon comestible',
    minor: 'Comestible, d’intérêt mineur',
  },
  monthLetters: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
  monthNames: [
    'Janvier',
    'Février',
    'Mars',
    'Avril',
    'Mai',
    'Juin',
    'Juillet',
    'Août',
    'Septembre',
    'Octobre',
    'Novembre',
    'Décembre',
  ],

  finder: {
    // « Montrez-moi les plantes et champignons à usage médicinal ou alimentaire, pour la digestion,
    // qui poussent en Europe. »
    label: 'Trouver une espèce',
    lead: 'Montrez-moi les ',
    beforeUse: ' ',
    beforePurpose: ', pour ',
    beforeWhere: ', qui poussent ',
    kindLabel: 'Plantes, champignons ou les deux',
    kindAll: 'plantes et champignons',
    kindPlant: 'plantes',
    kindMushroom: 'champignons',
    useLabel: 'Usage médicinal, alimentaire, ou l’un ou l’autre',
    useAny: 'à usage médicinal ou alimentaire',
    useMedicine: 'à usage médicinal',
    useFood: 'comestibles',
    purposeLabel: 'Besoin de santé',
    purposeAny: 'tous les besoins',
    /** With their article, to follow « pour ». */
    purposes: {
      digestion: 'la digestion',
      sleep: 'le sommeil',
      mood: 'le stress et l’humeur',
      immunity: 'l’immunité',
      respiratory: 'la toux et le rhume',
      skin: 'la peau et les plaies',
      pain: 'les douleurs et les articulations',
      heart: 'le cœur et la circulation',
      cognition: 'la mémoire et la concentration',
      urinary: 'la vessie et la prostate',
      energy: 'l’énergie et l’endurance',
      metabolic: 'la glycémie et le cholestérol',
    },
    whereLabel: 'Où ça pousse',
    anywhere: 'partout',
    nearMe: 'près de chez moi',
    inContinent: (continent) => `en ${continent}`,
    search: 'Chercher par nom, famille ou composé',
    trialsOnly: 'Seulement les usages étayés par des essais cliniques',
    noPlace: 'Indiquez votre position pour voir ce qui a été observé près de chez vous.',
    counting: (radius, place) =>
      `Décompte des observations dans un rayon de ${radius} km autour de ${place}…`,
    countError:
      'iNaturalist ne répond pas\u00a0: les observations proches sont indisponibles et toutes les espèces sont affichées.',
    nearFirst: (radius, place, region) =>
      `D’abord ce qui a été observé à moins de ${radius} km de ${place}, puis à moins de ${region} km.`,
    regionOnly: (radius, place, region) =>
      `Rien de la collection n’a été observé à moins de ${radius} km de ${place}\u00a0: voici ce qui a été observé à moins de ${region} km.`,
    volunteers:
      'Ce sont des observations saisies par des bénévoles sur iNaturalist. Là où peu de gens notent les plantes, une espèce absente de cette liste peut très bien pousser dans votre rue.',
    changeLocation: 'Changer de lieu',
    resultsLabel: 'Résultats',
    count: (shown) => `${shown} ${plural(shown, 'espèce', 'espèces')}`,
    countOf: (shown, total) => `${shown} ${plural(shown, 'espèce', 'espèces')} sur ${total}.`,
    clear: 'Effacer les filtres',
    emptyTitle: 'Rien dans la collection ne correspond à tout cela.',
    emptyNearTitle: (region) => `Rien de tel n’a été observé à moins de ${region} km de chez vous.`,
    emptyHint: 'Assouplissez une partie de la phrase, ou ',
    emptyNearHint:
      'Cela veut dire que personne ne l’a noté sur iNaturalist, pas que cela ne pousse pas ici. Remplacez «\u00a0près de chez moi\u00a0» par un continent, ou ',
    clearInline: 'effacez les filtres',
  },

  plate: {
    photoToCome: 'Photo à venir',
    near: (count, radius) => `${records(count)} à moins de ${radius} km`,
    regionOnly: (count, radius, region) =>
      `Aucune à moins de ${radius} km, ${records(count)} à moins de ${region} km`,
    none: (region) => `Aucune observation à moins de ${region} km`,
  },

  location: {
    title: 'Où cherchez-vous\u00a0?',
    intro:
      'Simples s’en sert pour compter les observations confirmées de chaque espèce autour de vous.',
    current: 'Lieu actuel\u00a0:',
    useDevice: 'Utiliser ma position actuelle',
    locating: 'Recherche de votre position…',
    myPosition: 'Ma position',
    noGeolocation: 'Ce navigateur ne peut pas donner de position. Cherchez plutôt un lieu.',
    denied:
      'L’accès à la position est bloqué pour ce site. Autorisez-le dans le navigateur, ou cherchez plutôt un lieu.',
    notFound: 'Votre position est introuvable. Cherchez plutôt un lieu.',
    searchLabel: 'Ou cherchez une ville ou une région',
    searchPlaceholder: 'Lyon, Hanoï, Montréal',
    search: 'Chercher',
    searching: 'Recherche…',
    searchError: 'La recherche de lieu ne répond pas. Vérifiez votre connexion et recommencez.',
    noResults: 'Aucun lieu de ce nom. Essayez la grande ville la plus proche.',
    radius: 'Rayon de recherche',
    privacy:
      'Votre position est arrondie à 1 km environ, envoyée à iNaturalist pour compter les observations, et conservée uniquement dans ce navigateur.',
    forget: 'Oublier ma position',
    close: 'Fermer',
  },

  gallery: {
    alt: (name, index, total) => `${name}, photo ${index} sur ${total}`,
    photoBy: 'Photo\u00a0:',
    source: 'source',
    show: (index, total) => `Afficher la photo ${index} sur ${total}`,
  },

  months: {
    harvest: 'mois de récolte',
    nearby: (count) =>
      `${n(count)} ${plural(count, 'observation proche', 'observations proches')}`,
  },

  map: {
    dateNotGiven: 'Date non précisée',
    openRecord: 'Ouvrir l’observation sur iNaturalist',
    range: 'Répartition',
  },

  species: {
    family: (kind, family) => `${kind}, famille des ${family}`,
    confusedWith: 'Confusion possible avec',
    and: ' et ',
    howToTell: 'Comment les distinguer',
    partsUsed: 'Parties utilisées',
    whereToLook: 'Où chercher',
    whenToGather: 'Quand récolter',
    onThisPage: 'Sur cette page',
    tocUses: 'Usages',
    tocCompounds: 'Composés',
    tocWhere: 'Où ça pousse',
    tocIdentify: 'Identification',
    tocSafety: 'Précautions',
    tocBuy: 'Où acheter',

    usesTitle: 'À quoi ça sert',
    asMedicine: 'Comme remède',
    asFood: 'Comme aliment',
    howTaken: 'Mode d’emploi\u00a0:',
    partsEaten: 'Parties consommées',
    inKitchen: 'En cuisine',
    notFoodPlant: 'Ne se mange pas. Se prend uniquement sous forme de préparation.',
    notFoodMushroom:
      'Ne se mange pas. Trop coriace ou trop amer\u00a0; se prend uniquement sous forme de préparation.',
    evidenceKey: 'Lire les niveaux de preuve',

    compoundsTitle: 'Ce qu’il y a dedans',
    structureAlt: (name) => `Formule développée\u00a0: ${name}`,
    mixture: 'Mélange, pas de structure unique',
    hazard: 'Danger',
    foundIn: 'Présent dans\u00a0:',
    onPubchem: (name) => `${name} sur PubChem`,

    whereTitle: 'Où ça pousse',
    range: 'Répartition',
    continents: 'Continents',
    nearYou: 'Près de chez vous',
    nearPrompt:
      'Indiquez votre position pour voir sur la carte les observations confirmées autour de vous.',
    nearLoading: (place) => `Recherche d’observations près de ${place}…`,
    nearError:
      'iNaturalist ne répond pas\u00a0: les observations proches sont indisponibles pour le moment. Rechargez la page pour réessayer.',
    nearCountRest: (count, radius, place) =>
      `${plural(count, 'observation confirmée', 'observations confirmées')} à moins de ${radius} km de ${place}.`,
    cultivatedNote:
      'Cette espèce est surtout cultivée, rarement trouvée à l’état sauvage\u00a0: peu d’observations, c’est normal.',
    absentNote:
      'L’absence d’observation ne prouve pas l’absence de l’espèce\u00a0: elle n’a peut-être simplement pas encore été notée. Essayez un rayon plus large.',
    dotsNote: (shown) =>
      `Les points sont les ${shown} observations les plus récentes dont la position est publique. Elles montrent où l’espèce a été vue, pas où vous avez le droit de cueillir\u00a0: vérifiez d’abord l’accès au terrain et les règles locales.`,
    changeLocationRadius: 'Changer de lieu ou de rayon',
    mapView: 'Vue de la carte',
    worldRange: 'Répartition mondiale',
    nearMe: 'Près de chez moi',
    captionNear:
      'Points\u00a0: observations iNaturalist confirmées à l’intérieur du cercle en pointillés. Sélectionnez-en une pour voir sa date et son lieu.',
    captionWorld:
      'Cases du violet au jaune\u00a0: densité des observations détenues par GBIF, le jaune étant le maximum.',
    season: 'Saison',
    southern: ', décalée de six mois pour l’hémisphère sud',
    legendHarvest: 'Mois de récolte habituels',
    legendRecords: 'Observations près de chez vous, par mois',

    identifyTitle: 'Comment reconnaître l’espèce',
    keyFeatures: 'Caractères clés',
    lookalikes: 'Confusions possibles',
    noLookalikes:
      'Aucune confusion qui mérite un avertissement. Vérifiez tout de même chaque caractère indiqué ici avant de l’utiliser.',

    safetyTitle: 'Avant de l’utiliser',
    avoid: 'À éviter',
    noAvoid: 'Aucun groupe particulier connu. Commencez par une petite quantité.',
    interactions: 'Interactions avec les médicaments',
    noInteractions: 'Aucune bien documentée.',

    buyTitle: 'Où acheter',
    soldAs: 'Forme vendue',
    searchShop: 'Chercher dans une boutique',
    freshNote: 'Primeurs, marchés et épiceries asiatiques, en saison',
    buyNote:
      'Ces liens ouvrent une recherche dans chaque boutique, pas un produit que nous avons vérifié. Préférez les vendeurs qui indiquent le nom latin, la partie de la plante et le lieu de culture.',

    moreTitle: 'Pour en savoir plus',
    onWikipedia: (latin) => `${latin} sur Wikipédia (en anglais)`,
    onInat: 'Photos et observations sur iNaturalist',
    onGbif: 'Taxonomie et répartition sur GBIF',

    missingTitle: 'Aucune espèce à cette adresse',
    missingBody: 'Elle a peut-être été renommée.',
  },
};
