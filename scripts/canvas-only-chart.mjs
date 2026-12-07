// "Canvas for a flag-sail: separately or with the construction": the flag split into canvas and construction,
// a price table (canvas only vs. flag with construction) and when a canvas alone is enough.
// Facts (knowledge.md): sail prices include the construction (flagpole + base) = 250 000; canvas = price - 250 000;
// the construction is also sold without a canvas; a canvas can be replaced separately.
// node scripts/canvas-only-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { PRICES, CONSTRUCTION, SIZES, num } from '../src/lib/prices.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: canvas-only-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const rows = PRICES.find((p) => p.key === 'parus').rows;
const cur = lang === 'ru' ? 'сум' : "so'm";
const cm = lang === 'ru' ? 'см' : 'sm';

const T = {
  ru: { title: 'Полотно для флага-паруса: отдельно или с конструкцией', sub: 'Конструкция у вас уже есть — платите только за полотно',
        canvas: 'Полотно', canvasNote: 'меняется отдельно', cons: 'Конструкция', consNote: 'флагшток + бочка',
        consPrice: `Конструкция отдельно — ${num(CONSTRUCTION)} ${cur}`,
        th: ['Размер', 'Только полотно', 'Флаг с конструкцией'], hot: 'ходовой',
        when: 'Когда хватит одного полотна', chips: ['Старое полотно износилось', 'Новый сезон, акция или праздник', 'Новый логотип, адрес или телефон'] },
  uz: { title: "Parus bayroq uchun mato: alohida yoki konstruksiya bilan", sub: "Konstruksiyangiz bor — faqat mato uchun to'laysiz",
        canvas: 'Mato', canvasNote: 'alohida almashtiriladi', cons: 'Konstruksiya', consNote: 'flagshtok + bochka',
        consPrice: `Konstruksiya alohida — ${num(CONSTRUCTION)} ${cur}`,
        th: ["O'lcham", 'Faqat mato', 'Konstruksiyali bayroq'], hot: 'ommabop',
        when: 'Qachon bitta mato yetadi', chips: ['Eski mato eskirdi', 'Yangi mavsum, aksiya yoki bayram', 'Yangi logotip, manzil yoki telefon'] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);
const ORANGE = '#ff7a1a', NAVY = '#1f3a8a';

// left card: the flag with brackets "canvas" and "construction"
const LX = 70, LW = 560, TOP = 160, CH = 540, GROUND = TOP + CH - 70;
const L = LX + 150, FW = 130, FH = 350, top = GROUND - 66 - FH;
const sailPath = `M${L},${top + 40} Q${L},${top} ${L + FW * 0.55},${top + 5} Q${L + FW},${top + 14} ${L + FW},${top + 88} L${L + FW * 0.92},${top + FH} L${L},${top + FH} Z`;
const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="${LX}" y="${TOP}" width="${LW}" height="${CH}" rx="20" fill="#fff"/>
  <line x1="${LX + 24}" y1="${GROUND}" x2="${LX + LW - 24}" y2="${GROUND}" stroke="#d5dbe2" stroke-width="3"/>
  <line x1="${L - 3}" y1="${top + 34}" x2="${L - 3}" y2="${GROUND - 10}" stroke="#8b939c" stroke-width="6" stroke-linecap="round"/>
  <path d="M${L - 3},${top + 36} Q${L - 2},${top - 4} ${L + FW * 0.6},${top + 2}" fill="none" stroke="#8b939c" stroke-width="5"/>
  <clipPath id="sc"><path d="${sailPath}"/></clipPath>
  <g clip-path="url(#sc)"><rect x="${L}" y="${top - 10}" width="${FW + 10}" height="${FH + 20}" fill="#fff"/>
    <path d="M${L},${top + FH * 0.78} Q${L + FW * 0.5},${top + FH * 0.7} ${L + FW},${top + FH * 0.74} V${top + FH} H${L} Z" fill="${ORANGE}"/></g>
  <path d="${sailPath}" fill="none" stroke="#c3ccd5" stroke-width="2"/>
  <rect x="${L - 40}" y="${GROUND - 30}" width="74" height="30" rx="10" fill="#22272d"/>
  <path d="M${L + FW + 26},${top + 4} h14 v${FH - 8} h-14" fill="none" stroke="${ORANGE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${L + FW + 26},${top + FH + 12} h14 v${GROUND - top - FH - 12} h-14" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const RX = LX + LW + 30, RW = W - RX - 70;
const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: YS; src: url('${font('YSDisplay-Bold.woff2')}'); font-weight: 700; }
@font-face { font-family: YS; src: url('${font('YSDisplay-Regular.woff2')}'); font-weight: 400; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; font-family: YS, sans-serif; color: #111920; background: #f4f6f8; }
h1 { position: absolute; left: ${LX}px; top: 36px; font-size: 42px; letter-spacing: -.01em; max-width: 1180px; }
.sub { position: absolute; left: ${LX + 2}px; top: 96px; font-size: 22px; color: #5b6774; }
.brand { position: absolute; right: 70px; top: 44px; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 700; }
.brand i { font-style: normal; color: #FF6A00; } .brand .ic { width: 26px; height: 26px; display: block; flex: none; }
body > svg { position: absolute; inset: 0; }
.logo { position: absolute; left: ${L + FW / 2 - 24}px; top: ${top + 60}px; width: 48px; height: 48px; }
.lab { position: absolute; left: ${L + FW + 54}px; }
.lab b { display: block; font-size: 26px; } .lab span { font-size: 19px; color: #5b6774; }
.cons { position: absolute; left: ${LX + 24}px; right: ${W - LX - LW + 24}px; top: ${GROUND + 16}px; font-size: 22px; font-weight: 700; background: #eef2fb; color: ${NAVY}; border-radius: 12px; padding: 10px 14px; text-align: center; }
.tbl { position: absolute; left: ${RX}px; top: ${TOP}px; width: ${RW}px; height: ${CH}px; background: #fff; border-radius: 20px; padding: 22px 28px; }
.tr { display: grid; grid-template-columns: 1.1fr 1fr 1.2fr; align-items: center; padding: 0 16px; height: 104px; border-radius: 12px; font-size: 27px; }
.tr.h { height: 54px; font-size: 19px; color: #5b6774; }
.tr.hot { background: #fff4ea; }
.tr .s b { font-size: 28px; } .tr .s small { display: block; font-size: 18px; color: #5b6774; }
.tr .c { font-weight: 700; color: #d95a00; } .tr .f { color: #46525e; }
.tag { display: inline-block; margin-left: 8px; font-size: 15px; font-weight: 700; color: #fff; background: ${ORANGE}; border-radius: 6px; padding: 2px 7px; vertical-align: 4px; }
.whenh { position: absolute; left: ${LX}px; top: ${TOP + CH + 22}px; font-size: 22px; font-weight: 700; }
.when { position: absolute; left: ${LX}px; right: 70px; top: ${TOP + CH + 60}px; display: flex; align-items: stretch; gap: 16px; }
.when span { flex: 1; background: #fff; border-radius: 14px; padding: 18px 20px; font-size: 22px; color: #2b3640; border-left: 6px solid ${ORANGE}; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
<div class="logo">${icon}</div>
<div class="lab" style="top:${top + FH / 2 - 30}px"><b style="color:${ORANGE}">${T.canvas}</b><span>${T.canvasNote}</span></div>
<div class="lab" style="top:${top + FH + 10}px"><b style="color:${NAVY}">${T.cons}</b><span>${T.consNote}</span></div>
<div class="cons">${T.consPrice}</div>
<div class="tbl"><div class="tr h"><span>${T.th[0]}</span><span>${T.th[1]}</span><span>${T.th[2]}</span></div>
${rows.map(([s, p], i) => `<div class="tr${SIZES[i] === 'M' ? ' hot' : ''}"><span class="s"><b>${SIZES[i]}</b>${SIZES[i] === 'M' ? `<span class="tag">${T.hot}</span>` : ''}<small>${s} ${cm}</small></span><span class="c">${num(p - CONSTRUCTION)} ${cur}</span><span class="f">${num(p)} ${cur}</span></div>`).join('')}
</div>
<div class="whenh">${T.when}</div><div class="when">${T.chips.map((c) => `<span>${c}</span>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'canvas-only-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
const bottoms = await p.evaluate(() => [...document.querySelectorAll('.tbl, .when, .cons, h1')].map((e) => e.getBoundingClientRect().bottom));
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out, 'bottoms:', bottoms.map(Math.round).join(','));
