// "New canvas for the holiday, same construction": a regular and a New Year canvas on the same flag-sail,
// plus how to swap the canvas. Facts (knowledge.md): the canvas slides onto the flagpole and is pulled tight,
// a cord at the bottom is tightened; setup takes about 2 minutes without tools; a new M canvas costs 200 000 sum.
// node scripts/canvas-swap-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { PRICES, CONSTRUCTION, num } from '../src/lib/prices.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: canvas-swap-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const canvasM = PRICES.find((p) => p.key === 'parus').rows.find((r) => r[0] === '280×70')[1] - CONSTRUCTION;
const sum = num;

const T = {
  ru: { title: 'Новое полотно к празднику', sub: 'Флаг-парус M: меняем только полотно, конструкция та же',
        f1: ['Магазин'], f2: ['Новогодняя', 'распродажа'], l1: 'Обычное полотно', l2: 'Новогоднее полотно', arrow: 'меняем', same: 'Конструкция одна и та же',
        rows: [['Ослабьте верёвочку внизу', 'она держит нижний край полотна'], ['Снимите старое полотно', 'конструкция остаётся на месте'], ['Наденьте новое и натяните', 'полотно садится на тот же флагшток'], ['Затяните верёвочку — готово', 'без инструментов, за пару минут']],
        notes: [['Полотно M', `${sum(canvasM)} сум`], ['Дизайн', 'бесплатно'], ['Старое полотно', 'сложите до следующего раза']] },
  uz: { title: "Bayramga yangi mato", sub: "M parus bayroq: faqat matosi almashadi, konstruksiya o'sha",
        f1: ["Do'kon"], f2: ['Yangi yil', 'aksiyasi'], l1: 'Oddiy mato', l2: 'Yangi yil matosi', arrow: 'almashtiramiz', same: "Konstruksiya o'sha-o'sha",
        rows: [["Pastdagi ipni bo'shating", "u matoning pastki chetini ushlab turadi"], ["Eski matoni yechib oling", "konstruksiya joyida qoladi"], ["Yangisini kiydirib, torting", "mato o'sha flagshtokka kiyiladi"], ["Ipni tortib bog'lang — tayyor", "asboblarsiz, bir-ikki daqiqada"]],
        notes: [['M mato', `${sum(canvasM)} so'm`], ['Dizayn', 'bepul'], ['Eski mato', 'keyingi safargacha saqlang']] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);

const flake = (x, y, r, o = 0.55) => `<g transform="translate(${x},${y})" stroke="#fff" stroke-width="${Math.max(2, r / 5)}" stroke-linecap="round" opacity="${o}">${[0, 60, 120].map((a) => `<line x1="${-r}" y1="0" x2="${r}" y2="0" transform="rotate(${a})"/>`).join('')}</g>`;
const gift = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"><rect x="-30" y="-10" width="60" height="44" rx="3"/><rect x="-36" y="-24" width="72" height="16" rx="3"/><line x1="0" y1="-24" x2="0" y2="34"/><path d="M0,-24 Q-26,-46 -18,-28 Q-10,-20 0,-24 Q10,-20 18,-28 Q26,-46 0,-24"/></g>`;
const cart = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M-38,-24 h12 l10,40 h40 l10,-30 h-56"/><circle cx="-10" cy="28" r="5"/><circle cx="20" cy="28" r="5"/></g>`;
const tree = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-60 L34,-10 H16 L42,30 H-42 L-16,-10 H-34 Z" fill="#1d7a46"/><rect x="-7" y="30" width="14" height="14" fill="#7a4b22"/><circle cx="-14" cy="0" r="5" fill="#ffd34d"/><circle cx="14" cy="16" r="5" fill="#ffd34d"/><circle cx="4" cy="-28" r="4" fill="#ffd34d"/></g>`;

// flag-sail: pole along the left edge, curved top, straight right edge
const FW = 204, FH = 470, FT = 190, POLE_BOTTOM = 760;
const sailPath = (L) => `M${L},${FT + 50} Q${L},${FT} ${L + FW * 0.55},${FT + 6} Q${L + FW},${FT + 16} ${L + FW},${FT + 110} L${L + FW * 0.9},${FT + FH} L${L},${FT + FH} Z`;
const flag = (id, L, bg, inner) => `
  <clipPath id="${id}"><path d="${sailPath(L)}"/></clipPath>
  <line x1="${L - 3}" y1="${FT + 40}" x2="${L - 3}" y2="${POLE_BOTTOM}" stroke="#8b939c" stroke-width="7" stroke-linecap="round"/>
  <path d="M${L - 3},${FT + 44} Q${L - 2},${FT - 6} ${L + FW * 0.6},${FT + 2}" fill="none" stroke="#8b939c" stroke-width="5"/>
  <g clip-path="url(#${id})"><rect x="${L}" y="${FT - 10}" width="${FW + 10}" height="${FH + 20}" fill="${bg}"/>${inner}</g>
  <path d="${sailPath(L)}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
  <ellipse cx="${L - 3}" cy="${POLE_BOTTOM + 8}" rx="62" ry="17" fill="#22272d"/>
  <line x1="${L - 3}" y1="${FT + FH}" x2="${L + 20}" y2="${FT + FH + 40}" stroke="#d8dde2" stroke-width="2"/>`;
const txt = (L, y, lines, size) => lines.map((s, i) => `<text x="${L + FW / 2}" y="${y + i * (size + 6)}" text-anchor="middle" font-family="YS" font-weight="700" font-size="${size}" fill="#fff">${s}</text>`).join('');
const waves = (L) => `<path d="M${L},${FT + 390} Q${L + 45},${FT + 360} ${L + 90},${FT + 385} T${L + 190},${FT + 380} V${FT + FH + 10} H${L} Z" fill="#fff" opacity=".9"/><path d="M${L},${FT + 420} Q${L + 50},${FT + 395} ${L + 100},${FT + 418} T${L + 190},${FT + 410} V${FT + FH + 10} H${L} Z" fill="#ff8a1f"/>`;

const L1 = 100, L2 = 480;
const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${flag('f1', L1, '#2459d6', cart(L1 + FW / 2, FT + 100, 1.2) + txt(L1, FT + 220, T.f1, 32) + waves(L1))}
  ${flag('f2', L2, '#c8202b', [[30, 70, 12], [150, 60, 10], [40, 300, 10], [150, 290, 13]].map(([x, y, r]) => flake(L2 + x, FT + y, r)).join('') +
    gift(L2 + FW / 2, FT + 100, 1.1) + txt(L2, FT + 205, T.f2, 27) + tree(L2 + FW / 2, FT + 380, 1.3))}
  <g transform="translate(${(L1 + FW + L2) / 2 - 10},${FT + 230})">
    <path d="M-60,0 H50" stroke="#FF6A00" stroke-width="8" stroke-linecap="round"/><path d="M36,-18 L60,0 L36,18" fill="none" stroke="#FF6A00" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </g></svg>`;

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: YS; src: url('${font('YSDisplay-Bold.woff2')}'); font-weight: 700; }
@font-face { font-family: YS; src: url('${font('YSDisplay-Regular.woff2')}'); font-weight: 400; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; font-family: YS, sans-serif; color: #111920; background: #f4f6f8; }
h1 { position: absolute; left: 48px; top: 40px; font-size: 44px; letter-spacing: -.01em; }
.sub { position: absolute; left: 50px; top: 100px; font-size: 22px; color: #5b6774; }
.brand { position: absolute; right: 48px; top: 48px; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 700; }
.brand i { font-style: normal; color: #FF6A00; } .brand .ic { width: 26px; height: 26px; display: block; flex: none; }
body > svg { position: absolute; inset: 0; }
.lab { position: absolute; width: 240px; text-align: center; font-size: 22px; font-weight: 700; color: #46525e; }
.arrow { position: absolute; width: 160px; text-align: center; font-size: 19px; color: #FF6A00; font-weight: 700; }
.same { position: absolute; left: 40px; width: 700px; top: 836px; text-align: center; font-size: 20px; color: #5b6774; }
.legend { position: absolute; left: 820px; top: 180px; width: 732px; display: flex; flex-direction: column; gap: 14px; }
.row { display: flex; gap: 18px; align-items: center; background: #fff; border-radius: 16px; padding: 20px 24px; }
.row i { flex: none; width: 40px; height: 40px; border-radius: 50%; background: #FF6A00; color: #fff; font-style: normal; font-weight: 700; font-size: 21px; display: flex; align-items: center; justify-content: center; }
.row b { display: block; font-size: 25px; } .row span { display: block; font-size: 20px; color: #5b6774; margin-top: 4px; }
.notes { position: absolute; left: 820px; top: 680px; width: 732px; display: flex; gap: 16px; }
.note { flex: 1 1 0; min-width: 0; background: #fff; border-radius: 16px; padding: 18px 20px; border-left: 6px solid #FF6A00; }
.note b { display: block; font-size: 22px; } .note span { display: block; font-size: 18px; color: #5b6774; margin-top: 4px; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
<div class="arrow" style="left:${(L1 + FW + L2) / 2 - 90}px; top:${FT + 260}px">${T.arrow}</div>
<div class="lab" style="left:${L1 + FW / 2 - 120}px; top:796px">${T.l1}</div><div class="lab" style="left:${L2 + FW / 2 - 120}px; top:796px">${T.l2}</div>
<div class="same">${T.same}</div>
<div class="legend">${T.rows.map(([b, s], i) => `<div class="row"><i>${i + 1}</i><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>
<div class="notes">${T.notes.map(([b, s]) => `<div class="note"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'swap-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out);
