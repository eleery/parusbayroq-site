// "Two-sided fleece plaid and a scarf with a logo": what to print on each side, plus facts.
// Facts from the owner (23.11.2026): plaids are warm fleece with full-colour print, can be printed on
// both sides; scarves are not knitted, the fabric is chosen per order (fleece or another).
// node scripts/plaid-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: plaid-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const T = {
  ru: { title: 'Плед и шарф с логотипом', sub: 'Плед можно напечатать с двух сторон',
        side1: 'Сторона 1', side2: 'Сторона 2', scarf: 'Шарф', logo: 'ВАШ ЛОГОТИП', greet: ['С Новым', 'годом!'],
        rows: [['Сторона 1 — логотип', 'фирменный цвет и узор, как у флага и формы'], ['Сторона 2 — поздравление', 'новогодний рисунок, фото команды или слоган'], ['Шарф — не вязаный', 'ткань подбираем: флис или другая']],
        notes: [['Тёплый флис', 'полноцветная печать'], ['Любой дизайн', 'макет — бесплатно'], ['Большой заказ', 'скидка — посчитаем']] },
  uz: { title: 'Logotipli pled va sharf', sub: "Pledni ikki tomonidan bosish mumkin",
        side1: '1-tomon', side2: '2-tomon', scarf: 'Sharf', logo: 'LOGOTIPINGIZ', greet: ['Yangi yil', 'muborak!'],
        rows: [['1-tomon — logotip', "firma rangi va naqsh, bayroq va formadagidek"], ["2-tomon — tabrik", "yangi yil rasmi, jamoa surati yoki shior"], ["Sharf — to'qilmagan", "matoni tanlaymiz: flis yoki boshqasi"]],
        notes: [['Issiq flis', "to'liq rangli bosma"], ['Istalgan dizayn', 'maket — bepul'], ['Katta buyurtma', 'chegirma — hisoblaymiz']] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);

// snowflake glyph (6 spokes) at x,y with radius r
const flake = (x, y, r, c = '#fff', o = 1) => `<g transform="translate(${x},${y})" stroke="${c}" stroke-width="${Math.max(2, r / 6)}" stroke-linecap="round" opacity="${o}">${[0, 60, 120].map((a) => `<line x1="${-r}" y1="0" x2="${r}" y2="0" transform="rotate(${a})"/>`).join('')}</g>`;
const mountain = (x, y, s, c = '#fff') => `<path transform="translate(${x},${y}) scale(${s})" d="M-40,18 L-12,-22 L2,-2 L14,-16 L40,18 Z" fill="none" stroke="${c}" stroke-width="${5 / s}" stroke-linejoin="round"/>`;
const gift = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"><rect x="-30" y="-10" width="60" height="44" rx="3"/><rect x="-36" y="-24" width="72" height="16" rx="3"/><line x1="0" y1="-24" x2="0" y2="34"/><path d="M0,-24 Q-26,-46 -18,-28 Q-10,-20 0,-24 Q10,-20 18,-28 Q26,-46 0,-24"/></g>`;

// plaid as a rounded rectangle with a stitched edge
const plaid = (x, y, w, h, fill, inner) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}"/>
  <rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" rx="12" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-dasharray="9 8"/>${inner}</g>`;

const P1x = 60, P2x = 420, Py = 190, Pw = 320, Ph = 380;
const pattern = [[110, 250], [300, 240], [150, 520], [320, 510], [90, 390], [345, 380]].map(([x, y]) => flake(x, y, 14, '#fff', 0.35)).join('');
const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${plaid(P1x, Py, Pw, Ph, '#1f5a3f', pattern + mountain(P1x + Pw / 2, Py + 165, 1.6) +
    `<text x="${P1x + Pw / 2}" y="${Py + 250}" text-anchor="middle" font-family="YS" font-weight="700" font-size="30" fill="#fff" letter-spacing="1">${T.logo}</text>`)}
  ${plaid(P2x, Py, Pw, Ph, '#b3262e', flake(P2x + 60, Py + 60, 16, '#fff', .5) + flake(P2x + 262, Py + 74, 12, '#fff', .5) + flake(P2x + 70, Py + 320, 12, '#fff', .5) + flake(P2x + 258, Py + 316, 18, '#fff', .5) +
    gift(P2x + Pw / 2, Py + 130, 1.5) + `<text x="${P2x + Pw / 2}" y="${Py + 238}" text-anchor="middle" font-family="YS" font-weight="700" font-size="40" fill="#fff">${T.greet[0]}</text><text x="${P2x + Pw / 2}" y="${Py + 284}" text-anchor="middle" font-family="YS" font-weight="700" font-size="40" fill="#fff">${T.greet[1]}</text>`)}
  <g>
    <rect x="${P1x}" y="660" width="${P2x + Pw - P1x}" height="70" rx="14" fill="#2348c8"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => flake(P1x + 150 + i * 60, 695, 11, '#fff', .55)).join('')}
    <path d="M${P1x + 40},675 l10,22 l-22,-14 h24 l-22,14 z" fill="#fff"/>
    <path d="M${P2x + Pw - 40},675 l10,22 l-22,-14 h24 l-22,14 z" fill="#fff"/>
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
.lab { position: absolute; width: ${Pw}px; text-align: center; font-size: 22px; font-weight: 700; color: #46525e; }
.legend { position: absolute; left: 820px; top: 190px; width: 732px; display: flex; flex-direction: column; gap: 16px; }
.row { display: flex; gap: 18px; align-items: center; background: #fff; border-radius: 16px; padding: 28px 24px; }
.row i { flex: none; width: 40px; height: 40px; border-radius: 50%; background: #FF6A00; color: #fff; font-style: normal; font-weight: 700; font-size: 21px; display: flex; align-items: center; justify-content: center; }
.row b { display: block; font-size: 25px; } .row span { display: block; font-size: 20px; color: #5b6774; margin-top: 4px; }
.notes { position: absolute; left: 820px; top: 650px; width: 732px; display: flex; gap: 16px; }
.note { flex: 1; background: #fff; border-radius: 16px; padding: 18px 20px; border-left: 6px solid #FF6A00; }
.note b { display: block; font-size: 22px; } .note span { display: block; font-size: 18px; color: #5b6774; margin-top: 4px; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
<div class="lab" style="left:${P1x}px; top:${Py + Ph + 14}px">${T.side1}</div><div class="lab" style="left:${P2x}px; top:${Py + Ph + 14}px">${T.side2}</div>
<div class="lab" style="left:${P1x}px; width:${P2x + Pw - P1x}px; top:746px">${T.scarf}</div>
<div class="legend">${T.rows.map(([b, s], i) => `<div class="row"><i>${i + 1}</i><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>
<div class="notes">${T.notes.map(([b, s]) => `<div class="note"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'plaid-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out);
