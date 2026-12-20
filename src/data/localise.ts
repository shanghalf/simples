import type { Species, SpeciesText } from './types.ts';
import { viText } from './vi/index.ts';
import { frText } from './fr/index.ts';

const texts: Record<string, Record<string, SpeciesText | undefined>> = {
  vi: viText,
  fr: frText,
};

const cache = new Map<string, Species>();

/**
 * The species with its text in the given language. Lists are paired with the
 * English ones by position, and anything a translation lacks stays in English.
 */
export function localise(s: Species, lang: string): Species {
  const text = texts[lang]?.[s.slug];
  if (!text) return s;

  const key = `${lang}:${s.slug}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const localised: Species = {
    ...s,
    commonNames: text.commonNames.length > 0 ? text.commonNames : s.commonNames,
    summary: text.summary,
    partsUsed: text.partsUsed,
    medicinalUses: s.medicinalUses.map((u, i) => ({ ...u, ...text.medicinalUses[i] })),
    food: s.food && text.food ? { ...s.food, ...text.food } : s.food,
    compounds: s.compounds.map((c, i) => ({ ...c, ...text.compounds[i] })),
    range: { ...s.range, ...text.range },
    identification: text.identification,
    lookalikes: s.lookalikes.map((l, i) => ({ ...l, ...text.lookalikes[i] })),
    safety: { ...s.safety, ...text.safety },
    buy: s.buy.map((form, i) => text.buy[i] ?? form),
  };
  cache.set(key, localised);
  return localised;
}
