import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { getCurrencies } from './api/frankfurter.js';
import Converter from './components/Converter.jsx';
import Logo from './components/Logo.jsx';
import PopularRates from './components/PopularRates.jsx';
import { CardLoading, ErrorBox } from './components/States.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useAsync } from './hooks/useAsync.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { buildCurrencies } from './lib/currencies.js';

// Heavy / below-the-fold pieces are code-split and loaded on demand.
const HistoryChart = lazy(() => import('./components/HistoryChart.jsx'));
const MarketTable = lazy(() => import('./components/MarketTable.jsx'));
const TimeMachine = lazy(() => import('./components/TimeMachine.jsx'));

export default function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [from, setFrom] = useLocalStorage('from', 'USD');
  const [to, setTo] = useLocalStorage('to', 'EGP');
  const [amount, setAmount] = useLocalStorage('amount', '1');
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
  }, [theme]);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  const cur = useAsync(getCurrencies, []);
  const currencies = useMemo(() => (cur.data ? buildCurrencies(cur.data) : null), [cur.data]);

  // Guard against a saved code that the API no longer lists.
  useEffect(() => {
    if (!currencies) return;
    if (!currencies.map[from]) setFrom('USD');
    if (!currencies.map[to]) setTo('EGP');
  }, [currencies]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (f, t) => {
    if (f) setFrom(f);
    if (t) setTo(t);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <div className="wrap topbar-in">
          <a className="brand" href="./" aria-label="RateX home">
            <Logo />
            <span>
              Rate<b>X</b>
            </span>
          </a>
          <div className="topbar-right">
            <span className={`pill ${online ? 'pill-on' : 'pill-off'}`} role="status">
              <i aria-hidden="true" />
              {online ? 'Live' : 'Offline · cached'}
            </span>
            <ThemeToggle theme={theme} onChange={setTheme} />
          </div>
        </div>
      </header>

      <main id="main" className="wrap">
        <section className="hero">
          <h1>Know the rate. Move the money.</h1>
          <p>Live and historical exchange rates for major currencies, crypto and metals — fast, free and works offline.</p>
        </section>

        {cur.status === 'error' && !currencies ? (
          <ErrorBox error={cur.error} onRetry={cur.reload} />
        ) : !currencies ? (
          <CardLoading h={420} label="Loading currencies…" />
        ) : (
          <>
            <div className="grid-top">
              <Converter currencies={currencies} from={from} to={to} amount={amount} setFrom={setFrom} setTo={setTo} setAmount={setAmount} />
              <Suspense fallback={<CardLoading h={420} label="Loading chart…" />}>
                <HistoryChart from={from} to={to} />
              </Suspense>
            </div>

            <PopularRates currencies={currencies} base={from} to={to} onPick={setTo} />

            <div className="grid-bottom">
              <Suspense fallback={<CardLoading h={420} />}>
                <MarketTable currencies={currencies} onPick={pick} />
              </Suspense>
              <Suspense fallback={<CardLoading h={420} />}>
                <TimeMachine currencies={currencies} base={from} />
              </Suspense>
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <div className="wrap">
          <p>
            Rates by <a href="https://frankfurter.dev" target="_blank" rel="noreferrer">Frankfurter</a> (central-bank &amp; market data). For information only — not financial advice; actual
            rates at banks and exchanges differ.
          </p>
          <p>
            <a href="https://github.com/mohamed-Mma/RateX" target="_blank" rel="noreferrer">RateX</a> · MIT License · Flags by{' '}
            <a href="https://flagcdn.com" target="_blank" rel="noreferrer">FlagCDN</a>
          </p>
        </div>
      </footer>
    </>
  );
}
