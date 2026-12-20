import type { SpeciesText } from '../types.ts';
import { frA } from './species-a.ts';
import { frB } from './species-b.ts';
import { frC } from './species-c.ts';
import { frD } from './species-d.ts';

/**
 * French text for each species, keyed by slug. Every list lines up with
 * the English entry position by position; `npm run check-translations` says
 * so when one drifts.
 */
export const frText: Record<string, SpeciesText | undefined> = {
  ...frA,
  ...frB,
  ...frC,
  ...frD,
};
