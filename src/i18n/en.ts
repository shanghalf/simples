import {
  cautionLabels,
  continentLabels,
  evidenceLabels,
  foodRatingLabels,
  monthLetters,
  monthNames,
  purposeLabels,
  riskLabels,
} from '../data/labels.ts';
import type { Continent, Evidence, Kind, Lookalike, Purpose, Safety } from '../data/types.ts';

const n = (value: number) => value.toLocaleString('en');
const records = (count: number) => `${n(count)} ${count === 1 ? 'record' : 'records'}`;

/** Every piece of interface text. vi.ts and fr.ts must provide the same keys. */
export const en = {
  locale: 'en',
  siteTitle: 'Simples: medicinal plants and mushrooms',
  pageTitle: (common: string, latin: string) => `${common} (${latin}) | Simples`,

  nav: {
    main: 'Main',
    allSpecies: 'All species',
    about: 'About and sources',
    setLocation: 'Set my location',
    language: 'Language',
  },

  footer: {
    disclaimer:
      'Simples is a reference, not medical advice. Talk to a doctor or pharmacist before using any plant or mushroom as medicine, especially if you are pregnant or take other medicines. Never eat anything you cannot identify with certainty.',
    sources:
      'Nearby records come from iNaturalist, range maps from GBIF, and structure drawings from PubChem.',
    creditsLink: 'Sources and photo credits',
  },

  notFound: {
    title: 'This page does not exist',
    body: 'The address may be mistyped, or the species may have been renamed.',
    link: 'See all species',
  },

  kind: { plant: 'Plant', mushroom: 'Mushroom' } as Record<Kind, string>,
  tags: { medicine: 'Medicine', food: 'Food', needsCare: 'Needs care' },

  purpose: purposeLabels as Record<Purpose, string>,
  evidence: {
    trials: { short: evidenceLabels.trials.short, long: evidenceLabels.trials.long },
    early: { short: evidenceLabels.early.short, long: evidenceLabels.early.long },
    traditional: {
      short: evidenceLabels.traditional.short,
      long: evidenceLabels.traditional.long,
    },
  } as Record<Evidence, { short: string; long: string }>,
  continent: continentLabels as Record<Continent, string>,
  caution: cautionLabels as Record<Safety['caution'], string>,
  risk: riskLabels as Record<Lookalike['risk'], string>,
  foodRating: foodRatingLabels as Record<'choice' | 'good' | 'minor', string>,
  monthLetters,
  monthNames,

  finder: {
    /** The four connecting pieces carry their own spaces and punctuation. */
    label: 'Find a species',
    lead: 'Show me ',
    beforeUse: ' that are ',
    beforePurpose: ' and help with ',
    beforeWhere: ', growing ',
    kindLabel: 'Plants, mushrooms or both',
    kindAll: 'plants and mushrooms',
    kindPlant: 'plants',
    kindMushroom: 'mushrooms',
    useLabel: 'Used as medicine, as food, or either',
    useAny: 'medicinal or edible',
    useMedicine: 'medicinal',
    useFood: 'edible',
    purposeLabel: 'Health need',
    purposeAny: 'any need',
    /** The needs as they read inside the sentence. French gives them an article ("la digestion"). */
    purposes: purposeLabels as Record<Purpose, string>,
    whereLabel: 'Where it grows',
    anywhere: 'anywhere',
    nearMe: 'near me',
    inContinent: (continent: string) => `in ${continent}`,
    search: 'Search by name, family or compound',
    trialsOnly: 'Only uses backed by human trials',
    noPlace: 'Set your location to see what has been recorded near you.',
    counting: (radius: number, place: string) =>
      `Counting records within ${radius} km of ${place}…`,
    countError:
      'iNaturalist is not answering, so nearby records are unavailable and every species is shown.',
    nearFirst: (radius: number, place: string, region: number) =>
      `Recorded within ${radius} km of ${place} first, then within ${region} km.`,
    regionOnly: (radius: number, place: string, region: number) =>
      `Nothing in the collection has been recorded within ${radius} km of ${place}, so this is what has been recorded within ${region} km.`,
    volunteers:
      'These are sightings that volunteers logged on iNaturalist. Where few people log plants, a species missing from this list may still grow on your street.',
    changeLocation: 'Change location',
    resultsLabel: 'Results',
    count: (shown: number) => `${shown} species`,
    countOf: (shown: number, total: number) => `${shown} species of ${total}.`,
    clear: 'Clear filters',
    emptyTitle: 'Nothing in the collection matches all of that.',
    emptyNearTitle: (region: number) =>
      `Nothing matching that has been recorded within ${region} km of you.`,
    emptyHint: 'Loosen one part of the sentence, or ',
    emptyNearHint:
      'That means nobody has logged it on iNaturalist, not that it does not grow there. Switch “near me” to a continent, or ',
    clearInline: 'clear the filters',
  },

  plate: {
    photoToCome: 'Photo to come',
    near: (count: number, radius: number) => `${records(count)} within ${radius} km`,
    regionOnly: (count: number, radius: number, region: number) =>
      `None within ${radius} km, ${records(count)} within ${region} km`,
    none: (region: number) => `No records within ${region} km`,
  },

  location: {
    title: 'Where are you looking?',
    intro: 'Simples uses this to count confirmed records of each species around you.',
    current: 'Current place:',
    useDevice: 'Use my current position',
    locating: 'Finding your position…',
    myPosition: 'My position',
    noGeolocation: 'This browser cannot share a position. Search for a place instead.',
    denied:
      'Location access is blocked for this site. Allow it in the browser, or search for a place instead.',
    notFound: 'Your position could not be found. Search for a place instead.',
    searchLabel: 'Or search for a town or region',
    searchPlaceholder: 'Lyon, Asheville, Kyoto',
    search: 'Search',
    searching: 'Searching…',
    searchError: 'Place search is not answering. Check your connection and search again.',
    noResults: 'No place by that name. Try the nearest larger town.',
    radius: 'Search radius',
    privacy:
      'Your position is rounded to about 1 km, sent to iNaturalist to count records, and kept only in this browser.',
    forget: 'Forget my location',
    close: 'Close',
  },

  gallery: {
    alt: (name: string, index: number, total: number) => `${name}, photo ${index} of ${total}`,
    photoBy: 'Photo:',
    source: 'source',
    show: (index: number, total: number) => `Show photo ${index} of ${total}`,
  },

  months: {
    harvest: 'harvest month',
    nearby: (count: number) => `${n(count)} nearby ${count === 1 ? 'record' : 'records'}`,
  },

  map: {
    dateNotGiven: 'Date not given',
    openRecord: 'Open the record on iNaturalist',
    range: 'Range',
  },

  species: {
    family: (kind: string, family: string) => `${kind}, family ${family}`,
    confusedWith: 'Can be confused with',
    and: ' and ',
    howToTell: 'How to tell them apart',
    partsUsed: 'Parts used',
    whereToLook: 'Where to look',
    whenToGather: 'When to gather',
    onThisPage: 'On this page',
    tocUses: 'Uses',
    tocCompounds: 'Compounds',
    tocWhere: 'Where it grows',
    tocIdentify: 'Identification',
    tocSafety: 'Safety',
    tocBuy: 'Where to buy',

    usesTitle: 'What it is used for',
    asMedicine: 'As medicine',
    asFood: 'As food',
    howTaken: 'How it is taken:',
    partsEaten: 'Parts eaten',
    inKitchen: 'In the kitchen',
    notFoodPlant: 'Not eaten as food. Taken only as a preparation.',
    notFoodMushroom: 'Not eaten as food. Too tough or bitter; taken only as a preparation.',
    evidenceKey: 'Reading the evidence marks',

    compoundsTitle: 'What is in it',
    structureAlt: (name: string) => `Structural formula of ${name}`,
    mixture: 'Mixture, no single structure',
    hazard: 'Hazard',
    foundIn: 'Found in:',
    onPubchem: (name: string) => `${name} on PubChem`,

    whereTitle: 'Where it grows',
    range: 'Range',
    continents: 'Continents',
    nearYou: 'Near you',
    nearPrompt: 'Set your location to see confirmed records around you on the map.',
    nearLoading: (place: string) => `Looking for records near ${place}…`,
    nearError:
      'iNaturalist is not answering, so nearby records are unavailable right now. Reload the page to try again.',
    nearCountRest: (count: number, radius: number, place: string) =>
      `confirmed ${count === 1 ? 'record' : 'records'} within ${radius} km of ${place}.`,
    cultivatedNote:
      'This species is mostly grown rather than found wild, so few records is normal.',
    absentNote:
      'No records does not prove it is absent: it may simply not have been logged yet. Try a wider radius.',
    dotsNote: (shown: number) =>
      `The dots are the ${shown} most recent with a public position. Records show where it has been seen, not where you may pick: check land access and local rules first.`,
    changeLocationRadius: 'Change location or radius',
    mapView: 'Map view',
    worldRange: 'World range',
    nearMe: 'Near me',
    captionNear:
      'Dots: confirmed iNaturalist records inside the dashed circle. Select one for its date and place.',
    captionWorld:
      'Purple to yellow cells: density of records held by GBIF, yellow being the most.',
    season: 'Season',
    southern: ', shifted six months for the southern hemisphere',
    legendHarvest: 'Usual harvest months',
    legendRecords: 'Records near you by month',

    identifyTitle: 'How to recognise it',
    keyFeatures: 'Key features',
    lookalikes: 'Lookalikes',
    noLookalikes:
      'No lookalike worth a warning. Still, check every feature listed here before you use it.',

    safetyTitle: 'Before you use it',
    avoid: 'Avoid',
    noAvoid: 'No specific groups known. Start with a small amount.',
    interactions: 'Medicine interactions',
    noInteractions: 'None well documented.',

    buyTitle: 'Where to buy',
    soldAs: 'Sold as',
    searchShop: 'Search a shop',
    freshNote: 'Greengrocers, farmers’ markets and Asian supermarkets, in season',
    buyNote:
      'These open a search on each shop, not a product we have checked. Prefer sellers who state the Latin name, the plant part and where it was grown.',

    moreTitle: 'Read more',
    onWikipedia: (latin: string) => `${latin} on Wikipedia`,
    onInat: 'Photos and records on iNaturalist',
    onGbif: 'Taxonomy and range on GBIF',

    missingTitle: 'No species at this address',
    missingBody: 'It may have been renamed.',
  },
};

export type Strings = typeof en;
