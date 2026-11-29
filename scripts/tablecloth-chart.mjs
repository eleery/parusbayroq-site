// "How to size a tablecloth" scheme: side views of a cafe table (short drop) and an event table (to the floor).
// node scripts/tablecloth-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: tablecloth-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const T = {
  ru: { title: 'Как рассчитать размер скатерти', sub: 'Вид сбоку',
        panels: [['Для кафе', 'свес 20–30 см', 'стол 120×80 см → скатерть 170×130 см'], ['Для мероприятия', 'свес до пола ≈ 75 см', 'скатерть закрывает ножки стола']],
        notes: [['Прямоугольный стол', 'длина + 2 свеса × ширина + 2 свеса'], ['Круглый стол', 'диаметр + 2 свеса'], ['Не уверены?', 'пришлите размеры стола — посчитаем']] },
  uz: { title: "Dasturxon o'lchamini qanday hisoblash kerak", sub: "Yon tomondan ko'rinish",
        panels: [['Kafe uchun', 'osilishi 20–30 sm', 'stol 120×80 sm → dasturxon 170×130 sm'], ['Tadbir uchun', 'polgacha osilishi ≈ 75 sm', 'dasturxon stol oyoqlarini yopadi']],
        notes: [["To'rtburchak stol", "uzunligi + 2 osilish × eni + 2 osilish"], ['Dumaloq stol', 'diametri + 2 osilish'], ['Ikkilanyapsizmi?', "stol o'lchamlarini yuboring — hisoblab beramiz"]] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);

const PW = 724, PY = 160, PH = 520, PX = [48, 48 + PW + 56];
const G = PY + PH - 60;            // floor line
const TW = 360, TH = 225, TX = 70;          // table width and height in px (≈ 75 cm → 3 px per cm)
const table = (px, drop) => {
  const x0 = px + TX, top = G - TH, d = drop * 3;
  return `<rect x="${x0 + 30}" y="${top}" width="14" height="${TH}" fill="#8d7357"/><rect x="${x0 + TW - 44}" y="${top}" width="14" height="${TH}" fill="#8d7357"/>
    <path d="M${x0 - d * 0.18},${top + d} L${x0},${top} L${x0 + TW},${top} L${x0 + TW + d * 0.18},${top + d} Z" fill="#d9541e"/>
    <rect x="${x0}" y="${top - 6}" width="${TW}" height="8" rx="3" fill="#b8431a"/>
    <path d="M${x0 - d * 0.18},${top + d} q${(TW + d * 0.36) / 8},10 ${(TW + d * 0.36) / 4},0 t${(TW + d * 0.36) / 4},0 t${(TW + d * 0.36) / 4},0 t${(TW + d * 0.36) / 4},0" stroke="#f3e6d6" stroke-width="5" fill="none"/>
    <line x1="${x0 + TW + d * 0.18 + 40}" y1="${top}" x2="${x0 + TW + d * 0.18 + 40}" y2="${top + d}" stroke="#FF6A00" stroke-width="3"/>
    <path d="M${x0 + TW + d * 0.18 + 30},${top + 12} l10,-12 10,12 M${x0 + TW + d * 0.18 + 30},${top + d - 12} l10,12 10,-12" stroke="#FF6A00" stroke-width="3" fill="none"/>`;
};
const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${PX.map((px) => `<rect x="${px}" y="${PY}" width="${PW}" height="${PH}" rx="18" fill="#fff"/><rect x="${px}" y="${G}" width="${PW}" height="${PY + PH - G}" fill="#e3e7eb"/>`).join('')}
  ${table(PX[0], 25)}${table(PX[1], 75)}</svg>`;
const lbl = (i, drop) => ({ left: PX[i] + TX + TW + drop * 3 * 0.18 + 54, top: G - TH + (drop * 3) / 2 - 14 });

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: YS; src: url('${font('YSDisplay-Bold.woff2')}'); font-weight: 700; }
@font-face { font-family: YS; src: url('${font('YSDisplay-Regular.woff2')}'); font-weight: 400; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; font-family: YS, sans-serif; color: #111920; background: #eef1f4; }
h1 { position: absolute; left: 48px; top: 40px; font-size: 44px; letter-spacing: -.01em; }
.sub { position: absolute; left: 50px; top: 100px; font-size: 22px; color: #5b6774; }
.brand { position: absolute; right: 48px; top: 48px; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 700; }
.brand i { font-style: normal; color: #FF6A00; } .brand .ic { width: 26px; height: 26px; display: block; flex: none; }
body > svg { position: absolute; inset: 0; }
.ph { position: absolute; top: ${PY + 24}px; font-size: 30px; font-weight: 700; }
.cap { position: absolute; top: ${G + 16}px; font-size: 21px; color: #46525e; }
.dl { position: absolute; font-size: 22px; font-weight: 700; color: #FF6A00; width: 170px; line-height: 1.15; }
.notes { position: absolute; left: 48px; bottom: 34px; display: flex; gap: 22px; width: ${W - 96}px; }
.note { flex: 1; background: #fff; border-radius: 16px; padding: 16px 20px; }
.note b { display: block; font-size: 22px; } .note span { display: block; font-size: 19px; color: #5b6774; margin-top: 4px; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
${T.panels.map(([h, d, c], i) => { const l = lbl(i, i ? 75 : 25); return `<div class="ph" style="left:${PX[i] + 28}px">${h}</div><div class="dl" style="left:${l.left}px;top:${l.top}px">${d}</div><div class="cap" style="left:${PX[i] + 28}px">${c}</div>`; }).join('')}
<div class="notes">${T.notes.map(([b, s]) => `<div class="note"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'cloth-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out);
