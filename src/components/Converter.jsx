import { getRate } from '../api/frankfurter.js';
import { useAsync } from '../hooks/useAsync.js';
import { formatDate, formatNumber, parseAmount } from '../lib/format.js';
import CurrencySelect from './CurrencySelect.jsx';
import { CardLoading, ErrorBox } from './States.jsx';

export default function Converter({ currencies, from, to, amount, setFrom, setTo, setAmount }) {
  const pair = useAsync(
    () => (from === to ? Promise.resolve({ rate: 1, date: null }) : getRate(from, to)),
    [from, to]
  );

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const onAmount = (e) => {
    const v = e.target.value.replace(/[^\d.,]/g, '').slice(0, 15);
    setAmount(v);
  };

  const rate = pair.data?.rate;
  const result = rate ? parseAmount(amount) * rate : null;
  const fromCur = currencies.map[from];
  const toCur = currencies.map[to];

  return (
    <section className="card converter" aria-labelledby="conv-title" style={{ '--i': 0 }}>
      <h2 id="conv-title" className="card-title">
        Convert
      </h2>

      <label className="field">
        <span className="field-label">Amount</span>
        <input
          className="amount"
          inputMode="decimal"
          autoComplete="off"
          value={amount}
          onChange={onAmount}
          aria-describedby="conv-result"
        />
      </label>

      <div className="pair">
        <CurrencySelect id="from" label="From" value={from} onChange={setFrom} currencies={currencies} />
        <button type="button" className="swap" onClick={swap} aria-label="Swap currencies" title="Swap currencies">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4" />
          </svg>
        </button>
        <CurrencySelect id="to" label="To" value={to} onChange={setTo} currencies={currencies} />
      </div>

      <div className="result" id="conv-result" aria-live="polite">
        {pair.status === 'error' && !rate ? (
          <ErrorBox error={pair.error} onRetry={pair.reload} />
        ) : !rate ? (
          <CardLoading h={110} label="Loading rate…" />
        ) : (
          <>
            <p className="result-from">
              {formatNumber(parseAmount(amount))} {fromCur?.name || from} =
            </p>
            <p className="result-main" key={`${from}${to}${amount}`}>
              {formatNumber(result)} <span>{to}</span>
            </p>
            <p className="result-sub">
              1 {from} = {formatNumber(rate)} {to}
              <br />1 {to} = {formatNumber(1 / rate)} {from}
            </p>
            {pair.data.date && (
              <p className="result-date">
                {toCur?.name || to} · rates as of {formatDate(pair.data.date)}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
