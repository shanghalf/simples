import { Link } from 'react-router-dom';
import type { Species } from '../data/types.ts';
import { photosFor } from '../data/reference.ts';
import { useLang } from '../i18n/index.tsx';

interface PlateProps {
  species: Species;
  /** Records near the reader. Undefined when no location is set or counts are not in yet. */
  nearCount?: number;
  /** Records in the wider region, used when there are none nearby. */
  regionCount?: number;
  radiusKm: number;
  regionKm: number;
  eager?: boolean;
}

export function Plate({ species: s, nearCount, regionCount, radiusKm, regionKm, eager }: PlateProps) {
  const { t } = useLang();
  const photo = photosFor(s.slug)[0];
  const region = regionCount ?? 0;
  return (
    <li className="plate">
      <Link to={`/species/${s.slug}`} className="plate-link">
        <div className="plate-photo">
          {photo ? (
            <img
              src={photo.medium}
              alt=""
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              width={400}
              height={500}
            />
          ) : (
            <span className="plate-photo-missing">{t.plate.photoToCome}</span>
          )}
        </div>
        <h2 className="plate-latin">{s.latin}</h2>
        <p className="plate-common">{s.commonNames[0]}</p>
      </Link>
      <ul className="plate-tags">
        <li>{t.kind[s.kind]}</li>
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
        {s.safety.caution === 'high' && (
          <li>
            <span className="chip chip-care" aria-hidden="true" />
            {t.tags.needsCare}
          </li>
        )}
      </ul>
      {nearCount !== undefined && (
        <p className={nearCount > 0 ? 'plate-near' : 'plate-near plate-near-none'}>
          {nearCount > 0
            ? t.plate.near(nearCount, radiusKm)
            : region > 0
              ? t.plate.regionOnly(region, radiusKm, regionKm)
              : t.plate.none(regionKm)}
        </p>
      )}
    </li>
  );
}
