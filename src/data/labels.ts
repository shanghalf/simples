import type { Continent, Evidence, Lookalike, Purpose, Safety } from './types.ts';

/** Written to read naturally after "help with …". */
export const purposeLabels: Record<Purpose, string> = {
  digestion: 'digestion',
  sleep: 'sleep',
  mood: 'stress and mood',
  immunity: 'immune support',
  respiratory: 'coughs and colds',
  skin: 'skin and wounds',
  pain: 'pain and joints',
  heart: 'heart and circulation',
  cognition: 'memory and focus',
  urinary: 'bladder and prostate',
  energy: 'energy and stamina',
  metabolic: 'blood sugar and cholesterol',
};

export const purposes = Object.keys(purposeLabels) as Purpose[];

export const evidenceLabels: Record<Evidence, { short: string; long: string; level: 1 | 2 | 3 }> = {
  trials: {
    short: 'Human trials',
    long: 'Several controlled human trials point the same way.',
    level: 3,
  },
  early: {
    short: 'Early trials',
    long: 'Human trials exist but are small, few or disagree.',
    level: 2,
  },
  traditional: {
    short: 'Traditional use',
    long: 'Long-standing use, backed by lab or animal studies at most.',
    level: 1,
  },
};

/** Written to read naturally after "growing in …". */
export const continentLabels: Record<Continent, string> = {
  europe: 'Europe',
  asia: 'Asia',
  africa: 'Africa',
  'north-america': 'North America',
  'south-america': 'South America',
  oceania: 'Oceania',
};

export const continents = Object.keys(continentLabels) as Continent[];

export const cautionLabels: Record<Safety['caution'], string> = {
  low: 'Well tolerated by most people',
  medium: 'Use with care',
  high: 'Ask a doctor or pharmacist first',
};

export const riskLabels: Record<Lookalike['risk'], string> = {
  deadly: 'Deadly',
  toxic: 'Poisonous',
  irritant: 'Irritant',
  harmless: 'Harmless',
};

export const foodRatingLabels = {
  choice: 'A choice edible',
  good: 'Good to eat',
  minor: 'Edible, a minor food',
} as const;

export const monthLetters = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
export const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
