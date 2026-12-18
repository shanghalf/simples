import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Observation, Place } from '../lib/inat.ts';
import { useLang } from '../i18n/index.tsx';
import type { Strings } from '../i18n/en.ts';

interface RangeMapProps {
  gbifKey: number | null;
  view: 'world' | 'near';
  place: Place | null;
  radiusKm: number;
  observations: Observation[];
}

const gbifTiles = (key: number) =>
  `https://api.gbif.org/v2/map/occurrence/density/{z}/{x}/{y}@1x.png?taxonKey=${key}&bin=hex&hexPerTile=45&style=purpleYellow.poly&srs=EPSG:3857`;

function popupContent(o: Observation, t: Strings): HTMLElement {
  const root = document.createElement('div');
  root.className = 'map-popup';
  if (o.thumbnail) {
    const img = document.createElement('img');
    img.src = o.thumbnail;
    img.alt = '';
    img.width = 60;
    img.height = 60;
    root.append(img);
  }
  const text = document.createElement('div');
  const when = document.createElement('strong');
  when.textContent = o.observedOn
    ? new Date(`${o.observedOn}T00:00:00`).toLocaleDateString(t.locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : t.map.dateNotGiven;
  const where = document.createElement('span');
  where.textContent = o.placeGuess ?? '';
  const link = document.createElement('a');
  link.href = o.url;
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.textContent = t.map.openRecord;
  text.append(when, where, link);
  root.append(text);
  return root;
}

export function RangeMap({ gbifKey, view, place, radiusKm, observations }: RangeMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const nearLayerRef = useRef<L.LayerGroup | null>(null);
  const rangeLayerRef = useRef<L.TileLayer | null>(null);
  const { t } = useLang();
  // Popups are built when opened, so they read the language current at that moment.
  const stringsRef = useRef(t);
  stringsRef.current = t;

  useEffect(() => {
    if (!containerRef.current) return;
    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      worldCopyJump: true,
      minZoom: 1,
      maxZoom: 15,
    }).setView([30, 10], 1);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      className: 'basemap-tiles',
    }).addTo(map);
    if (gbifKey) {
      rangeLayerRef.current = L.tileLayer(gbifTiles(gbifKey), {
        attribution: '<a href="https://www.gbif.org">GBIF</a>',
        opacity: 0.85,
      }).addTo(map);
    }
    nearLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    // Leaflet measures its container once; keep it in step when the layout changes.
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      nearLayerRef.current = null;
      rangeLayerRef.current = null;
    };
  }, [gbifKey]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = nearLayerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();
    map.invalidateSize();

    // Up close the density cells would bury the individual records, so they give way.
    const near = view === 'near' && place !== null;
    const range = rangeLayerRef.current;
    if (range) {
      if (near) range.remove();
      else range.addTo(map);
    }

    if (view === 'world' || !place) {
      map.setView([30, 10], 1);
      return;
    }

    const circle = L.circle([place.lat, place.lng], {
      radius: radiusKm * 1000,
      color: '#2b1a33',
      weight: 1.5,
      dashArray: '4 5',
      fill: false,
      interactive: false,
    }).addTo(layer);
    for (const o of observations) {
      L.circleMarker([o.lat, o.lng], {
        radius: 6,
        color: '#ffffff',
        weight: 1.5,
        fillColor: '#6a3b78',
        fillOpacity: 1,
      })
        .bindPopup(() => popupContent(o, stringsRef.current))
        .addTo(layer);
    }
    map.fitBounds(circle.getBounds(), { padding: [12, 12] });
  }, [view, place, radiusKm, observations, gbifKey]);

  return <div ref={containerRef} className="range-map" />;
}
