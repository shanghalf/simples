import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { species } from '../data/species.ts';
import { taxonFor } from '../data/reference.ts';
import { fetchNearbyCounts } from './inat.ts';
import type { Place } from './inat.ts';

const STORAGE_KEY = 'simples.location';
export const radiusOptions = [10, 25, 50, 100];

/**
 * A second, much wider count. Where few people log plants, the chosen radius
 * is often empty for species that are common there, so the finder falls back
 * on this one rather than showing nothing.
 */
export const REGION_KM = 500;

type CountsState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ready'; bySlug: Map<string, number>; regionBySlug: Map<string, number> }
  | { status: 'error' };

interface LocationValue {
  place: Place | null;
  radiusKm: number;
  counts: CountsState;
  setPlace: (place: Place | null) => void;
  setRadiusKm: (km: number) => void;
  pickerOpen: boolean;
  openPicker: () => void;
  closePicker: () => void;
}

const LocationContext = createContext<LocationValue | null>(null);

function loadStored(): { place: Place | null; radiusKm: number } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { place: Place | null; radiusKm: number };
      if (radiusOptions.includes(parsed.radiusKm)) return parsed;
    }
  } catch {
    // Storage unavailable or corrupt: start without a location.
  }
  return { place: null, radiusKm: 50 };
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [stored] = useState(loadStored);
  const [place, setPlaceState] = useState<Place | null>(stored.place);
  const [radiusKm, setRadiusState] = useState(stored.radiusKm);
  const [counts, setCounts] = useState<CountsState>({ status: 'idle' });
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ place, radiusKm }));
    } catch {
      // Not being able to remember the location is not worth interrupting anyone for.
    }
  }, [place, radiusKm]);

  useEffect(() => {
    if (!place) {
      setCounts({ status: 'idle' });
      return;
    }
    const controller = new AbortController();
    const idToSlug = new Map<number, string>();
    for (const s of species) {
      const id = taxonFor(s.slug)?.inatId;
      if (id) idToSlug.set(id, s.slug);
    }
    const ids = [...idToSlug.keys()];
    const toSlugs = (byId: Map<number, number>) => {
      const bySlug = new Map<string, number>();
      for (const [id, n] of byId) bySlug.set(idToSlug.get(id) as string, n);
      return bySlug;
    };
    setCounts({ status: 'loading' });
    Promise.all([
      fetchNearbyCounts(place, radiusKm, ids, controller.signal),
      // The wide count is a bonus: without it the finder still works on the near one.
      fetchNearbyCounts(place, REGION_KM, ids, controller.signal).catch(
        () => new Map<number, number>(),
      ),
    ])
      .then(([near, region]) => {
        setCounts({ status: 'ready', bySlug: toSlugs(near), regionBySlug: toSlugs(region) });
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          console.error(err);
          setCounts({ status: 'error' });
        }
      });
    return () => controller.abort();
  }, [place, radiusKm]);

  const openPicker = useCallback(() => setPickerOpen(true), []);
  const closePicker = useCallback(() => setPickerOpen(false), []);

  const value = useMemo<LocationValue>(
    () => ({
      place,
      radiusKm,
      counts,
      setPlace: setPlaceState,
      setRadiusKm: setRadiusState,
      pickerOpen,
      openPicker,
      closePicker,
    }),
    [place, radiusKm, counts, pickerOpen, openPicker, closePicker],
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation(): LocationValue {
  const value = useContext(LocationContext);
  if (!value) throw new Error('useLocation must be used inside LocationProvider');
  return value;
}

/** Short place name for tight spaces: "Lyon" from "Lyon, Auvergne-Rhône-Alpes, France". */
export const shortLabel = (place: Place) => place.label.split(',')[0];
