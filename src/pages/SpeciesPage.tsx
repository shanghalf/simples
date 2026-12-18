import { Fragment, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { speciesBySlug as englishBySlug } from '../data/species.ts';
import type { Compound, Evidence, Species } from '../data/types.ts';
import { evidenceLabels } from '../data/labels.ts';
import {
  compoundRef,
  photosFor,
  pubchemPageUrl,
  structureImageUrl,
  taxonFor,
} from '../data/reference.ts';
import { shopQuery, shopsFor } from '../data/shops.ts';
import { Gallery } from '../components/Gallery.tsx';
import { MonthStrip } from '../components/MonthStrip.tsx';
import { RangeMap } from '../components/RangeMap.tsx';
import { useLocation } from '../lib/location.tsx';
import { fetchMonthHistogram, fetchNearbyObservations } from '../lib/inat.ts';
import type { Observation } from '../lib/inat.ts';
import { useLang } from '../i18n/index.tsx';

type Nearby =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ready'; total: number; observations: Observation[]; months: number[] }
  | { status: 'error' };

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const uncapitalise = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function EvidenceMark({ evidence }: { evidence: Evidence }) {
  const { t } = useLang();
  const { short, long } = t.evidence[evidence];
  const { level } = evidenceLabels[evidence];
  return (
    <span className="evidence" title={long}>
      <span className="evidence-dots" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <i key={n} className={n <= level ? 'on' : undefined} />
        ))}
      </span>
      {short}
    </span>
  );
}

function Formula({ value }: { value: string }) {
  const parts = value.split(/(\d+|[+-]$)/).filter(Boolean);
  return (
    <span className="formula">
      {parts.map((part, i) =>
        /^\d+$/.test(part) ? (
          <sub key={i}>{part}</sub>
        ) : /^[+-]$/.test(part) ? (
          <sup key={i}>{part}</sup>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </span>
  );
}

function CompoundRow({ compound }: { compound: Compound }) {
  const { t } = useLang();
  const sp = t.species;
  const ref = compoundRef(compound.pubchemName);
  return (
    <li className={compound.hazard ? 'compound compound-hazard' : 'compound'}>
      <div className="compound-structure">
        {ref ? (
          <img
            src={structureImageUrl(ref.cid)}
            alt={sp.structureAlt(compound.name)}
            loading="lazy"
            width={150}
            height={150}
          />
        ) : (
          <span>{sp.mixture}</span>
        )}
      </div>
      <div className="compound-text">
        <h3>
          {compound.name}
          {compound.hazard && <span className="tag tag-hazard">{sp.hazard}</span>}
        </h3>
        <p className="compound-meta">
          {compound.group}
          {ref && (
            <>
              , <Formula value={ref.formula} />
            </>
          )}
          . {sp.foundIn} {uncapitalise(compound.foundIn)}.
        </p>
        <p>{compound.effect}</p>
        {ref && (
          <a href={pubchemPageUrl(ref.cid)} target="_blank" rel="noreferrer" className="quiet-link">
            {sp.onPubchem(compound.name)}
          </a>
        )}
      </div>
    </li>
  );
}

function useNearby(inatId: number | undefined): Nearby {
  const { place, radiusKm } = useLocation();
  const [nearby, setNearby] = useState<Nearby>({ status: 'idle' });

  useEffect(() => {
    if (!place || !inatId) {
      setNearby({ status: 'idle' });
      return;
    }
    const controller = new AbortController();
    setNearby({ status: 'loading' });
    Promise.all([
      fetchNearbyObservations(inatId, place, radiusKm, controller.signal),
      fetchMonthHistogram(inatId, place, radiusKm, controller.signal),
    ])
      .then(([records, months]) => setNearby({ status: 'ready', ...records, months }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          console.error(err);
          setNearby({ status: 'error' });
        }
      });
    return () => controller.abort();
  }, [place, radiusKm, inatId]);

  return nearby;
}

function WhereItGrows({ s }: { s: Species }) {
  const taxon = taxonFor(s.slug);
  const { place, radiusKm, openPicker } = useLocation();
  const { t } = useLang();
  const sp = t.species;
  const nearby = useNearby(taxon?.inatId);
  const [view, setView] = useState<'world' | 'near'>(place ? 'near' : 'world');

  useEffect(() => {
    setView(place ? 'near' : 'world');
  }, [place]);

  const southern = place !== null && place.lat < 0;
  const harvestMonths = southern
    ? s.range.harvestMonths.map((m) => ((m + 5) % 12) + 1)
    : s.range.harvestMonths;

  return (
    <section className="section" id="where">
      <h2>{sp.whereTitle}</h2>
      <div className="where-grid">
        <div>
          <dl className="facts">
            <dt>{sp.range}</dt>
            <dd>{s.range.native}</dd>
            <dt>{sp.continents}</dt>
            <dd>{capitalise(s.range.continents.map((c) => t.continent[c]).join(', '))}</dd>
            <dt>{sp.whereToLook}</dt>
            <dd>{s.range.habitat}</dd>
            <dt>{sp.whenToGather}</dt>
            <dd>{s.range.harvest}</dd>
          </dl>

          <div className="near-you" aria-live="polite">
            <h3>{sp.nearYou}</h3>
            {!place && (
              <p>
                {sp.nearPrompt}{' '}
                <button type="button" className="link-button" onClick={openPicker}>
                  {t.nav.setLocation}
                </button>
              </p>
            )}
            {place && nearby.status === 'loading' && (
              <p className="muted">{sp.nearLoading(place.label)}</p>
            )}
            {place && nearby.status === 'error' && (
              <p>{sp.nearError}</p>
            )}
            {place && nearby.status === 'ready' && (
              <>
                <p className="near-count">
                  <strong>{nearby.total.toLocaleString(t.locale)}</strong>{' '}
                  {sp.nearCountRest(nearby.total, radiusKm, place.label)}
                </p>
                {nearby.total === 0 && s.range.cultivated && (
                  <p className="muted">{sp.cultivatedNote}</p>
                )}
                {nearby.total === 0 && !s.range.cultivated && (
                  <p className="muted">{sp.absentNote}</p>
                )}
                {nearby.total > 0 && (
                  <p className="muted">{sp.dotsNote(nearby.observations.length)}</p>
                )}
                <button type="button" className="link-button" onClick={openPicker}>
                  {sp.changeLocationRadius}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="map-block">
          <div className="map-toggle" role="group" aria-label={sp.mapView}>
            <button type="button" aria-pressed={view === 'world'} onClick={() => setView('world')}>
              {sp.worldRange}
            </button>
            <button
              type="button"
              aria-pressed={view === 'near'}
              onClick={() => (place ? setView('near') : openPicker())}
            >
              {sp.nearMe}
            </button>
          </div>
          <RangeMap
            gbifKey={taxon?.gbifKey ?? null}
            view={view}
            place={place}
            radiusKm={radiusKm}
            observations={nearby.status === 'ready' ? nearby.observations : []}
          />
          <p className="fine-print">
            {view === 'near' && place ? sp.captionNear : sp.captionWorld}
          </p>
        </div>
      </div>

      <div className="season">
        <h3>
          {sp.season}
          {southern && sp.southern}
        </h3>
        <MonthStrip
          harvestMonths={harvestMonths}
          records={nearby.status === 'ready' && nearby.total > 0 ? nearby.months : undefined}
        />
        <p className="fine-print">
          <span className="legend-swatch legend-harvest" aria-hidden="true" /> {sp.legendHarvest}
          {nearby.status === 'ready' && nearby.total > 0 && (
            <>
              <span className="legend-swatch legend-records" aria-hidden="true" />{' '}
              {sp.legendRecords}
            </>
          )}
        </p>
      </div>
    </section>
  );
}

function WhereToBuy({ s }: { s: Species }) {
  const { t, lang } = useLang();
  const sp = t.species;
  const name = s.commonNames[0].replace(/’/g, "'");
  // The kind of product is read from the English wording, which the lists share by position.
  const englishForms = englishBySlug.get(s.slug)?.buy ?? s.buy;
  return (
    <section className="section" id="buy">
      <h2>{sp.buyTitle}</h2>
      {s.shopLinks && s.shopLinks.length > 0 && (
        <ul className="shop-picks">
          {s.shopLinks.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noreferrer sponsored">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <table className="shop-table">
        <thead>
          <tr>
            <th scope="col">{sp.soldAs}</th>
            <th scope="col">{sp.searchShop}</th>
          </tr>
        </thead>
        <tbody>
          {s.buy.map((form, i) => {
            const shops = shopsFor(englishForms[i] ?? form, lang);
            return (
              <tr key={form}>
                <th scope="row">{capitalise(form)}</th>
                <td>
                  {shops.length === 0 ? (
                    <span className="muted">{sp.freshNote}</span>
                  ) : (
                    <ul className="shop-links">
                      {shops.map((shop) => (
                        <li key={shop.name}>
                          <a
                            href={shop.searchUrl(shopQuery(name, form))}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {shop.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="fine-print">{sp.buyNote}</p>
    </section>
  );
}

export function SpeciesPage() {
  const { slug } = useParams();
  const { t, speciesBySlug } = useLang();
  const sp = t.species;
  const s = slug ? speciesBySlug.get(slug) : undefined;

  useEffect(() => {
    document.title = s ? t.pageTitle(s.commonNames[0], s.latin) : t.siteTitle;
  }, [s, t]);

  if (!s) {
    return (
      <main className="page page-narrow">
        <h1 className="page-title">{sp.missingTitle}</h1>
        <p>
          {sp.missingBody} <Link to="/">{t.notFound.link}</Link>
        </p>
      </main>
    );
  }

  const taxon = taxonFor(s.slug);
  const dangerous = s.lookalikes.filter((l) => l.risk === 'deadly' || l.risk === 'toxic');

  return (
    <main className="page species">
      <p className="back">
        <Link to="/">{t.nav.allSpecies}</Link>
      </p>

      <div className="species-top">
        <Gallery photos={photosFor(s.slug)} name={s.commonNames[0]} />

        <div className="species-intro">
          <h1 className="species-latin">{s.latin}</h1>
          <p className="species-common">{s.commonNames.join(', ')}</p>
          <p className="species-family">
            {sp.family(t.kind[s.kind], s.family)}
          </p>

          <ul className="species-tags">
            <li>
              <span className="chip chip-medicine" aria-hidden="true" />
              {t.tags.medicine}
            </li>
            {s.food && (
              <li>
                <span className="chip chip-food" aria-hidden="true" />
                {t.tags.food}
              </li>
            )}
            {s.safety.caution !== 'low' && (
              <li>
                <span className="chip chip-care" aria-hidden="true" />
                {t.caution[s.safety.caution]}
              </li>
            )}
          </ul>

          <p className="species-summary">{s.summary}</p>

          {dangerous.length > 0 && (
            <p className="lookalike-alert">
              <strong>{sp.confusedWith}</strong>{' '}
              {dangerous.map((l, i) => (
                <Fragment key={l.latin}>
                  {i > 0 && (i === dangerous.length - 1 ? sp.and : ', ')}
                  {uncapitalise(l.name)} ({t.risk[l.risk].toLowerCase()})
                </Fragment>
              ))}
              . <a href="#identify">{sp.howToTell}</a>
            </p>
          )}

          <dl className="facts">
            <dt>{sp.partsUsed}</dt>
            <dd>{s.partsUsed.join(', ')}</dd>
            <dt>{sp.whereToLook}</dt>
            <dd>{s.range.habitat}</dd>
            <dt>{sp.whenToGather}</dt>
            <dd>{s.range.harvest}</dd>
          </dl>

          <nav className="on-this-page" aria-label={sp.onThisPage}>
            <a href="#uses">{sp.tocUses}</a>
            <a href="#compounds">{sp.tocCompounds}</a>
            <a href="#where">{sp.tocWhere}</a>
            <a href="#identify">{sp.tocIdentify}</a>
            <a href="#safety">{sp.tocSafety}</a>
            <a href="#buy">{sp.tocBuy}</a>
          </nav>
        </div>
      </div>

      <section className="section" id="uses">
        <h2>{sp.usesTitle}</h2>
        <div className="uses-grid">
          <div>
            <h3>{sp.asMedicine}</h3>
            <ul className="uses">
              {s.medicinalUses.map((u) => (
                <li key={u.use}>
                  <p className="use-purpose">{capitalise(t.purpose[u.purpose])}</p>
                  <p className="use-text">{u.use}</p>
                  <p className="use-prep">{sp.howTaken} {u.preparation}</p>
                  <EvidenceMark evidence={u.evidence} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{sp.asFood}</h3>
            {s.food ? (
              <div className="food">
                <p className="food-rating">{t.foodRating[s.food.rating]}</p>
                <dl className="facts">
                  <dt>{sp.partsEaten}</dt>
                  <dd>{s.food.parts}</dd>
                  <dt>{sp.inKitchen}</dt>
                  <dd>{s.food.notes}</dd>
                </dl>
              </div>
            ) : (
              <p className="muted">
                {s.kind === 'mushroom' ? sp.notFoodMushroom : sp.notFoodPlant}
              </p>
            )}
            <div className="evidence-key">
              <h3>{sp.evidenceKey}</h3>
              <ul>
                {(Object.keys(evidenceLabels) as Evidence[]).map((e) => (
                  <li key={e}>
                    <EvidenceMark evidence={e} />
                    <span>{t.evidence[e].long}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="compounds">
        <h2>{sp.compoundsTitle}</h2>
        <ul className="compounds">
          {s.compounds.map((c) => (
            <CompoundRow key={c.name} compound={c} />
          ))}
        </ul>
      </section>

      <WhereItGrows s={s} />

      <section className="section" id="identify">
        <h2>{sp.identifyTitle}</h2>
        <div className="identify-grid">
          <div>
            <h3>{sp.keyFeatures}</h3>
            <ul className="features">
              {s.identification.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{sp.lookalikes}</h3>
            {s.lookalikes.length === 0 ? (
              <p className="muted">{sp.noLookalikes}</p>
            ) : (
              <ul className="lookalikes">
                {s.lookalikes.map((l) => (
                  <li key={l.latin}>
                    <p>
                      <strong>{l.name}</strong> <em>{l.latin}</em>{' '}
                      <span className={`tag tag-${l.risk}`}>{t.risk[l.risk]}</span>
                    </p>
                    <p>{l.tell}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className={`section safety safety-${s.safety.caution}`} id="safety">
        <h2>{sp.safetyTitle}</h2>
        <p className="safety-level">{t.caution[s.safety.caution]}</p>
        <div className="safety-grid">
          <div>
            <h3>{sp.avoid}</h3>
            {s.safety.avoidIf.length > 0 ? (
              <ul>
                {s.safety.avoidIf.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">{sp.noAvoid}</p>
            )}
          </div>
          <div>
            <h3>{sp.interactions}</h3>
            {s.safety.interactions.length > 0 ? (
              <ul>
                {s.safety.interactions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">{sp.noInteractions}</p>
            )}
          </div>
        </div>
        {s.safety.note && <p className="safety-note">{s.safety.note}</p>}
      </section>

      <WhereToBuy s={s} />

      <section className="section" id="more">
        <h2>{sp.moreTitle}</h2>
        <ul className="more-links">
          {taxon?.wikipedia && (
            <li>
              <a href={taxon.wikipedia} target="_blank" rel="noreferrer">
                {sp.onWikipedia(s.latin)}
              </a>
            </li>
          )}
          {taxon?.inatId && (
            <li>
              <a
                href={`https://www.inaturalist.org/taxa/${taxon.inatId}`}
                target="_blank"
                rel="noreferrer"
              >
                {sp.onInat}
              </a>
            </li>
          )}
          {taxon?.gbifKey && (
            <li>
              <a
                href={`https://www.gbif.org/species/${taxon.gbifKey}`}
                target="_blank"
                rel="noreferrer"
              >
                {sp.onGbif}
              </a>
            </li>
          )}
        </ul>
      </section>
    </main>
  );
}
