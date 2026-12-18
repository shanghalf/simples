import { useState } from 'react';
import type { Photo } from '../data/reference.ts';
import { licenceLabels } from '../data/reference.ts';
import { useLang } from '../i18n/index.tsx';

export function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const photo = photos[Math.min(index, photos.length - 1)];

  if (!photo) {
    return (
      <div className="gallery">
        <div className="gallery-main gallery-empty">{t.plate.photoToCome}</div>
      </div>
    );
  }

  return (
    <figure className="gallery">
      <div className="gallery-main">
        <img
          key={photo.large}
          src={photo.large}
          alt={photo.caption ?? t.gallery.alt(name, index + 1, photos.length)}
          width={photo.width ?? undefined}
          height={photo.height ?? undefined}
        />
      </div>
      <figcaption className="gallery-credit">
        {photo.caption && <span className="gallery-caption">{photo.caption}. </span>}
        {t.gallery.photoBy} {photo.credit.replace(/^\(c\)\s*/i, '© ').replace(/,\s*some rights reserved.*$/i, '')}
        {photo.licence && licenceLabels[photo.licence] && `, ${licenceLabels[photo.licence]}`}
        {photo.source && (
          <>
            {' '}
            (
            <a href={photo.source} target="_blank" rel="noreferrer">
              source
            </a>
            )
          </>
        )}
      </figcaption>
      {photos.length > 1 && (
        <ul className="gallery-thumbs">
          {photos.map((p, i) => (
            <li key={p.medium}>
              <button
                type="button"
                aria-label={t.gallery.show(i + 1, photos.length)}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              >
                <img src={p.medium} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
