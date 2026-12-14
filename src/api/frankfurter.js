// Frankfurter v2 client - keyless, CORS-enabled, safe for a static site.
// Two cache layers: in-memory (per session) + localStorage (survives reloads / offline).
const BASE = 'https://api.frankfurter.dev/v2';
const LS_PREFIX = 'ratex:cache:';
const mem = new Map();
const inflight = new Map();

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function readLS(key) {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeLS(key, entry) {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(entry));
  } catch {
    /* storage full or blocked - caching is optional */
  }
}

async function request(path, { ttl = 10 * MIN, persist = false } = {}) {
  const now = Date.now();
  const cached = mem.get(path) || (persist ? readLS(path) : null);
  if (cached && now - cached.t < ttl) {
    mem.set(path, cached);
    return cached.data;
  }
  if (inflight.has(path)) return inflight.get(path);

  const job = (async () => {
    try {
      const res = await fetch(BASE + path, { headers: { Accept: 'application/json' } });
      if (!res.ok) {
        let detail = '';
        try {
          detail = (await res.json()).message || '';
        } catch {
          /* ignore body parse errors */
        }
        throw new ApiError(detail || `Request failed (${res.status})`, res.status);
      }
      const data = await res.json();
      const entry = { t: Date.now(), data };
      mem.set(path, entry);
      if (persist) writeLS(path, entry);
      return data;
    } catch (err) {
      // Network down or API error: fall back to the last good copy if we have one.
      if (cached) return cached.data;
      if (err instanceof ApiError) throw err;
      throw new ApiError('Network error - check your connection and try again.');
    } finally {
      inflight.delete(path);
    }
  })();

  inflight.set(path, job);
  return job;
}

/** 1. All rates (default base: EUR)            GET /v2/rates */
export const getAllRates = () => request('/rates', { persist: true });

/** 2. All rates against a base, e.g. USD        GET /v2/rates?base=USD */
export const getRatesByBase = (base) => request(`/rates?base=${base}`, { persist: true });

/** 3. One pair, e.g. USD -> EGP                 GET /v2/rate/USD/EGP */
export const getRate = (from, to) => request(`/rate/${from}/${to}`, { persist: true });

/** 4. Available currencies                      GET /v2/currencies */
export const getCurrencies = () => request('/currencies', { ttl: DAY, persist: true });

/** 5. Rates on a specific date                  GET /v2/rates?date=YYYY-MM-DD */
export const getRatesOnDate = (date, base = 'EUR') =>
  request(`/rates?date=${date}${base === 'EUR' ? '' : `&base=${base}`}`, {
    ttl: 30 * DAY,
    persist: true,
  });

/** 6. Historical series for one pair            GET /v2/rates?from=..&to=..&base=..&quotes=.. */
export const getHistory = ({ from, to, base, quote, group }) =>
  request(
    `/rates?from=${from}&to=${to}&base=${base}&quotes=${quote}${group ? `&group=${group}` : ''}`,
    { ttl: HOUR, persist: true }
  );

/** [{date, base, quote, rate}] -> { EUR: 0.87, ... } */
export const rowsToMap = (rows) =>
  Object.fromEntries((Array.isArray(rows) ? rows : []).map((r) => [r.quote, r.rate]));
