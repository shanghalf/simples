import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { radiusOptions, useLocation } from '../lib/location.tsx';
import { searchPlaces } from '../lib/inat.ts';
import type { Place } from '../lib/inat.ts';
import { useLang } from '../i18n/index.tsx';

type Search =
  | { status: 'idle' }
  | { status: 'searching' }
  | { status: 'results'; places: Place[] }
  | { status: 'error'; message: string };

export function LocationDialog() {
  const { place, radiusKm, setPlace, setRadiusKm, pickerOpen, closePicker } = useLocation();
  const { t } = useLang();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState<Search>({ status: 'idle' });
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pickerOpen && !dialog.open) dialog.showModal();
    if (!pickerOpen && dialog.open) dialog.close();
  }, [pickerOpen]);

  const choose = (next: Place) => {
    setPlace(next);
    setSearch({ status: 'idle' });
    setQuery('');
    closePicker();
  };

  const useDevicePosition = () => {
    if (!('geolocation' in navigator)) {
      setLocateError(t.location.noGeolocation);
      return;
    }
    setLocating(true);
    setLocateError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        choose({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: t.location.myPosition });
      },
      (err) => {
        setLocating(false);
        setLocateError(
          err.code === err.PERMISSION_DENIED
            ? t.location.denied
            : t.location.notFound,
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
    );
  };

  const onSearch = async (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (q.length < 2) return;
    setSearch({ status: 'searching' });
    try {
      const places = await searchPlaces(q);
      setSearch({ status: 'results', places });
    } catch {
      setSearch({
        status: 'error',
        message: t.location.searchError,
      });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="location-dialog"
      aria-labelledby="location-title"
      onClose={closePicker}
      onClick={(e) => {
        if (e.target === dialogRef.current) closePicker();
      }}
    >
      <div className="location-dialog-body">
        <h2 id="location-title">{t.location.title}</h2>
        <p className="muted">{t.location.intro}</p>

        {place && (
          <p className="location-current">
            {t.location.current} <strong>{place.label}</strong>
          </p>
        )}

        <button type="button" className="button" onClick={useDevicePosition} disabled={locating}>
          {locating ? t.location.locating : t.location.useDevice}
        </button>
        {locateError && (
          <p className="form-error" role="alert">
            {locateError}
          </p>
        )}

        <form className="place-search" onSubmit={onSearch}>
          <label htmlFor="place-query">{t.location.searchLabel}</label>
          <div className="place-search-row">
            <input
              id="place-query"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.location.searchPlaceholder}
              autoComplete="off"
            />
            <button type="submit" className="button button-quiet">
              {t.location.search}
            </button>
          </div>
        </form>

        <div aria-live="polite">
          {search.status === 'searching' && <p className="muted">{t.location.searching}</p>}
          {search.status === 'error' && <p className="form-error">{search.message}</p>}
          {search.status === 'results' && search.places.length === 0 && (
            <p className="muted">{t.location.noResults}</p>
          )}
          {search.status === 'results' && search.places.length > 0 && (
            <ul className="place-results">
              {search.places.map((p) => (
                <li key={`${p.lat},${p.lng}`}>
                  <button type="button" onClick={() => choose(p)}>
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <fieldset className="radius-choice">
          <legend>{t.location.radius}</legend>
          {radiusOptions.map((km) => (
            <label key={km}>
              <input
                type="radio"
                name="radius"
                checked={radiusKm === km}
                onChange={() => setRadiusKm(km)}
              />
              {km} km
            </label>
          ))}
        </fieldset>

        <p className="fine-print">{t.location.privacy}</p>

        <div className="dialog-actions">
          {place && (
            <button
              type="button"
              className="button button-quiet"
              onClick={() => {
                setPlace(null);
                closePicker();
              }}
            >
              {t.location.forget}
            </button>
          )}
          <button type="button" className="button button-quiet" onClick={closePicker}>
            {t.location.close}
          </button>
        </div>
      </div>
    </dialog>
  );
}
