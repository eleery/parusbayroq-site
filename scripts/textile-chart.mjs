// "Branded textile from Oxford": five products for an office or a cafe, plus fabric facts.
// Facts from the owner (23.11 and 30.11.2026): pillows, aprons, curtains, pictures on a frame and
// bean bags are made of high-density Oxford; any design, shape and size; design is free.
// node scripts/textile-chart.mjs <out.jpg> [ru|uz]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out, lang = 'ru'] = process.argv.slice(2);
if (!out) { console.error('usage: textile-chart.mjs out.jpg [ru|uz]'); process.exit(1); }

const T = {
  ru: { title: 'Текстиль с логотипом для офиса и кафе', sub: 'Всё из прочного Оксфорда, в вашем дизайне',
        items: [['Подушки', 'и наволочки для диванов и зоны отдыха'], ['Фартуки', 'любой модели — для бариста, повара, продавца'], ['Шторы', 'для офиса и квартиры, под размер окна'], ['Картины', 'ткань натянута на рамку, как холст'], ['Бинбэги', 'кресла-мешки для зоны отдыха']],
        notes: [['Оксфорд высокой плотности', 'похож на джинсу, порвать очень трудно'], ['Сочные цвета', 'логотип и мелкие детали чёткие'], ['Любая форма и размер', 'дизайн — бесплатно']] },
  uz: { title: 'Ofis va kafe uchun logotipli tekstil', sub: "Hammasi pishiq Oksforddan, sizning dizayningizda",
        items: [['Yostiqlar', "va jildlar — divan va dam olish joyi uchun"], ['Fartuklar', 'istalgan model — barista, oshpaz, sotuvchi uchun'], ['Pardalar', "ofis va xonadon uchun, deraza o'lchamida"], ['Kartinalar', "mato ramkaga tortilgan, xolstdagidek"], ['Binbeglar', 'dam olish joyi uchun yumshoq kreslolar']],
        notes: [['Zich Oksford', "jinsiga o'xshaydi, yirtish juda qiyin"], ['Yorqin ranglar', 'logotip va mayda detallar aniq'], ["Istalgan shakl va o'lcham", 'dizayn — bepul']] },
}[lang];

const W = 1600, H = 900;
const icon = readFileSync(join(root, 'media-src/images/Logo.svg'), 'utf8').replace(/width="24" height="24"/, 'width="100%" height="100%"');
const font = (f) => 'file://' + join(root, 'public/fonts', f);

// Simple line icons, 200×170 viewBox; brand teal fabric with an orange "logo" dot.
const O = '#FF6A00', C = '#1f8a8a', S = 'stroke="#0f4f4f" stroke-width="4" stroke-linejoin="round"';
const sun = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${O}"/>`;
const ICONS = [
  // pillow
  `<path d="M30,40 Q100,22 170,40 Q182,85 170,130 Q100,148 30,130 Q18,85 30,40 Z" fill="${C}" ${S}/>${sun(100, 85, 18)}`,
  // apron
  `<path d="M75,20 L125,20 L125,55 Q150,58 160,62 L150,160 L50,160 L40,62 Q50,58 75,55 Z" fill="${C}" ${S}/>
   <path d="M75,20 Q100,-2 125,20" fill="none" stroke="#0f4f4f" stroke-width="4"/><path d="M42,64 L12,80 M158,64 L188,80" stroke="#0f4f4f" stroke-width="4"/>${sun(100, 95, 16)}`,
  // curtains
  `<rect x="20" y="16" width="160" height="8" rx="4" fill="#0f4f4f"/>
   <path d="M28,24 L92,24 L92,160 Q70,150 58,160 Q44,150 28,160 Z" fill="${C}" ${S}/><path d="M108,24 L172,24 L172,160 Q156,150 142,160 Q130,150 108,160 Z" fill="${C}" ${S}/>
   ${sun(60, 70, 9)}${sun(60, 120, 9)}${sun(140, 70, 9)}${sun(140, 120, 9)}`,
  // framed picture
  `<rect x="22" y="22" width="156" height="126" rx="4" fill="#fff" stroke="#8a5a2b" stroke-width="10"/>
   <path d="M30,140 L80,82 L112,116 L132,96 L170,140 Z" fill="${C}"/>${sun(140, 56, 14)}`,
  // bean bag
  `<path d="M40,150 Q18,120 40,80 Q70,30 110,34 Q160,40 172,96 Q182,140 160,152 Q100,166 40,150 Z" fill="${C}" ${S}/>
   <path d="M60,96 Q100,80 150,100" fill="none" stroke="#0f4f4f" stroke-width="3" opacity=".5"/>${sun(108, 122, 16)}`,
];

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: YS; src: url('${font('YSDisplay-Bold.woff2')}'); font-weight: 700; }
@font-face { font-family: YS; src: url('${font('YSDisplay-Regular.woff2')}'); font-weight: 400; }
* { margin: 0; box-sizing: border-box; }
body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; font-family: YS, sans-serif; color: #111920; background: #f4f6f8; }
h1 { position: absolute; left: 48px; top: 40px; font-size: 44px; letter-spacing: -.01em; max-width: 1200px; }
.sub { position: absolute; left: 50px; top: 100px; font-size: 22px; color: #5b6774; }
.brand { position: absolute; right: 48px; top: 48px; display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 700; }
.brand i { font-style: normal; color: #FF6A00; } .brand .ic { width: 26px; height: 26px; display: block; flex: none; }
.items { position: absolute; left: 48px; top: 172px; height: 556px; width: ${W - 96}px; display: flex; gap: 20px; }
.item { flex: 1 1 0; min-width: 0; background: #fff; border-radius: 20px; padding: 96px 18px 24px; text-align: center; display: flex; flex-direction: column; justify-content: flex-start; }
.item svg { width: 236px; height: 200px; display: block; margin: 0 auto 30px; }
.item b { display: block; font-size: 32px; } .item span { display: block; font-size: 21px; color: #5b6774; margin-top: 10px; line-height: 1.35; } nobr { white-space: nowrap; }
.notes { position: absolute; left: 48px; bottom: 40px; display: flex; gap: 22px; width: ${W - 96}px; }
.note { flex: 1; background: #fff; border-radius: 16px; padding: 18px 22px; border-left: 6px solid #FF6A00; }
.note b { display: block; font-size: 23px; } .note span { display: block; font-size: 19px; color: #5b6774; margin-top: 4px; }
</style></head><body>
<h1>${T.title}</h1><div class="sub">${T.sub}</div>
<div class="brand"><span class="ic">${icon}</span><span><b>Parus</b> <i>Bayroq</i></span></div>
<div class="items">${T.items.map(([b, s], i) => `<div class="item"><svg viewBox="0 0 200 170">${ICONS[i]}</svg><b>${b}</b><span>${s.replace(/(\S+-\S+)/g, '<nobr>$1</nobr>')}</span></div>`).join('')}</div>
<div class="notes">${T.notes.map(([b, s]) => `<div class="note"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<script>document.fonts.ready.then(() => { document.body.dataset.ready = '1'; });</script>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'textile-'));
writeFileSync(join(dir, 'page.html'), page);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await p.goto('file://' + join(dir, 'page.html'));
await p.waitForSelector('body[data-ready="1"]');
await p.waitForTimeout(150);
await p.screenshot(out.endsWith('.png') ? { path: out } : { path: out, type: 'jpeg', quality: 92 });
await b.close();
console.log('saved', out);
