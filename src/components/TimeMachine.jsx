import { useState } from 'react';
import { getRatesByBase, getRatesOnDate, rowsToMap } from '../api/frankfurter.js';
import { useAsync } from '../hooks/useAsync.js';
import { POPULAR } from '../lib/countries.js';
import { daysAgo, formatDate, formatNumber, formatPct, toISO } from '../lib/format.js';
import Flag from './Flag.jsx';
import { CardLoading, ErrorBox } from './States.jsx';

export default function TimeMachine({ currencies, base }) {
  const [date, setDate] = useState(() => daysAgo(30));
  const today = toISO(new Date());

  const q = useAsync(async () => {
    const [then, now] = await Promise.all([getRatesOnDate(date, base), getRatesByBase(base)]);
    return { then, now };
  }, [date, base]);

  const thenMap = q.data ? rowsToMap(q.data.then) : null;
  const nowMap = q.data ? rowsToMap(q.data.now) : null;
  const actual = q.data?.then?.[0]?.date;
  const codes = POPULAR.filter((c) => c !== base && currencies.map[c]).slice(0, 8);

  return (
    <section className="card" aria-labelledby="tm-title" style={{ '--i': 4 }}>
      <h2 id="tm-title" className="card-title">
        Rates on a date
      </h2>
      <label className="field">
        <span className="field-label">Pick a date</span>
        <input className="input" type="date" value={date} min="1999-01-04" max={today} onChange={(e) => e.target.value && setDate(e.target.value)} />
      </label>

      {q.status === 'error' && !q.data ? (
        <ErrorBox error={q.error} onRetry={q.reload} />
      ) : !q.data ? (
        <CardLoading h={240} label="Loading historical rates…" />
      ) : !codes.length || !thenMap || !Object.keys(thenMap).length ? (
        <p className="muted pad">No rates published for that date. Try another day.</p>
      ) : (
        <>
          <p className="muted">
            1 {base} on <strong>{formatDate(actual || date)}</strong> vs today
            {actual && actual !== date ? ' (nearest published day)' : ''}
          </p>
          <ul className="tm-list">
            {codes.map((c) => {
              const then = thenMap[c];
              const now = nowMap?.[c];
              const ch = then && now ? ((now - then) / then) * 100 : null;
              return (
                <li key={c}>
                  <span className="cell-cur">
                    <Flag cur={currencies.map[c]} size={22} />
                    <strong>{c}</strong>
                  </span>
                  <span className="num">{then ? formatNumber(then) : '—'}</span>
                  <span className={`num ${ch === null ? '' : ch >= 0 ? 'up' : 'down'}`}>
                    {ch === null ? '—' : `${ch >= 0 ? '▲' : '▼'} ${formatPct(ch)}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
