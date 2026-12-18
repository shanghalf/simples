import reference from './reference.json';
import { localPhotos } from './local-photos.ts';

export interface Photo {
  medium: string;
  large: string;
  width: number | null;
  height: number | null;
  credit: string;
  licence: string | null;
  source: string | null;
  caption?: string;
}

export interface TaxonRef {
  inatId: number;
  inatName: string;
  observations: number | null;
  wikipedia: string | null;
  gbifKey: number | null;
  photos: Photo[];
}

export interface CompoundRef {
  cid: number;
  formula: string;
  weight: number;
}

const taxa = reference.taxa as Record<string, TaxonRef | undefined>;
const compounds = reference.compounds as Record<string, CompoundRef | undefined>;

export const referenceDate: string = reference.fetchedAt;

export const taxonFor = (slug: string): TaxonRef | undefined => taxa[slug];

export const photosFor = (slug: string): Photo[] => {
  const own = localPhotos[slug];
  return own && own.length > 0 ? own : (taxa[slug]?.photos ?? []);
};

export const compoundRef = (pubchemName?: string): CompoundRef | undefined =>
  pubchemName ? compounds[pubchemName] : undefined;

export const structureImageUrl = (cid: number): string =>
  `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${cid}/PNG?image_size=300x300`;

export const pubchemPageUrl = (cid: number): string =>
  `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`;

export const licenceLabels: Record<string, string> = {
  cc0: 'CC0',
  'cc-by': 'CC BY',
  'cc-by-sa': 'CC BY-SA',
};
