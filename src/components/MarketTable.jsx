import { useMemo, useState } from 'react';
import { getAllRates, getRatesByBase, rowsToMap } from '../api/frankfurter.js';
import { useAsync } from '../hooks/useAsync.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { formatDate, formatNumber } from '../lib/format.js';
import CurrencySelect from './CurrencySelect.jsx';
import Flag from './Flag.jsx';
import { CardLoading, ErrorBox } from './States.jsx';

const TYPES = [
  ['all', 'All'],
  ['currency', 'Fiat'],
  ['crypto', 'Crypto'],
  ['metal', 'Metals'],
];

export default function MarketTable({ currencies, onPick }) {
  const [base, setBase] = useLocalStorage('marketBase', 'EUR');
  const [type, setType] = useState('all');
  const [q, setQ] = useState('');
  const [showAll, setShowAll] = useState(false);

  // EUR is the API default -> GET /v2/rates ; any other base -> GET /v2/rates?base=XXX
  const res = useAsync(() => (base === 'EUR' ? getAllRates() : getRatesByBase(base)), [base]);

  const rows = useMemo(() => {
    const rates = res.data ? rowsToMap(res.data) : {};
    const s = q.trim().toLowerCase();
    return currencies.list.filter(
      (c) =>
        rates[c.code] &&
        c.code !== base &&
        (type === 'all' || c.type === type) &&
        (!s || c.code.toLowerCase().includes(s) || c.name.toLowerCase().includes(s) || c.country.toLowerCase().includes(s))
    ).map((c) => ({ ...c, rate: rates[c.code] }));
  }, [res.data, currencies, base, type, q]);

  const shown = showAll || q ? rows : rows.slice(0, 12);

  return (
    <section className="card" aria-labelledby="mkt-title" style={{ '--i': 3 }}>
      <div className="section-head">
        <h2 id="mkt-title" className="card-title">
          Market rates
        </h2>
        {res.data?.[0]?.date && <span className="muted">as of {formatDate(res.data[0].date)}</span>}
      </div>

      <div className="mkt-tools">
        <CurrencySelect id="mkt-base" label="Base" value={base} onChange={setBase} currencies={currencies} />
        <label className="field">
          <span className="field-label">Search</span>
          <input className="input" type="search" placeholder="Code, name or country" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <div className="seg" role="group" aria-label="Filter by type">
        {TYPES.map(([k, label]) => (
          <button key={k} type="button" aria-pressed={type === k} className={type === k ? 'is-on' : ''} onClick={() => setType(k)}>
            {label}
          </button>
        ))}
      </div>

      {res.status === 'error' && !res.data ? (
        <ErrorBox error={res.error} onRetry={res.reload} />
      ) : !res.data ? (
        <CardLoading h={260} label="Loading market rates…" />
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Exchange rates for 1 {base}</caption>
              <thead>
                <tr>
                  <th scope="col">Currency</th>
                  <th scope="col" className="num">
                    1 {base} =
                  </th>
                  <th scope="col">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => (
                  <tr key={r.code}>
                    <td>
                      <span className="cell-cur">
                        <Flag cur={r} size={24} />
                        <span>
                          <strong>{r.code}</strong>
                          <small>{r.name}</small>
                        </span>
                      </span>
                    </td>
                    <td className="num">{formatNumber(r.rate)}</td>
                    <td className="act">
                      <button type="button" className="btn btn-sm" onClick={() => onPick(base, r.code)} aria-label={`Convert ${base} to ${r.code}`}>
                        Convert
                      </button>
                    </td>
                  </tr>
                ))}
                {!shown.length && (
                  <tr>
                    <td colSpan="3" className="muted pad">
                      Nothing matches your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {!showAll && !q && rows.length > 12 && (
            <button type="button" className="btn btn-block" onClick={() => setShowAll(true)}>
              Show all {rows.length} currencies
            </button>
          )}
        </>
      )}
    </section>
  );
}
