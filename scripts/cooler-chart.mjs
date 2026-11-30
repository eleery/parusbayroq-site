// "What to print on a water cooler bottle cover": four 19-litre bottle covers with different designs.
// Facts from the owner (23.11.2026): covers for 19-litre cooler bottles hide scratched bottles and can be branded any way.
// node scripts/cooler-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: cooler-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const T = {
  ru: { title: 'Что напечатать на чехле для кулера', sub: 'Чехол на бутыль 19 литров',
        items: [['Логотип компании', 'для офиса и ресепшена'], ['Фирменный цвет и узор', 'в стиле интерьера'], ['Праздничный дизайн', 'например, к Новому году'], ['Номер доставки воды', 'для компаний, которые возят воду']],
        notes: [['Закрывает поцарапанную бутыль', 'кулер выглядит аккуратно'], ['Брендируется как угодно', 'логотип, цвета, фото, надпись'], ['Дизайн — бесплатно', 'макет утверждаете вы']] },
  uz: { title: "Kuler g'ilofiga nima bosish mumkin", sub: "19 litrli butil uchun g'ilof",
        items: [['Kompaniya logotipi', 'ofis va resepshn uchun'], ['Firma rangi va naqsh', "interyer uslubida"], ['Bayram dizayni', 'masalan, Yangi yilga'], ['Suv yetkazish raqami', 'suv tashiydigan kompaniyalar uchun']],
        notes: [["Tirnalgan butilni yopadi", "kuler tartibli ko'rinadi"], ['Istalgancha brendlanadi', 'logotip, ranglar, rasm, yozuv'], ['Dizayn — bepul', 'maketni siz tasdiqlaysiz']] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);

// A cover on a cooler: rounded cylinder (bottle cover) over a small white cooler top.
const BW = 190, BH = 250, CW = 230, CH = 120;
const cover = (cx, top, fill, extra) => `
  <rect x="${cx - CW / 2}" y="${top + BH - 6}" width="${CW}" height="${CH}" rx="10" fill="#fff" stroke="#d3d8de" stroke-width="2"/>
  <rect x="${cx - 40}" y="${top + BH + 40}" width="80" height="50" rx="8" fill="#eef1f4"/>
  <g><rect x="${cx - BW / 2}" y="${top}" width="${BW}" height="${BH}" rx="34" fill="${fill}"/>
  <ellipse cx="${cx}" cy="${top + 14}" rx="${BW / 2 - 18}" ry="10" fill="#fff" opacity=".18"/>${extra}</g>`;
const xs = [250, 617, 983, 1350], top = 215;
const designs = [
  // logo: our sail icon in a white circle on blue
  (cx) => cover(cx, top, '#1b6fd8', `<circle cx="${cx}" cy="${top + 110}" r="52" fill="#fff"/>`),
  // brand colour with ornament
  (cx) => cover(cx, top, '#d9541e', [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<path d="M${cx - 58 + c * 44},${top + 60 + r * 60} l14,-14 14,14 -14,14 Z" fill="none" stroke="#f3e6d6" stroke-width="4"/>`).join('')).join('')),
  // holiday: snowflakes on dark blue
  (cx) => cover(cx, top, '#173a6b', [[-50, 60], [30, 50], [60, 120], [-20, 130], [-60, 190], [40, 195]].map(([dx, dy]) => `<g transform="translate(${cx + dx},${top + dy})" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M0,-16 V16 M-14,-8 L14,8 M-14,8 L14,-8"/></g>`).join('')),
  // water delivery phone
  (cx) => cover(cx, top, '#18a3c8', `<path d="M${cx},${top + 50} c-18,26 -28,40 -28,56 a28,28 0 0 0 56,0 c0,-16 -10,-30 -28,-56 Z" fill="#fff"/>
     <rect x="${cx - 84}" y="${top + 160}" width="168" height="34" rx="8" fill="#fff"/>`),
];
const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${xs.map((x, i) => designs[i](x)).join('')}</svg>`;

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
.lg { position: absolute; width: 64px; height: 64px; }
.ph { position: absolute; width: 168px; text-align: center; font-size: 16px; white-space: nowrap; font-weight: 700; color: #18a3c8; }
.it { position: absolute; top: ${top + BH + CH + 18}px; width: 300px; text-align: center; }
.it b { display: block; font-size: 23px; } .it span { display: block; font-size: 18px; color: #5b6774; margin-top: 4px; }
.notes { position: absolute; left: 48px; bottom: 34px; display: flex; gap: 22px; width: ${W - 96}px; }
.note { flex: 1; background: #fff; border-radius: 16px; padding: 16px 20px; }
.note b { display: block; font-size: 22px; } .note span { display: block; font-size: 18px; color: #5b6774; margin-top: 4px; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
<div class="lg" style="left:${xs[0] - 32}px;top:${top + 78}px">${icon}</div>
<div class="ph" style="left:${xs[3] - 84}px;top:${top + 168}px">+998 XX XXX XX XX</div>
${T.items.map(([b, s], i) => `<div class="it" style="left:${xs[i] - 150}px"><b>${b}</b><span>${s}</span></div>`).join('')}
<div class="notes">${T.notes.map(([b, s]) => `<div class="note"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'cooler-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out);
