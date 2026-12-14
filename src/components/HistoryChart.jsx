import { useMemo } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { getHistory } from '../api/frankfurter.js';
import { useAsync } from '../hooks/useAsync.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { daysAgo, formatDate, formatNumber, formatPct, toISO } from '../lib/format.js';
import { CardLoading, ErrorBox } from './States.jsx';

const RANGES = { '1M': 30, '3M': 90, '6M': 182, '1Y': 365, '5Y': 1826 };

function ChartTip({ active, payload, base, quote }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="tip">
      <small>{formatDate(p.date)}</small>
      <strong>
        1 {base} = {formatNumber(p.rate)} {quote}
      </strong>
    </div>
  );
}

export default function HistoryChart({ from, to }) {
  const [range, setRange] = useLocalStorage('range', '3M');
  const same = from === to;

  const q = useAsync(
    () =>
      same
        ? Promise.resolve([])
        : getHistory({
            from: daysAgo(RANGES[range]),
            to: toISO(new Date()),
            base: from,
            quote: to,
            group: range === '5Y' ? 'week' : undefined,
          }),
    [from, to, range]
  );

  const data = useMemo(
    () =>
      (Array.isArray(q.data) ? q.data : [])
        .map((r) => ({ date: r.date, rate: r.rate }))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [q.data]
  );

  const stats = useMemo(() => {
    if (data.length < 2) return null;
    const rates = data.map((d) => d.rate);
    const first = rates[0];
    const last = rates[rates.length - 1];
    return { last, change: ((last - first) / first) * 100, high: Math.max(...rates), low: Math.min(...rates) };
  }, [data]);

  const tick = (iso) =>
    formatDate(iso, range === '5Y' || range === '1Y' ? { month: 'short', year: '2-digit' } : { day: 'numeric', month: 'short' });

  return (
    <section className="card chart-card" aria-labelledby="chart-title" style={{ '--i': 1 }}>
      <div className="section-head">
        <h2 id="chart-title" className="card-title">
          {from} → {to} history
        </h2>
        <div className="seg" role="group" aria-label="Chart range">
          {Object.keys(RANGES).map((r) => (
            <button key={r} type="button" aria-pressed={r === range} className={r === range ? 'is-on' : ''} onClick={() => setRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {same ? (
        <p className="muted pad">Pick two different currencies to see a history chart.</p>
      ) : q.status === 'error' && !data.length ? (
        <ErrorBox error={q.error} onRetry={q.reload} />
      ) : !data.length && q.status === 'loading' ? (
        <CardLoading h={300} label="Loading chart…" />
      ) : !data.length ? (
        <p className="muted pad">No historical data for this pair and range.</p>
      ) : (
        <>
          {stats && (
            <dl className="stats">
              <div>
                <dt>Latest</dt>
                <dd>{formatNumber(stats.last)}</dd>
              </div>
              <div>
                <dt>Change</dt>
                <dd className={stats.change >= 0 ? 'up' : 'down'}>
                  {stats.change >= 0 ? '▲' : '▼'} {formatPct(stats.change)}
                </dd>
              </div>
              <div>
                <dt>High</dt>
                <dd>{formatNumber(stats.high)}</dd>
              </div>
              <div>
                <dt>Low</dt>
                <dd>{formatNumber(stats.low)}</dd>
              </div>
            </dl>
          )}
          <div
            className="chart"
            role="img"
            aria-label={`Line chart of ${from} to ${to} exchange rate over ${range}. ${
              stats ? `Latest ${formatNumber(stats.last)}, change ${formatPct(stats.change)}.` : ''
            }`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 5" vertical={false} />
                <XAxis dataKey="date" tickFormatter={tick} minTickGap={48} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
                <YAxis
                  domain={['auto', 'auto']}
                  tickFormatter={(v) => formatNumber(v)}
                  width={64}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'var(--muted)', fontSize: 12 }}
                />
                <Tooltip content={<ChartTip base={from} quote={to} />} cursor={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="rate" stroke="var(--accent)" strokeWidth={2.5} fill="var(--accent)" fillOpacity={0.1} dot={false} activeDot={{ r: 5, strokeWidth: 0, fill: 'var(--accent)' }} animationDuration={700} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </section>
  );
}
