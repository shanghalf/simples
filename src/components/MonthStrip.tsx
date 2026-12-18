import { useLang } from '../i18n/index.tsx';

interface MonthStripProps {
  harvestMonths: number[];
  /** Nearby records per month, January first. */
  records?: number[];
}

export function MonthStrip({ harvestMonths, records }: MonthStripProps) {
  const { t } = useLang();
  const { monthLetters, monthNames } = t;
  const peak = records ? Math.max(...records, 1) : 1;
  return (
    <ol className={records ? 'months months-with-records' : 'months'}>
      {monthLetters.map((letter, i) => {
        const inSeason = harvestMonths.includes(i + 1);
        const n = records?.[i];
        const label = [
          monthNames[i],
          inSeason ? t.months.harvest : null,
          n !== undefined ? t.months.nearby(n) : null,
        ]
          .filter(Boolean)
          .join(', ');
        return (
          <li key={monthNames[i]} className={inSeason ? 'month month-harvest' : 'month'} title={label}>
            {records && (
              <span className="month-bar-track" aria-hidden="true">
                <span className="month-bar" style={{ height: `${((n ?? 0) / peak) * 100}%` }} />
              </span>
            )}
            <span className="month-letter" aria-hidden="true">
              {letter}
            </span>
            <span className="visually-hidden">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
