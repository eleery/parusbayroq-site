// "Where to put a logo on a T-shirt": front and back silhouettes with four print zones.
// Facts from the owner (23.11.2026): T-shirts are 100% cotton, DTF print, our own production.
// node scripts/tshirt-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: tshirt-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const T = {
  ru: { title: 'Где разместить логотип на футболке', sub: 'Спереди и сзади', front: 'Спереди', back: 'Сзади',
        zones: [['На груди слева', 'небольшой логотип, как на форме'], ['По центру груди', 'крупный логотип или надпись'], ['На спине', 'большой принт или название мероприятия'], ['На рукаве', 'короткая надпись или знак']],
        notes: [['Хлопок 100%', 'собственное производство'], ['Печать DTF', 'ярко на светлой и тёмной ткани'], ['Дизайн — бесплатно', 'макет утверждаете вы']] },
  uz: { title: 'Futbolkada logotipni qayerga joylashtirish kerak', sub: "Old va orqa tomondan", front: 'Old tomoni', back: 'Orqa tomoni',
        zones: [["Ko'krakning chap tomonida", 'kichik logotip, formadagidek'], ["Ko'krak markazida", 'katta logotip yoki yozuv'], ['Orqada', 'katta rasm yoki tadbir nomi'], ['Yengda', 'qisqa yozuv yoki belgi']],
        notes: [['100% paxta', "o'z ishlab chiqarishimiz"], ['DTF bosma', "och va to'q matoda ham yorqin"], ['Dizayn — bepul', 'maketni siz tasdiqlaysiz']] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);

const shirt = (cx, top, neck) => `<path transform="translate(${cx},${top})" d="M-55,0 L-150,22 L-215,112 L-162,146 L-140,112 L-140,390 L140,390 L140,112 L162,146 L215,112 L150,22 L55,0 Q0,${neck} -55,0 Z" fill="#fff" stroke="#c9cfd6" stroke-width="3" stroke-linejoin="round"/>`;
const zone = (x, y, w, h, n) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FF6A00" fill-opacity=".12" stroke="#FF6A00" stroke-width="3" stroke-dasharray="10 7"/>
  <circle cx="${x + w / 2}" cy="${y + h / 2}" r="20" fill="#FF6A00"/><text x="${x + w / 2}" y="${y + h / 2 + 8}" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="YS">${n}</text>`;
const F = 300, B = 780, TOP = 200; // shirt centers and top
const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${shirt(F, TOP, 48)}${shirt(B, TOP, 16)}
  ${zone(F + 40, TOP + 62, 62, 48, 1)}${zone(F - 78, TOP + 140, 156, 120, 2)}${zone(F - 200, TOP + 72, 48, 40, 4)}
  ${zone(B - 100, TOP + 60, 200, 250, 3)}</svg>`;

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: YS; src: url('${font('YSDisplay-Bold.woff2')}'); font-weight: 700; }
@font-face { font-family: YS; src: url('${font('YSDisplay-Regular.woff2')}'); font-weight: 400; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; font-family: YS, sans-serif; color: #111920; background: #f4f6f8; }
h1 { position: absolute; left: 48px; top: 40px; font-size: 44px; letter-spacing: -.01em; max-width: 1200px; }
.sub { position: absolute; left: 50px; top: 100px; font-size: 22px; color: #5b6774; }
.brand { position: absolute; right: 48px; top: 48px; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 700; }
.brand i { font-style: normal; color: #FF6A00; } .brand .ic { width: 26px; height: 26px; display: block; flex: none; }
body > svg { position: absolute; inset: 0; }
.lab { position: absolute; top: ${TOP + 400}px; width: 300px; text-align: center; font-size: 22px; font-weight: 700; color: #46525e; }
.legend { position: absolute; left: 1060px; top: 190px; width: 492px; display: flex; flex-direction: column; gap: 14px; }
.row { display: flex; gap: 16px; align-items: center; background: #fff; border-radius: 16px; padding: 14px 18px; }
.row i { flex: none; width: 38px; height: 38px; border-radius: 50%; background: #FF6A00; color: #fff; font-style: normal; font-weight: 700; font-size: 21px; display: flex; align-items: center; justify-content: center; }
.row b { display: block; font-size: 22px; } .row span { display: block; font-size: 18px; color: #5b6774; margin-top: 3px; }
.notes { position: absolute; left: 48px; bottom: 34px; display: flex; gap: 22px; width: ${W - 96}px; }
.note { flex: 1; background: #fff; border-radius: 16px; padding: 16px 20px; }
.note b { display: block; font-size: 22px; } .note span { display: block; font-size: 18px; color: #5b6774; margin-top: 4px; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
${svg}
<div class="lab" style="left:${F - 150}px">${T.front}</div><div class="lab" style="left:${B - 150}px">${T.back}</div>
<div class="legend">${T.zones.map(([b, s], i) => `<div class="row"><i>${i + 1}</i><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>
<div class="notes">${T.notes.map(([b, s]) => `<div class="note"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'tshirt-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out);
