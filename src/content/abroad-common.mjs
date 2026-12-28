// Prices and number formatting shared by the pages for neighbouring countries (abroad.mjs, abroad-local.mjs).
// Our prices come from src/lib/prices.mjs and are converted to tenge, somoni and som with RATES there.
import { PRICES, CONSTRUCTION, RATES, localPrice, num } from '../lib/prices.mjs';

export const NB = '\u00a0';
export const price = (key, size) => PRICES.find((p) => p.key === key).rows.find((r) => r[0] === size)[1];
export const XS = price('parus', '200×60');
export const M = price('parus', '280×70');
export const C = CONSTRUCTION;
export const CANVAS_M = M - C;
export const DOUBLE_M = CANVAS_M * 2 + C;
export const F150 = price('flag', '150×100');
export const F225 = price('flag', '225×150');
export const F300 = price('flag', '300×150');
export const SIGN = 3000000; // simple signboard, from 3 mln sum (owner 23.11.2026)

// Currency names per page language: ru, uz, and the city's own language (kk — Kazakh, tg — Tajik, ky — Kyrgyz).
export const CUR = {
  KZT: { ru: '₸', uz: 'tenge', kk: '₸', col: { ru: 'В тенге', uz: 'Tengeda', kk: 'Теңгемен' } },
  TJS: { ru: 'сомони', uz: 'somoniy', tg: 'сомонӣ', col: { ru: 'В сомони', uz: 'Somoniyda', tg: 'Бо сомонӣ' } },
  KGS: { ru: 'сом', uz: 'som', ky: 'сом', col: { ru: 'В сомах', uz: "Qirg'iz somida", ky: 'Сом менен' } },
};
// «сум» in each page language.
const SUM_WORD = { ru: 'сум', uz: "so'm", kk: 'сум', tg: 'сӯм', ky: 'сум' };
export const n = (v) => num(v).replace(/ /g, NB);
export const sum = (uzs, lang) => `${n(uzs)}${NB}${SUM_WORD[lang]}`;
export const lp = (uzs, code, lang) => `≈${NB}${n(localPrice(uzs, code))}${NB}${CUR[code][lang]}`;
// Big sums (a signboard) are rounded more coarsely: ≈ 112 000 ₸, not ≈ 112 400 ₸.
export const COARSE = { KZT: 1000, TJS: 10, KGS: 100 };
export const lpRound = (uzs, code, lang) => `≈${NB}${n(Math.round(uzs / RATES[code].uzs / COARSE[code]) * COARSE[code])}${NB}${CUR[code][lang]}`;
export const ratesDate = () => {
  const [y, m, d] = RATES.date.split('-');
  return `${d}.${m}.${y}`;
};
// Difference between a competitor's price range and ours, rounded to 1 000 / 100 units.
export const diff = (lo, hi, uzs, code, step, lang) => `${n(Math.round((lo - localPrice(uzs, code)) / step) * step)}–${n(Math.round((hi - localPrice(uzs, code)) / step) * step)}${NB}${CUR[code][lang]}`;

export { RATES, localPrice };
