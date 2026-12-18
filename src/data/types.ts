export type Kind = 'plant' | 'mushroom';

export type Purpose =
  | 'digestion'
  | 'sleep'
  | 'mood'
  | 'immunity'
  | 'respiratory'
  | 'skin'
  | 'pain'
  | 'heart'
  | 'cognition'
  | 'urinary'
  | 'energy'
  | 'metabolic';

/**
 * How well a use is supported.
 * trials: several controlled human trials point the same way.
 * early: small, few or conflicting human trials.
 * traditional: long-standing use, with lab or animal data at most.
 */
export type Evidence = 'trials' | 'early' | 'traditional';

export type Continent =
  | 'europe'
  | 'asia'
  | 'africa'
  | 'north-america'
  | 'south-america'
  | 'oceania';

export interface MedicinalUse {
  purpose: Purpose;
  use: string;
  evidence: Evidence;
  preparation: string;
}

export interface FoodUse {
  rating: 'choice' | 'good' | 'minor';
  parts: string;
  notes: string;
}

export interface Compound {
  name: string;
  /** Name to look up on PubChem for the structure drawing. Omit for mixtures and polymers. */
  pubchemName?: string;
  group: string;
  foundIn: string;
  effect: string;
  /** True when the compound is a hazard rather than a benefit. */
  hazard?: boolean;
}

export interface Range {
  native: string;
  continents: Continent[];
  habitat: string;
  harvest: string;
  /** Harvest months, 1 to 12, for the northern temperate zone. */
  harvestMonths: number[];
  /** True when most supply is grown rather than gathered. */
  cultivated?: boolean;
}

export interface Lookalike {
  name: string;
  latin: string;
  risk: 'deadly' | 'toxic' | 'irritant' | 'harmless';
  tell: string;
}

export interface Safety {
  caution: 'low' | 'medium' | 'high';
  avoidIf: string[];
  interactions: string[];
  note?: string;
}

export interface ShopLink {
  label: string;
  url: string;
}

export interface Species {
  slug: string;
  latin: string;
  commonNames: string[];
  family: string;
  kind: Kind;
  summary: string;
  partsUsed: string[];
  medicinalUses: MedicinalUse[];
  food: FoodUse | null;
  compounds: Compound[];
  range: Range;
  identification: string[];
  lookalikes: Lookalike[];
  safety: Safety;
  /** Forms it is commonly sold in. Each becomes a shop search. */
  buy: string[];
  /** Hand-picked shop links, shown before the searches. */
  shopLinks?: ShopLink[];
}

/**
 * The text of a species in another language. Everything else (purposes,
 * evidence, ratings, months, risks) is shared with the English entry.
 * Every list must have the same length and order as the English one.
 */
export interface SpeciesText {
  /** Names in that language first; the first one is shown on the plates. */
  commonNames: string[];
  summary: string;
  partsUsed: string[];
  medicinalUses: { use: string; preparation: string }[];
  food: { parts: string; notes: string } | null;
  compounds: { name: string; group: string; foundIn: string; effect: string }[];
  range: { native: string; habitat: string; harvest: string };
  identification: string[];
  lookalikes: { name: string; tell: string }[];
  safety: { avoidIf: string[]; interactions: string[]; note?: string };
  /** Forms sold, worded as a shopper would type them into a shop search. */
  buy: string[];
}
