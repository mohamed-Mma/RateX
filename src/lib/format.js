export function formatNumber(n) {
  if (!Number.isFinite(n)) return '—';
  const a = Math.abs(n);
  if (a === 0) return '0';
  if (a >= 1000) return new Intl.NumberFormat('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  if (a >= 1) return new Intl.NumberFormat('en', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(n);
  return new Intl.NumberFormat('en', { maximumSignificantDigits: 5 }).format(n);
}

export const formatPct = (n) => `${n > 0 ? '+' : ''}${n.toFixed(2)}%`;

export function formatDate(iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!iso) return '';
  return new Intl.DateTimeFormat('en', { ...opts, timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

export const toISO = (d) => d.toISOString().slice(0, 10);

export function daysAgo(n) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return toISO(d);
}

export function parseAmount(s) {
  const n = parseFloat(String(s).replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
}

let regionNames;
export function countryName(cc) {
  if (!cc) return '';
  try {
    regionNames = regionNames || new Intl.DisplayNames(['en'], { type: 'region' });
    return regionNames.of(cc.toUpperCase()) || '';
  } catch {
    return '';
  }
}
