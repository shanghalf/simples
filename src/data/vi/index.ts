import type { SpeciesText } from '../types.ts';
import { viA } from './species-a.ts';
import { viB } from './species-b.ts';
import { viC } from './species-c.ts';
import { viD } from './species-d.ts';

/**
 * Vietnamese text for each species, keyed by slug. Every list lines up with
 * the English entry position by position; `npm run check-translations` says
 * so when one drifts.
 */
export const viText: Record<string, SpeciesText | undefined> = {
  ...viA,
  ...viB,
  ...viC,
  ...viD,
};
