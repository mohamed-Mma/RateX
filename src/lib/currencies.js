import { CURRENCY_COUNTRY, POPULAR } from './countries.js';
import { countryName } from './format.js';

/** Turns the raw /v2/currencies array into { list, map } with flag + country info. */
export function buildCurrencies(raw) {
  const list = (Array.isArray(raw) ? raw : []).map((c) => {
    const cc = CURRENCY_COUNTRY[c.iso_code];
    return {
      code: c.iso_code,
      name: c.name,
      symbol: c.symbol,
      type: c.type || 'currency',
      cc,
      country: countryName(cc),
    };
  });
  const rank = (code) => {
    const i = POPULAR.indexOf(code);
    return i === -1 ? 999 : i;
  };
  list.sort((a, b) => rank(a.code) - rank(b.code) || a.code.localeCompare(b.code));
  return { list, map: Object.fromEntries(list.map((c) => [c.code, c])) };
}
