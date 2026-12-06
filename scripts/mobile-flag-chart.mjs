// "Mobile flag: one flag, many places": the same flag-sail M on weekdays at your own point, at a weekend fair
// and at an event, plus the travel facts. Facts (knowledge.md): about 1.5 kg to carry without water, a 22 l barrel
// filled on site with water or sand, setup about 2 minutes without tools, moved to another spot in a minute.
// Prices come from src/lib/prices.mjs.
// node scripts/mobile-flag-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { PRICES, num } from '../src/lib/prices.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: mobile-flag-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const priceM = num(PRICES.find((p) => p.key === 'parus').rows.find((r) => r[0] === '280×70')[1]);

const T = {
  ru: { title: 'Мобильный флаг: один флаг — много мест', sub: `Флаг-парус M с конструкцией — ${priceM} сум. Возите с собой и ставьте, где торгуете`,
        cards: [
          { d: 'Будни', h: 'У своей точки', t: 'Магазин, кафе, мастерская' },
          { d: 'Выходные', h: 'На ярмарке', t: 'Рядом с палаткой или прилавком' },
          { d: 'Праздник', h: 'На мероприятии', t: 'Вход, сцена, место встречи' },
        ],
        facts: [['≈1,5 кг', 'вес в дороге — без воды'], ['22 л', 'бочку заполняете на месте водой или песком'], ['2 мин', 'собрать без инструментов'], ['1 мин', 'переставить на новое место']] },
  uz: { title: 'Mobil bayroq: bitta bayroq — ko\'p joy', sub: `Konstruksiyali M parus bayroq — ${priceM} so'm. O'zingiz bilan olib yurasiz va savdo qilgan joyga qo'yasiz`,
        cards: [
          { d: 'Ish kunlari', h: 'O\'z joyingizda', t: 'Do\'kon, kafe, ustaxona' },
          { d: 'Dam olish kunlari', h: 'Yarmarkada', t: 'Chodir yoki rasta yonida' },
          { d: 'Bayram', h: 'Tadbirda', t: 'Kirish, sahna, uchrashuv joyi' },
        ],
        facts: [['≈1,5 kg', 'yo\'lda vazni — suvsiz'], ['22 l', 'bochkani joyida suv yoki qum bilan to\'ldirasiz'], ['2 daqiqa', 'asbobsiz yig\'iladi'], ['1 daqiqa', 'yangi joyga ko\'chiriladi']] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);
const NAVY = '#1f3a8a', ORANGE = '#ff7a1a';

// the same made-up client emblem as on the corporate scheme: a rounded square with an arrow pointing up and right
const emblem = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="#fff"/><rect x="-17" y="-17" width="34" height="34" rx="7" fill="${NAVY}"/><path d="M-12,14 L10,-8 M-4,-10 H11 V5" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;

// card geometry
const CW = 440, CG = 70, CX0 = (W - 3 * CW - 2 * CG) / 2, CT = 170, ART = 400, GROUND = CT + ART;
const cx = (i) => CX0 + i * (CW + CG) + CW / 2;

// flag-sail: pole on the left, curved top, barrel at the bottom (the same flag in every card)
const sail = (id, L) => {
  const FW = 100, FH = 280, top = GROUND - 60 - FH;
  const p = `M${L},${top + 34} Q${L},${top} ${L + FW * 0.55},${top + 4} Q${L + FW},${top + 12} ${L + FW},${top + 74} L${L + FW * 0.92},${top + FH} L${L},${top + FH} Z`;
  return `<clipPath id="${id}"><path d="${p}"/></clipPath>
    <line x1="${L - 3}" y1="${top + 28}" x2="${L - 3}" y2="${GROUND - 8}" stroke="#8b939c" stroke-width="5" stroke-linecap="round"/>
    <path d="M${L - 3},${top + 30} Q${L - 2},${top - 4} ${L + FW * 0.6},${top + 2}" fill="none" stroke="#8b939c" stroke-width="4"/>
    <g clip-path="url(#${id})"><rect x="${L}" y="${top - 10}" width="${FW + 10}" height="${FH + 20}" fill="${ORANGE}"/>
      ${emblem(L + FW / 2, top + FH * 0.22, 0.62)}
      <rect x="${L + 18}" y="${top + FH * 0.36}" width="${FW - 36}" height="9" rx="4" fill="#fff"/><rect x="${L + 24}" y="${top + FH * 0.36 + 18}" width="${FW - 48}" height="9" rx="4" fill="#fff"/>
      <path d="M${L},${top + FH * 0.8} Q${L + FW * 0.5},${top + FH * 0.72} ${L + FW},${top + FH * 0.76} V${top + FH * 0.84} Q${L + FW * 0.5},${top + FH * 0.8} ${L},${top + FH * 0.88} Z" fill="#fff"/>
      <path d="M${L},${top + FH * 0.9} Q${L + FW * 0.5},${top + FH * 0.82} ${L + FW},${top + FH * 0.86} V${top + FH} H${L} Z" fill="${NAVY}"/></g>
    <path d="${p}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
    <rect x="${L - 32}" y="${GROUND - 22}" width="58" height="22" rx="8" fill="#22272d"/>`;
};

// 1. own point: a small shop front with a striped awning
const shop = (x) => `<rect x="${x - 40}" y="${CT + 90}" width="210" height="${GROUND - CT - 90}" fill="#dfe4ea"/>
  ${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${x - 50 + k * 38},${CT + 110} h38 l-6,34 h-26 Z" fill="${k % 2 ? '#fff' : ORANGE}"/>`).join('')}
  <rect x="${x - 20}" y="${CT + 160}" width="70" height="${GROUND - CT - 160}" rx="3" fill="#b9c4d0"/><rect x="${x + 70}" y="${CT + 160}" width="80" height="80" rx="3" fill="#c9d3dd"/>
  ${sail('m1', x - 150)}`;
// 2. weekend fair: a white canopy tent with a counter
const fair = (x) => `<path d="M${x - 40},${CT + 120} L${x + 55},${CT + 70} L${x + 150},${CT + 120} Z" fill="#e8ecf0" stroke="#c3ccd5" stroke-width="2"/>
  <line x1="${x - 34}" y1="${CT + 120}" x2="${x - 34}" y2="${GROUND}" stroke="#a7b1bb" stroke-width="5"/><line x1="${x + 144}" y1="${CT + 120}" x2="${x + 144}" y2="${GROUND}" stroke="#a7b1bb" stroke-width="5"/>
  <rect x="${x - 40}" y="${CT + 120}" width="190" height="16" fill="#d5dbe2"/>
  <rect x="${x - 26}" y="${GROUND - 80}" width="162" height="80" rx="4" fill="#c79a63"/><rect x="${x - 30}" y="${GROUND - 88}" width="170" height="12" rx="3" fill="#a87b48"/>
  ${[0, 1, 2, 3, 4].map((k) => `<rect x="${x - 16 + k * 30}" y="${GROUND - 112}" width="20" height="24" rx="4" fill="#f2b33d"/>`).join('')}
  ${sail('m2', x - 150)}`;
// 3. event: a small stage with bunting
const evt = (x) => `<rect x="${x - 40}" y="${GROUND - 60}" width="200" height="60" rx="4" fill="#c3ccd5"/>
  <line x1="${x - 30}" y1="${GROUND - 60}" x2="${x - 30}" y2="${CT + 70}" stroke="#a7b1bb" stroke-width="5"/><line x1="${x + 150}" y1="${GROUND - 60}" x2="${x + 150}" y2="${CT + 70}" stroke="#a7b1bb" stroke-width="5"/>
  <path d="M${x - 30},${CT + 76} Q${x + 60},${CT + 110} ${x + 150},${CT + 76}" fill="none" stroke="#8b939c" stroke-width="2"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((k) => { const t = (k + 0.5) / 7, px = x - 30 + 180 * t, py = CT + 76 + 4 * 34 * t * (1 - t) * 0.75 + 2; return `<path d="M${px - 9},${py} h18 l-9,20 Z" fill="${[ORANGE, NAVY, '#2fa36b', '#f2b33d'][k % 4]}"/>`; }).join('')}
  <rect x="${x - 10}" y="${CT + 130}" width="140" height="76" rx="6" fill="${NAVY}"/>${emblem(x + 60, CT + 168, 0.7)}
  ${sail('m3', x - 150)}`;

const arrow = (x) => `<path d="M${x - 22},${CT + ART / 2} H${x + 14}" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/><path d="M${x + 8},${CT + ART / 2 - 12} L${x + 22},${CT + ART / 2} L${x + 8},${CT + ART / 2 + 12}" fill="none" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${[0, 1, 2].map((i) => `<rect x="${cx(i) - CW / 2}" y="${CT}" width="${CW}" height="${ART + 130}" rx="20" fill="#fff"/><line x1="${cx(i) - CW / 2 + 24}" y1="${GROUND}" x2="${cx(i) + CW / 2 - 24}" y2="${GROUND}" stroke="#d5dbe2" stroke-width="3"/>`).join('')}
  ${shop(cx(0))}${fair(cx(1))}${evt(cx(2))}
  ${[0, 1].map((i) => arrow(cx(i) + CW / 2 + CG / 2)).join('')}
</svg>`;

const FT = CT + ART + 130 + 26;
const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: YS; src: url('${font('YSDisplay-Bold.woff2')}'); font-weight: 700; }
@font-face { font-family: YS; src: url('${font('YSDisplay-Regular.woff2')}'); font-weight: 400; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; font-family: YS, sans-serif; color: #111920; background: #f4f6f8; }
h1 { position: absolute; left: ${CX0}px; top: 36px; font-size: 44px; letter-spacing: -.01em; }
.sub { position: absolute; left: ${CX0 + 2}px; top: 96px; font-size: 22px; color: #5b6774; }
.brand { position: absolute; right: ${CX0}px; top: 44px; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 700; }
.brand i { font-style: normal; color: #FF6A00; } .brand .ic { width: 26px; height: 26px; display: block; flex: none; }
body > svg { position: absolute; inset: 0; }
.info { position: absolute; top: ${GROUND + 16}px; width: ${CW - 48}px; }
.info .d { display: inline-block; font-size: 17px; font-weight: 700; color: #d95a00; background: #fff4ea; border-radius: 8px; padding: 3px 10px; }
.info h2 { font-size: 27px; margin-top: 6px; } .info .t { font-size: 20px; color: #5b6774; margin-top: 2px; }
.facts { position: absolute; left: ${CX0}px; right: ${CX0}px; top: ${FT}px; display: flex; gap: 16px; }
.facts div { flex: 1; background: #fff; border-radius: 16px; padding: 20px 20px; display: flex; align-items: baseline; gap: 12px; }
.facts b { font-size: 34px; color: ${NAVY}; white-space: nowrap; } .facts span { font-size: 18px; color: #46525e; line-height: 1.2; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
${T.cards.map((c, i) => `<div class="info" style="left:${cx(i) - CW / 2 + 24}px"><span class="d">${c.d}</span><h2>${c.h}</h2><div class="t">${c.t}</div></div>`).join('')}
<div class="facts">${T.facts.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'mobile-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
const overflow = await p.evaluate(() => [...document.querySelectorAll('.info, .facts')].map((e) => e.getBoundingClientRect().bottom));
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out, 'bottoms:', overflow.map(Math.round).join(','));
