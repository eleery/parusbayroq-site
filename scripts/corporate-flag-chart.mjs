// "Corporate flag: where and which": building facade (classic flag on the building's flagpole),
// office (small flag-sail XS/S for a low ceiling) and events / entrance (flag-sail M).
// Facts (knowledge.md): classic flags have a pocket and loops for standard flagpoles and come without a pole;
// XS and S are for offices where the ceiling is low; M is the go-to size; setup about 2 minutes without tools,
// moved to another spot in a minute. Prices come from src/lib/prices.mjs.
// node scripts/corporate-flag-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { PRICES, num } from '../src/lib/prices.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: corporate-flag-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const price = (key, size) => PRICES.find((p) => p.key === key).rows.find((r) => r[0] === size)[1];
const cm = lang === 'ru' ? 'см' : 'sm';
const cur = lang === 'ru' ? 'сум' : "so'm";
const row = (key, size) => [`${size} ${cm}`, `${num(price(key, size))} ${cur}`];

const T = {
  ru: { title: 'Корпоративный флаг: где и какой', sub: 'Один логотип — три задачи. Макет делаем бесплатно',
        logo: ['Ваш', 'логотип'], logoSize: 17, logoLine: 'Ваш логотип', ceiling: 'потолок',
        cards: [
          { h: 'Фасад здания', t: 'Классический флаг на флагшток', rows: [row('flag', '150×100'), row('flag', '225×150')], n: ['Карман и петли — под стандартный флагшток', 'Цена — за полотно, без флагштока'] },
          { h: 'Офис и ресепшен', t: 'Флаг-парус XS или S', rows: [row('parus', '200×60'), row('parus', '220×65')], n: ['Для помещений с невысоким потолком', 'Цена — вместе с конструкцией'] },
          { h: 'Вход и мероприятия', t: 'Флаг-парус M — ходовой размер', rows: [row('parus', '280×70')], n: ['Ставится за 2 минуты, без инструментов', 'Переставить на новое место — за минуту'] },
        ] },
  uz: { title: 'Logotipli bayroq: qayerga qaysi biri', sub: 'Bitta logotip — uchta vazifa. Maketni bepul qilamiz',
        logo: ['Logotipingiz'], logoSize: 13, logoLine: 'Logotipingiz', ceiling: 'shift',
        cards: [
          { h: 'Bino fasadi', t: 'Flagshtok uchun klassik bayroq', rows: [row('flag', '150×100'), row('flag', '225×150')], n: ["Standart flagshtok uchun cho'ntak va ilmoqchalar", 'Narx — mato uchun, flagshtoksiz'] },
          { h: 'Ofis va resepshn', t: 'XS yoki S parus bayroq', rows: [row('parus', '200×60'), row('parus', '220×65')], n: ['Shifti past xonalar uchun', 'Narx — konstruksiya bilan'] },
          { h: 'Kirish va tadbirlar', t: 'M parus bayroq — eng ommabop', rows: [row('parus', '280×70')], n: ["2 daqiqada o'rnatiladi, asbobsiz", "Bir daqiqada boshqa joyga ko'chadi"] },
        ] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);
const NAVY = '#1f3a8a', ORANGE = '#ff7a1a';

// the same made-up client emblem as on the photos: a rounded square with an arrow pointing up and right
const emblem = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="#fff"/><rect x="-17" y="-17" width="34" height="34" rx="7" fill="${NAVY}"/><path d="M-12,14 L10,-8 M-4,-10 H11 V5" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
const label = (x, y, lines, size) => lines.map((s, i) => `<text x="${x}" y="${y + i * (size + 4)}" text-anchor="middle" font-family="YS" font-weight="700" font-size="${size}" fill="#fff">${s}</text>`).join('');

// card geometry
const CW = 480, CG = 28, CX0 = (W - 3 * CW - 2 * CG) / 2, CT = 170, ART = 400, GROUND = CT + ART + 10;
const cx = (i) => CX0 + i * (CW + CG) + CW / 2;

// 1. classic flag on a building flagpole, gently waving
const classic = (x) => {
  const L = x - 120, T0 = CT + 70, FWc = 250, FHc = 165;
  const wave = `M${L},${T0} C${L + 70},${T0 - 14} ${L + 150},${T0 + 14} ${L + FWc},${T0 + 2} L${L + FWc},${T0 + FHc + 2} C${L + 150},${T0 + FHc + 14} ${L + 70},${T0 + FHc - 14} ${L},${T0 + FHc} Z`;
  return `<rect x="${x - 220}" y="${CT + 26}" width="80" height="${GROUND - CT - 26}" fill="#dfe4ea"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${x - 208}" y="${CT + 50 + k * 72}" width="56" height="40" rx="3" fill="#b9c4d0"/>`).join('')}
    <line x1="${L - 4}" y1="${CT + 30}" x2="${L - 4}" y2="${GROUND}" stroke="#8b939c" stroke-width="7" stroke-linecap="round"/><circle cx="${L - 4}" cy="${CT + 28}" r="7" fill="#8b939c"/>
    <clipPath id="cf"><path d="${wave}"/></clipPath>
    <g clip-path="url(#cf)"><rect x="${L}" y="${T0 - 20}" width="${FWc}" height="${FHc + 40}" fill="${NAVY}"/><rect x="${L}" y="${T0 + FHc - 20}" width="${FWc}" height="30" fill="${ORANGE}"/>
      ${emblem(L + FWc / 2, T0 + 46, 0.8)}${label(L + FWc / 2, T0 + 106, [T.logoLine], 24)}</g>
    <path d="${wave}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
    <line x1="${L - 4}" y1="${T0 + 6}" x2="${L + 4}" y2="${T0 + 6}" stroke="#555" stroke-width="3"/><line x1="${L - 4}" y1="${T0 + FHc - 6}" x2="${L + 4}" y2="${T0 + FHc - 6}" stroke="#555" stroke-width="3"/>`;
};

// flag-sail: pole on the left, curved top, barrel at the bottom
const sail = (id, L, top, FW, FH, size) => {
  const p = `M${L},${top + 34} Q${L},${top} ${L + FW * 0.55},${top + 4} Q${L + FW},${top + 12} ${L + FW},${top + 74} L${L + FW * 0.92},${top + FH} L${L},${top + FH} Z`;
  return `<clipPath id="${id}"><path d="${p}"/></clipPath>
    <line x1="${L - 3}" y1="${top + 28}" x2="${L - 3}" y2="${GROUND - 8}" stroke="#8b939c" stroke-width="5" stroke-linecap="round"/>
    <path d="M${L - 3},${top + 30} Q${L - 2},${top - 4} ${L + FW * 0.6},${top + 2}" fill="none" stroke="#8b939c" stroke-width="4"/>
    <g clip-path="url(#${id})"><rect x="${L}" y="${top - 10}" width="${FW + 10}" height="${FH + 20}" fill="${NAVY}"/>
      ${emblem(L + FW / 2, top + FH * 0.2, size * 0.62)}${label(L + FW / 2, top + FH * 0.42, T.logo, Math.round(T.logoSize * size))}
      <path d="M${L},${top + FH * 0.8} Q${L + FW * 0.5},${top + FH * 0.72} ${L + FW},${top + FH * 0.76} V${top + FH * 0.82} Q${L + FW * 0.5},${top + FH * 0.78} ${L},${top + FH * 0.86} Z" fill="#fff"/>
      <path d="M${L},${top + FH * 0.88} Q${L + FW * 0.5},${top + FH * 0.8} ${L + FW},${top + FH * 0.84} V${top + FH * 0.9} Q${L + FW * 0.5},${top + FH * 0.86} ${L},${top + FH * 0.94} Z" fill="${ORANGE}"/></g>
    <path d="${p}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
    <ellipse cx="${L - 3}" cy="${GROUND - 4}" rx="34" ry="10" fill="#22272d"/>`;
};

const office = (x) => `<line x1="${x - 190}" y1="${CT + 110}" x2="${x + 190}" y2="${CT + 110}" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="10 8"/>
  <text x="${x + 186}" y="${CT + 100}" text-anchor="end" font-family="YS" font-size="18" fill="#7b8794">${T.ceiling}</text>
  ${sail('s1', x - 110, GROUND - 55 - 210, 88, 210, 0.95)}
  <rect x="${x + 10}" y="${GROUND - 92}" width="170" height="92" rx="6" fill="#d5dbe2"/><rect x="${x + 4}" y="${GROUND - 100}" width="182" height="12" rx="4" fill="#b9c4d0"/>`;
const event = (x) => `${sail('s2', x - 140, GROUND - 65 - 285, 100, 285, 1.05)}${sail('s3', x + 50, GROUND - 65 - 285, 100, 285, 1.05)}`;

const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${[0, 1, 2].map((i) => `<rect x="${cx(i) - CW / 2}" y="${CT}" width="${CW}" height="${H - CT - 56}" rx="20" fill="#fff"/><line x1="${cx(i) - CW / 2 + 24}" y1="${GROUND}" x2="${cx(i) + CW / 2 - 24}" y2="${GROUND}" stroke="#d5dbe2" stroke-width="3"/>`).join('')}
  ${classic(cx(0))}${office(cx(1))}${event(cx(2))}
</svg>`;

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: YS; src: url('${font('YSDisplay-Bold.woff2')}'); font-weight: 700; }
@font-face { font-family: YS; src: url('${font('YSDisplay-Regular.woff2')}'); font-weight: 400; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; font-family: YS, sans-serif; color: #111920; background: #f4f6f8; }
h1 { position: absolute; left: ${CX0}px; top: 40px; font-size: 44px; letter-spacing: -.01em; }
.sub { position: absolute; left: ${CX0 + 2}px; top: 100px; font-size: 22px; color: #5b6774; }
.brand { position: absolute; right: ${CX0}px; top: 48px; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 700; }
.brand i { font-style: normal; color: #FF6A00; } .brand .ic { width: 26px; height: 26px; display: block; flex: none; }
body > svg { position: absolute; inset: 0; }
.info { position: absolute; top: ${GROUND + 16}px; width: ${CW - 48}px; }
.info h2 { font-size: 27px; } .info .t { font-size: 20px; color: #5b6774; margin-top: 2px; }
.info .rows { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
.info .r { display: flex; justify-content: space-between; font-size: 22px; padding: 6px 12px; background: #fff4ea; border-radius: 10px; }
.info .r b { color: #d95a00; }
.info ul { margin-top: 10px; padding-left: 20px; font-size: 18px; color: #46525e; } .info li { margin-top: 3px; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
${T.cards.map((c, i) => `<div class="info" style="left:${cx(i) - CW / 2 + 24}px"><h2>${c.h}</h2><div class="t">${c.t}</div>
  <div class="rows">${c.rows.map(([s, p]) => `<div class="r"><span>${s}</span><b>${p}</b></div>`).join('')}</div>
  <ul>${c.n.map((n) => `<li>${n}</li>`).join('')}</ul></div>`).join('')}
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'corp-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
const overflow = await p.evaluate(() => [...document.querySelectorAll('.info')].map((e) => e.getBoundingClientRect().bottom));
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out, 'info bottoms:', overflow.map(Math.round).join(','));
