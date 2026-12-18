import type { Photo } from './reference.ts';

/**
 * Your own photos. Put the files in public/photos/<slug>/ and list them here.
 * A species listed here uses these photos instead of the iNaturalist ones.
 * The first photo is the one shown in the catalogue.
 *
 * Example:
 *
 *   'stinging-nettle': [
 *     {
 *       medium: '/photos/stinging-nettle/whole-plant-800.jpg',
 *       large: '/photos/stinging-nettle/whole-plant-1600.jpg',
 *       width: 1600,
 *       height: 2000,
 *       credit: 'Your name',
 *       licence: null,
 *       source: null,
 *       caption: 'Whole plant in April',
 *     },
 *   ],
 */
export const localPhotos: Record<string, Photo[]> = {};
