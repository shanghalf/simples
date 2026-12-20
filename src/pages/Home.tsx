import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { species as englishSpecies } from '../data/species.ts';
import type { Continent, Purpose, Species } from '../data/types.ts';
import { continents, purposes } from '../data/labels.ts';
import { localise } from '../data/localise.ts';
import { languages, useLang } from '../i18n/index.tsx';
import { Plate } from '../components/Plate.tsx';
import { REGION_KM, useLocation } from '../lib/location.tsx';

type KindFilter = 'all' | 'plant' | 'mushroom';
type UseFilter = 'any' | 'medicine' | 'food';

const isPurpose = (v: string): v is Purpose => (purposes as string[]).includes(v);
const isContinent = (v: string): v is Continent => (continents as string[]).includes(v);

/** Lower case, accents and tone marks removed, so "rau ma" finds "Rau má". */
const fold = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/’/g, "'");

/** Names and compounds in every language, so a search works whichever one is showing. */
const searchText = new Map(
  englishSpecies.map((s) => {
    const versions = languages.map((l) => localise(s, l.code));
    return [
      s.slug,
      fold(
        [
          s.latin,
          s.family,
          ...versions.flatMap((v) => [...v.commonNames, ...v.compounds.map((c) => c.name)]),
        ].join(' '),
      ),
    ];
  }),
);

function matchesText(s: Species, q: string): boolean {
  const haystack = searchText.get(s.slug) ?? '';
  return fold(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function Home() {
  const [params, setParams] = useSearchParams();
  const { place, radiusKm, counts, openPicker } = useLocation();
  const { t, species } = useLang();
  const f = t.finder;

  const kind = (params.get('kind') ?? 'all') as KindFilter;
  const use = (params.get('use') ?? 'any') as UseFilter;
  const purpose = params.get('for') ?? 'any';
  const where = params.get('where') ?? 'anywhere';
  const q = params.get('q') ?? '';
  const trialsOnly = params.get('trials') === '1';

  const setParam = (key: string, value: string, fallback: string) => {
    const next = new URLSearchParams(params);
    if (value === fallback || value === '') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const nearReady = where === 'near' && place !== null && counts.status === 'ready';
  const bySlug = counts.status === 'ready' ? counts.bySlug : null;
  const regionBySlug = counts.status === 'ready' ? counts.regionBySlug : null;
  const near = (s: Species) => bySlug?.get(s.slug) ?? 0;
  const region = (s: Species) => regionBySlug?.get(s.slug) ?? 0;

  const results = useMemo(() => {
    const list = species.filter((s) => {
      if (kind !== 'all' && s.kind !== kind) return false;
      if (use === 'food' && !s.food) return false;
      if (use === 'medicine' && s.medicinalUses.length === 0) return false;
      if (isPurpose(purpose)) {
        const hit = s.medicinalUses.some(
          (u) => u.purpose === purpose && (!trialsOnly || u.evidence === 'trials'),
        );
        if (!hit) return false;
      } else if (trialsOnly && !s.medicinalUses.some((u) => u.evidence === 'trials')) {
        return false;
      }
      if (isContinent(where) && !s.range.continents.includes(where)) return false;
      if (nearReady && near(s) === 0 && region(s) === 0) return false;
      if (q && !matchesText(s, q)) return false;
      return true;
    });
    return list.sort((a, b) =>
      nearReady
        ? near(b) - near(a) || region(b) - region(a)
        : a.commonNames[0].localeCompare(b.commonNames[0], t.locale),
    );
  }, [species, t, kind, use, purpose, where, q, trialsOnly, nearReady, bySlug, regionBySlug]);

  const nearbyTotal = nearReady ? results.filter((s) => near(s) > 0).length : 0;

  const filtered = params.size > 0;

  return (
    <main className="page">
      <section className="finder" aria-label={f.label}>
        <h1 className="finder-sentence">
          {f.lead}
          <select
            aria-label={f.kindLabel}
            value={kind}
            onChange={(e) => setParam('kind', e.target.value, 'all')}
          >
            <option value="all">{f.kindAll}</option>
            <option value="plant">{f.kindPlant}</option>
            <option value="mushroom">{f.kindMushroom}</option>
          </select>
          {f.beforeUse}
          <select
            aria-label={f.useLabel}
            value={use}
            onChange={(e) => setParam('use', e.target.value, 'any')}
          >
            <option value="any">{f.useAny}</option>
            <option value="medicine">{f.useMedicine}</option>
            <option value="food">{f.useFood}</option>
          </select>
          {f.beforePurpose}
          <select
            aria-label={f.purposeLabel}
            value={purpose}
            onChange={(e) => setParam('for', e.target.value, 'any')}
          >
            <option value="any">{f.purposeAny}</option>
            {purposes.map((p) => (
              <option key={p} value={p}>
                {f.purposes[p]}
              </option>
            ))}
          </select>
          {f.beforeWhere}
          <select
            aria-label={f.whereLabel}
            value={where}
            onChange={(e) => {
              setParam('where', e.target.value, 'anywhere');
              if (e.target.value === 'near' && !place) openPicker();
            }}
          >
            <option value="anywhere">{f.anywhere}</option>
            <option value="near">{f.nearMe}</option>
            {continents.map((c) => (
              <option key={c} value={c}>
                {f.inContinent(t.continent[c])}
              </option>
            ))}
          </select>
          .
        </h1>

        <div className="finder-extras">
          <label className="finder-search">
            <span className="visually-hidden">{f.search}</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setParam('q', e.target.value, '')}
              placeholder={f.search}
            />
          </label>
          <label className="finder-check">
            <input
              type="checkbox"
              checked={trialsOnly}
              onChange={(e) => setParam('trials', e.target.checked ? '1' : '', '')}
            />
            {f.trialsOnly}
          </label>
        </div>

        {where === 'near' && (
          <p className="finder-status" aria-live="polite">
            {!place && (
              <>
                {f.noPlace}{' '}
                <button type="button" className="link-button" onClick={openPicker}>
                  {t.nav.setLocation}
                </button>
              </>
            )}
            {place && counts.status === 'loading' && f.counting(radiusKm, place.label)}
            {place && counts.status === 'error' && (
              <>
                {f.countError}{' '}
                <button type="button" className="link-button" onClick={openPicker}>
                  {f.changeLocation}
                </button>
              </>
            )}
            {place && counts.status === 'ready' && (
              <>
                {nearbyTotal > 0
                  ? f.nearFirst(radiusKm, place.label, REGION_KM)
                  : f.regionOnly(radiusKm, place.label, REGION_KM)}{' '}
                {f.volunteers}{' '}
                <button type="button" className="link-button" onClick={openPicker}>
                  {f.changeLocation}
                </button>
              </>
            )}
          </p>
        )}
      </section>

      <section aria-label={f.resultsLabel}>
        <p className="result-count" aria-live="polite">
          {filtered ? (
            <>
              {f.countOf(results.length, species.length)}{' '}
              <button
                type="button"
                className="link-button"
                onClick={() => setParams({}, { replace: true })}
              >
                {f.clear}
              </button>
            </>
          ) : (
            f.count(results.length)
          )}
        </p>

        {results.length === 0 ? (
          <div className="empty">
            <p>
              {nearReady ? f.emptyNearTitle(REGION_KM) : f.emptyTitle}
            </p>
            <p className="muted">
              {nearReady ? f.emptyNearHint : f.emptyHint}
              <button
                type="button"
                className="link-button"
                onClick={() => setParams({}, { replace: true })}
              >
                {f.clearInline}
              </button>
              .
            </p>
          </div>
        ) : (
          <ul className="plates">
            {results.map((s, i) => (
              <Plate
                key={s.slug}
                species={s}
                nearCount={place && bySlug ? near(s) : undefined}
                regionCount={region(s)}
                radiusKm={radiusKm}
                regionKm={REGION_KM}
                eager={i < 6}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
