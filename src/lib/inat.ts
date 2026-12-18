// Live lookups against iNaturalist, a public database of wildlife records.
// Positions are rounded to two decimals (about 1 km) before they are sent.

const API = 'https://api.inaturalist.org/v1';

export interface Place {
  lat: number;
  lng: number;
  label: string;
}

export interface Observation {
  id: number;
  lat: number;
  lng: number;
  observedOn: string | null;
  placeGuess: string | null;
  url: string;
  thumbnail: string | null;
}

const round = (n: number) => Math.round(n * 100) / 100;

const around = (place: Place, radiusKm: number) =>
  `lat=${round(place.lat)}&lng=${round(place.lng)}&radius=${radiusKm}`;

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`iNaturalist answered ${res.status}`);
  return res.json() as Promise<T>;
}

interface SpeciesCountsResponse {
  results: { count: number; taxon: { id: number; ancestor_ids?: number[] } }[];
}

/** Records of each taxon within the radius, keyed by taxon id. Subspecies are counted in. */
export async function fetchNearbyCounts(
  place: Place,
  radiusKm: number,
  taxonIds: number[],
  signal?: AbortSignal,
): Promise<Map<number, number>> {
  const data = await getJson<SpeciesCountsResponse>(
    `${API}/observations/species_counts?taxon_id=${taxonIds.join(',')}&${around(
      place,
      radiusKm,
    )}&verifiable=true&per_page=500`,
    signal,
  );
  const counts = new Map<number, number>(taxonIds.map((id) => [id, 0]));
  for (const row of data.results) {
    for (const id of taxonIds) {
      if (row.taxon.id === id || row.taxon.ancestor_ids?.includes(id)) {
        counts.set(id, (counts.get(id) ?? 0) + row.count);
      }
    }
  }
  return counts;
}

interface ObservationsResponse {
  total_results: number;
  results: {
    id: number;
    location: string | null;
    obscured: boolean;
    observed_on: string | null;
    place_guess: string | null;
    uri: string;
    photos: { url: string }[];
  }[];
}

/** Recent confirmed records with a public, exact position. */
export async function fetchNearbyObservations(
  taxonId: number,
  place: Place,
  radiusKm: number,
  signal?: AbortSignal,
): Promise<{ total: number; observations: Observation[] }> {
  const data = await getJson<ObservationsResponse>(
    `${API}/observations?taxon_id=${taxonId}&${around(
      place,
      radiusKm,
    )}&quality_grade=research&order_by=observed_on&order=desc&per_page=120`,
    signal,
  );
  const observations = data.results
    .filter((o) => o.location && !o.obscured)
    .map((o) => {
      const [lat, lng] = (o.location as string).split(',').map(Number);
      return {
        id: o.id,
        lat,
        lng,
        observedOn: o.observed_on,
        placeGuess: o.place_guess,
        url: o.uri,
        thumbnail: o.photos[0]?.url ?? null,
      };
    });
  return { total: data.total_results, observations };
}

interface HistogramResponse {
  results: { month_of_year: Record<string, number> };
}

/** Records per calendar month within the radius, January first. */
export async function fetchMonthHistogram(
  taxonId: number,
  place: Place,
  radiusKm: number,
  signal?: AbortSignal,
): Promise<number[]> {
  const data = await getJson<HistogramResponse>(
    `${API}/observations/histogram?taxon_id=${taxonId}&${around(
      place,
      radiusKm,
    )}&verifiable=true&date_field=observed&interval=month_of_year`,
    signal,
  );
  return Array.from({ length: 12 }, (_, i) => data.results.month_of_year[String(i + 1)] ?? 0);
}

interface GeocodeResponse {
  results?: { name: string; admin1?: string; country?: string; latitude: number; longitude: number }[];
}

/** Place-name search, served by Open-Meteo's free geocoder. */
export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query,
    )}&count=6&language=en&format=json`,
    { signal },
  );
  if (!res.ok) throw new Error(`Place search answered ${res.status}`);
  const data = (await res.json()) as GeocodeResponse;
  return (data.results ?? []).map((r) => ({
    lat: r.latitude,
    lng: r.longitude,
    label: [r.name, r.admin1, r.country].filter(Boolean).join(', '),
  }));
}
