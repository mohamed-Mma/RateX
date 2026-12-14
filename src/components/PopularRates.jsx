import { getRatesByBase, rowsToMap } from '../api/frankfurter.js';
import { useAsync } from '../hooks/useAsync.js';
import { POPULAR } from '../lib/countries.js';
import { formatDate, formatNumber } from '../lib/format.js';
import Flag from './Flag.jsx';
import { CardLoading, ErrorBox } from './States.jsx';

export default function PopularRates({ currencies, base, to, onPick }) {
  const q = useAsync(() => getRatesByBase(base), [base]);
  const rates = q.data ? rowsToMap(q.data) : null;
  const codes = POPULAR.filter((c) => c !== base && currencies.map[c]).slice(0, 8);

  return (
    <section aria-labelledby="pop-title" className="popular">
      <div className="section-head">
        <h2 id="pop-title" className="card-title">
          1 {base} buys
        </h2>
        {q.data?.[0]?.date && <span className="muted">as of {formatDate(q.data[0].date)}</span>}
      </div>
      {q.status === 'error' && !rates ? (
        <ErrorBox error={q.error} onRetry={q.reload} />
      ) : !rates ? (
        <CardLoading h={120} label="Loading popular rates…" />
      ) : (
        <ul className="rate-grid">
          {codes.map((code, i) => (
            <li key={code} style={{ '--i': i }}>
              <button
                type="button"
                className={`rate-card${code === to ? ' is-active' : ''}`}
                onClick={() => onPick(code)}
                aria-pressed={code === to}
                aria-label={`1 ${base} equals ${formatNumber(rates[code])} ${code}. Select ${code}`}
              >
                <span className="rate-card-top">
                  <Flag cur={currencies.map[code]} size={24} />
                  <strong>{code}</strong>
                </span>
                <span className="rate-card-val">{rates[code] ? formatNumber(rates[code]) : '—'}</span>
                <small>{currencies.map[code]?.name}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
