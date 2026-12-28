// Pages for neighbouring countries (owner 28.12.2026): one page per city (Shymkent, Khujand, Osh) plus a page
// for partners, in Russian and Uzbek. Our prices come from src/lib/prices.mjs and are converted with RATES there.
// Prices of other sellers are from open listings checked in December 2026 (Satu.kz, Kaspi, Somon.tj, Lalafo.kg,
// wholesale catalogues); details and links are in the owner's comparison doc, not in this public repo.
// Owner 28.12.2026: say openly that we are 2–3 times cheaper (true for Kazakhstan); he will prove it if asked.
// Facts about earlier orders: only Khujand is confirmed; for Kazakhstan and Kyrgyzstan do not write «уже отправляли».
// Uzbek text needs owner proofreading.
import { PRICES, CONSTRUCTION, RATES, localPrice, num } from '../lib/prices.mjs';

const NB = '\u00a0';
const price = (key, size) => PRICES.find((p) => p.key === key).rows.find((r) => r[0] === size)[1];
const XS = price('parus', '200×60');
const M = price('parus', '280×70');
const C = CONSTRUCTION;
const CANVAS_M = M - C;
const DOUBLE_M = CANVAS_M * 2 + C;
const F150 = price('flag', '150×100');
const F225 = price('flag', '225×150');
const F300 = price('flag', '300×150');
const SIGN = 3000000; // simple signboard, from 3 mln sum (owner 23.11.2026)

export const CUR = {
  KZT: { ru: '₸', uz: 'tenge', col: { ru: 'В тенге', uz: 'Tengeda' } },
  TJS: { ru: 'сомони', uz: 'somoniy', col: { ru: 'В сомони', uz: 'Somoniyda' } },
  KGS: { ru: 'сом', uz: 'som', col: { ru: 'В сомах', uz: "Qirg'iz somida" } },
};
const n = (v) => num(v).replace(/ /g, NB);
export const sum = (uzs, lang) => `${n(uzs)}${NB}${lang === 'ru' ? 'сум' : "so'm"}`;
export const lp = (uzs, code, lang) => `≈${NB}${n(localPrice(uzs, code))}${NB}${CUR[code][lang]}`;
// Big sums (a signboard) are rounded more coarsely: ≈ 112 000 ₸, not ≈ 112 400 ₸.
const COARSE = { KZT: 1000, TJS: 10, KGS: 100 };
const lpRound = (uzs, code, lang) => `≈${NB}${n(Math.round(uzs / RATES[code].uzs / COARSE[code]) * COARSE[code])}${NB}${CUR[code][lang]}`;
const ratesDate = (lang) => {
  const [y, m, d] = RATES.date.split('-');
  return lang === 'ru' ? `${d}.${m}.${y}` : `${d}.${m}.${y}`;
};
// Difference between a competitor's price range and ours, rounded to 1 000 / 100 units.
const diff = (lo, hi, uzs, code, step, lang) => `${n(Math.round((lo - localPrice(uzs, code)) / step) * step)}–${n(Math.round((hi - localPrice(uzs, code)) / step) * step)}${NB}${CUR[code][lang]}`;

// Shared blocks, written once per language and filled with the city's currency.
const kit = (lang, k) => lang === 'ru' ? [
  ['Полотно с вашим дизайном', 'Турецкая флажная сетка и сублимационная печать: краска входит в волокна, поэтому не выгорает и не смывается. С обратной стороны рисунок виден зеркально, примерно на 90%.'],
  ['Флагшток из Турции', 'Две металлические трубки и верхний прут, который изгибается и держит полотно. На ветру пружинит, а не ломается, держит ветер до 15 м/с.'],
  ['Бочка-основание на 22 литра', 'Едет пустой: воду или песок наливаете на месте. Зимой удобнее песок.'],
  ['Макет бесплатно', 'Пришлите логотип и текст — дизайнер сделает макет до оплаты. Надпись — на любом языке.'],
] : [
  ['Sizning dizayningiz bilan polotno', "Turkiya bayroq to'ri va sublimatsion bosma: bo'yoq tolalarga singib ketadi, shuning uchun quyoshda o'chmaydi va yuvilmaydi. Orqa tomonida rasm ko'zgudagidek, taxminan 90% ko'rinadi."],
  ['Turkiyadan flagshtok', "Ikkita metall quvur va egiladigan yuqori sterjen polotnoni ushlab turadi. Shamolda prujinadek egiladi, sinmaydi — 15 m/s gacha shamolga chidaydi."],
  ['22 litrli bochka-asos', "Bo'sh holda keladi: suv yoki qumni joyida quyasiz. Qishda qum qulayroq."],
  ['Maket bepul', "Logotip va matnni yuboring — dizayner to'lovdan oldin maket qiladi. Yozuv — istalgan tilda."],
];
const why = (lang, k, code) => lang === 'ru' ? [
  ['Дешевле вывески в разы', `Простая вывеска стоит от 3 млн сум (${lpRound(SIGN, code, lang)}). Флаг-парус с конструкцией — ${k(M)}.`],
  ['Видно издалека', 'Флаг стоит у дороги и двигается на ветру — его замечают раньше вывески на фасаде. В среднем это +40% к потоку клиентов.'],
  ['Переставить за минуту', 'Флаг легко убрать на ночь или поставить в другом месте. Установка — около 2 минут, без инструментов.'],
  ['Служит 2 года', 'Обычно флаг спокойно служит 2 года. Полотно можно стирать, а со временем заменить отдельно, без конструкции.'],
] : [
  ['Peshlavhadan bir necha baravar arzon', `Oddiy peshlavha 3 mln so'mdan (${lpRound(SIGN, code, lang)}) turadi. Konstruksiyali parus bayroq — ${k(M)}.`],
  ["Uzoqdan ko'rinadi", "Bayroq yo'l bo'yida turadi va shamolda harakatlanadi — uni fasaddagi peshlavhadan oldin ko'rishadi. O'rtacha bu mijozlar oqimiga +40%."],
  ['Bir daqiqada boshqa joyga', "Bayroqni kechasi olib qo'yish yoki boshqa joyga qo'yish oson. O'rnatish — taxminan 2 daqiqa, asboblarsiz."],
  ['2 yil xizmat qiladi', "Odatda bayroq bemalol 2 yil xizmat qiladi. Polotnoni yuvish mumkin, vaqt o'tib esa konstruksiyasiz alohida almashtirasiz."],
];
const uses = (lang, k, country) => lang === 'ru' ? [
  ['Флаги для магазина и кафе', 'У входа и вдоль дороги: «Открылись», «Скидки», название и логотип.'],
  ['Флаги для сети точек', 'Одинаковые флаги с логотипом для всех филиалов: один макет — любое количество.'],
  ['Государственные флаги', `Флаги ${country.ru}, Узбекистана и любой страны большого размера — на фасад и флагшток. 300×150 см — ${k(F300)}.`],
  ['Флаги для мероприятий', 'Открытие, выставка, спорт, праздник — флаги в ваших цветах к нужной дате.'],
] : [
  ["Do'kon va kafe uchun bayroqlar", "Kirish oldida va yo'l bo'yida: «Ochildik», «Chegirma», nom va logotip."],
  ['Filiallar uchun bayroqlar', "Barcha filiallar uchun bir xil logotipli bayroqlar: bitta maket — istalgan miqdor."],
  ['Davlat bayroqlari', `${country.uz}, O'zbekiston va istalgan davlat bayroqlari katta o'lchamda — fasad va flagshtok uchun. 300×150 sm — ${k(F300)}.`],
  ['Tadbirlar uchun bayroqlar', "Ochilish, ko'rgazma, sport, bayram — kerakli sanaga sizning ranglaringizda bayroqlar."],
];
const steps = (lang) => lang === 'ru' ? [
  ['Напишите нам', 'В WhatsApp, Telegram или через форму ниже. Пришлите логотип и расскажите, где будет стоять флаг.'],
  ['Получите макет', 'Бесплатно, до оплаты. Согласуем дизайн и размер.'],
  ['Оплатите', 'Заказы из-за границы — по предоплате: переводом на карту или наличными.'],
  ['Заберите флаги', 'Изготовление — 2–3 дня, срочно — от 1–2 часов. Заберёте в Ташкенте сами, отправим такси до границы или договоримся о другом способе.'],
] : [
  ['Bizga yozing', "WhatsApp, Telegram yoki quyidagi forma orqali. Logotipni yuboring va bayroq qayerda turishini ayting."],
  ['Maketni oling', "Bepul, to'lovdan oldin. Dizayn va o'lchamni kelishib olamiz."],
  ["To'lang", "Chet eldan buyurtmalar — oldindan to'lov bilan: kartaga o'tkazma yoki naqd pul."],
  ['Bayroqlarni oling', "Tayyorlash — 2–3 kun, shoshilinch — 1–2 soatdan. Toshkentdan o'zingiz olib ketasiz, chegaragacha taksida jo'natamiz yoki boshqa usulni kelishamiz."],
];
const production = (lang) => lang === 'ru'
  ? 'Мы делаем флаги сами: печатаем полотно на своём производстве в Ташкенте, флагштоки привозим из Турции. 14 лет на рынке, больше 2 000 клиентов.'
  : "Bayroqlarni o'zimiz qilamiz: polotnoni Toshkentdagi ishlab chiqarishimizda bosamiz, flagshtoklarni Turkiyadan olib kelamiz. Bozorda 14 yil, 2 000 dan ortiq mijoz.";
const faqPrice = (lang, k, cityRu, cityUz) => lang === 'ru'
  ? { q: `Сколько стоит флаг-парус в ${cityRu}?`, a: `Комплект M — полотно 280×70 см с печатью, флагшток и бочка — стоит ${sum(M, 'ru')}, это ${k(M)} по курсу. Самый маленький, XS 200×60, — ${k(XS)}. Точную сумму назовёт менеджер.` }
  : { q: `${cityUz} parus bayroq qancha turadi?`, a: `M komplekt — bosmali 280×70 sm polotno, flagshtok va bochka — ${sum(M, 'uz')} turadi, bu kurs bo'yicha ${k(M)}. Eng kichigi, XS 200×60, — ${k(XS)}. Aniq summani menejer aytadi.` };
const faqPay = (lang, countryRu, countryUz) => lang === 'ru'
  ? { q: `Как оплатить заказ из ${countryRu}?`, a: 'Заказы из-за границы мы делаем по предоплате: переводом на карту или наличными. Сначала бесплатный макет, потом оплата.' }
  : { q: `${countryUz} qanday to'lash mumkin?`, a: "Chet eldan buyurtmalarni oldindan to'lov bilan qilamiz: kartaga o'tkazma yoki naqd pul. Avval bepul maket, keyin to'lov." };
const faqLang = (lang, ru, uz) => lang === 'ru'
  ? { q: `Можно сделать надпись на ${ru[0]}?`, a: `Да. Печатаем любой текст на любом языке: ${ru[1]}, русском, узбекском, английском. Макет делаем бесплатно и показываем до оплаты.` }
  : { q: `Yozuvni ${uz[0]} tilida qilsa bo'ladimi?`, a: `Ha. Istalgan matnni istalgan tilda bosamiz: ${uz[1]}, rus, o'zbek, ingliz. Maketni bepul qilamiz va to'lovdan oldin ko'rsatamiz.` };

function shymkent(lang) {
  const k = (v) => lp(v, 'KZT', lang);
  const ru = lang === 'ru';
  return {
    path: ru ? '/flagi-shymkent/' : '/uz/bayroq-chimkent/',
    source: ru ? 'Шымкент' : 'Chimkent',
    crumb: ru ? 'Флаги в Шымкенте' : 'Chimkentda bayroqlar',
    title: ru ? 'Рекламные флаги в Шымкенте — флаг-парус в 2–3 раза дешевле | Parus Bayroq'
      : 'Chimkentda reklama bayroqlari — parus bayroq 2–3 baravar arzon | Parus Bayroq',
    description: ru ? `Флаг-парус с логотипом для Шымкента и Туркестанской области: комплект M с конструкцией ${k(M)} — в 2–3 раза дешевле, чем в Казахстане. Производитель из Ташкента, макет бесплатно.`
      : `Chimkent va Turkiston viloyati uchun logotipli parus bayroq: M komplekt konstruksiya bilan ${k(M)} — Qozog'istondagidan 2–3 baravar arzon. Toshkentdagi ishlab chiqaruvchi, maket bepul.`,
    h1: ru ? 'Рекламные флаги в Шымкенте — в 2–3 раза дешевле' : 'Chimkentda reklama bayroqlari — 2–3 baravar arzon',
    badge: ru ? 'Производитель из Ташкента · рядом с Шымкентом' : 'Toshkentdagi ishlab chiqaruvchi · Chimkentga yaqin',
    lead: ru ? `Флаг-парус с вашим логотипом и конструкцией стоит у нас ${k(M)} (${sum(M, lang)}). В Казахстане такой комплект обычно продают за 38${NB}000–50${NB}000${NB}₸. Мы делаем флаги сами, на своём производстве в Ташкенте, а Шымкент от нас совсем рядом. Макет — бесплатно, изготовление — 2–3 дня.`
      : `Logotipingiz tushirilgan parus bayroq konstruksiyasi bilan bizda ${k(M)} turadi (${sum(M, lang)}). Qozog'istonda bunday komplektni odatda 38${NB}000–50${NB}000 tengega sotishadi. Bayroqlarni o'zimiz, Toshkentdagi ishlab chiqarishimizda tayyorlaymiz, Chimkent esa bizdan juda yaqin. Maket — bepul, tayyorlash — 2–3 kun.`,
    compare: {
      title: ru ? 'Сколько флаги стоят у нас и в Казахстане' : "Bayroqlar bizda va Qozog'istonda qancha turadi",
      intro: ru ? 'Мы посмотрели открытые объявления в Казахстане в декабре 2026 года и сравнили с нашими ценами по курсу.'
        : "Dekabr 2026 da Qozog'istondagi ochiq e'lonlarni ko'rib chiqdik va kurs bo'yicha narxlarimiz bilan solishtirdik.",
      head: ru ? ['Что', 'У нас', 'Обычно в Казахстане'] : ['Nima', 'Bizda', "Qozog'istonda odatda"],
      rows: ru ? [
        ['Флаг-парус с печатью и конструкцией', `${k(M)} (M, 280×70)`, `38${NB}000–50${NB}000${NB}₸`],
        ['Конструкция без полотна: флагшток и основание', k(C), `около 40${NB}000${NB}₸`],
        ['Печать полотна для флага', `${k(F225)} — флаг 225×150 см`, `17${NB}000${NB}₸ — полотно 2×1 м (Шымкент)`],
      ] : [
        ['Bosma va konstruksiyali parus bayroq', `${k(M)} (M, 280×70)`, `38${NB}000–50${NB}000 tenge`],
        ['Polotnosiz konstruksiya: flagshtok va asos', k(C), `taxminan 40${NB}000 tenge`],
        ['Bayroq uchun polotno bosish', `${k(F225)} — 225×150 sm bayroq`, `17${NB}000 tenge — 2×1 m polotno (Chimkent)`],
      ],
      outro: ru ? `На одном комплекте разница — ${diff(38000, 50000, M, 'KZT', 1000, lang)}. Прибавьте доставку и сравните сами. Если нужно — покажем, с чем сравнивали.`
        : `Bitta komplektda farq — ${diff(38000, 50000, M, 'KZT', 1000, lang)}. Yetkazib berishni qo'shib, o'zingiz solishtiring. Kerak bo'lsa, nima bilan solishtirganimizni ko'rsatamiz.`,
    },
    market: {
      title: ru ? 'Почему выгодно заказывать в Ташкенте' : 'Nega Toshkentdan buyurtma qilish foydali',
      text: ru ? [
        'В Шымкенте готовых комплектов флагов-парусов почти не продают: местные агентства печатают только полотно, а флагштоки везут из Алматы или из России. Отсюда и цена.',
        production(lang),
        'Принимаем заказы из Шымкента и всей Туркестанской области: Туркестан, Сайрам, Сарыагаш, Кентау, Ленгер, Жетысай.',
      ] : [
        "Chimkentda tayyor parus bayroq komplektlari deyarli sotilmaydi: mahalliy agentliklar faqat polotno bosadi, flagshtoklarni esa Olmaota yoki Rossiyadan olib kelishadi. Narx shundan.",
        production(lang),
        "Chimkent va butun Turkiston viloyatidan buyurtma olamiz: Turkiston, Sayram, Saryog'och, Kentau, Lenger, Jetisoy.",
      ],
    },
    kit: kit(lang, k), why: why(lang, k, 'KZT'), uses: uses(lang, k, { ru: 'Казахстана', uz: "Qozog'iston" }), steps: steps(lang),
    stepsTitle: ru ? 'Как заказать из Шымкента' : 'Chimkentdan qanday buyurtma qilish mumkin',
    delivery: ru ? 'Заказы из соседних стран у нас уже были — например, из Худжанда. Проблем на границе у клиентов не возникало. Стоимость доставки зависит от способа — подскажем, как удобнее.'
      : "Qo'shni davlatlardan buyurtmalar bizda bo'lgan — masalan, Xo'janddan. Chegarada mijozlarda muammo bo'lmagan. Yetkazish narxi usulga bog'liq — qanday qulayligini aytib beramiz.",
    faq: [
      faqPrice(lang, k, 'Шымкенте', 'Chimkentda'),
      faqPay(lang, 'Казахстана', "Qozog'istondan"),
      ru ? { q: 'Как флаги доедут до Шымкента?', a: 'Можно забрать в Ташкенте самим, можно отправить такси до границы, можно договориться о другом способе. Бочка едет пустой — воду или песок наливаете на месте.' }
        : { q: 'Bayroqlar Chimkentga qanday yetib boradi?', a: "Toshkentdan o'zingiz olib ketishingiz, chegaragacha taksida jo'natishimiz yoki boshqa usulni kelishishimiz mumkin. Bochka bo'sh holda ketadi — suv yoki qumni joyida quyasiz." },
      faqLang(lang, ['казахском', 'казахском'], ['qozoq', 'qozoq']),
      ru ? { q: 'Сколько ждать?', a: 'Изготовление — 2–3 дня, срочно — от 1–2 часов. Плюс дорога: от Ташкента до Шымкента недалеко.' }
        : { q: 'Qancha kutish kerak?', a: "Tayyorlash — 2–3 kun, shoshilinch — 1–2 soatdan. Yana yo'l: Toshkentdan Chimkentgacha uzoq emas." },
    ],
    formTitle: ru ? 'Заказать флаги в Шымкент' : 'Chimkentga bayroq buyurtma qilish',
    wa: ru ? 'Здравствуйте! Я из Шымкента, хочу заказать флаги.' : 'Assalomu alaykum! Men Chimkentdanman, bayroq buyurtma qilmoqchiman.',
    area: { city: 'Shymkent', country: 'Kazakhstan' },
  };
}

function khujand(lang) {
  const k = (v) => lp(v, 'TJS', lang);
  const ru = lang === 'ru';
  return {
    path: ru ? '/flagi-khujand/' : '/uz/bayroq-xojand/',
    source: ru ? 'Худжанд' : "Xo'jand",
    crumb: ru ? 'Флаги в Худжанде' : "Xo'jandda bayroqlar",
    title: ru ? 'Рекламные флаги в Худжанде — флаг-парус с логотипом из Ташкента | Parus Bayroq'
      : "Xo'jandda reklama bayroqlari — Toshkentdan logotipli parus bayroq | Parus Bayroq",
    description: ru ? `Флаг-парус с логотипом для Худжанда и Согдийской области: комплект M с конструкцией ${k(M)}. Производитель из Ташкента, заказы из Худжанда уже были. Макет бесплатно, 2–3 дня.`
      : `Xo'jand va So'g'd viloyati uchun logotipli parus bayroq: M komplekt konstruksiya bilan ${k(M)}. Toshkentdagi ishlab chiqaruvchi, Xo'janddan buyurtmalar bo'lgan. Maket bepul, 2–3 kun.`,
    h1: ru ? 'Рекламные флаги в Худжанде — флаги-паруса с логотипом' : "Xo'jandda reklama bayroqlari — logotipli parus bayroqlar",
    badge: ru ? 'Производитель из Ташкента · заказы из Худжанда уже были' : "Toshkentdagi ishlab chiqaruvchi · Xo'janddan buyurtmalar bo'lgan",
    lead: ru ? `Флаг-парус с вашим логотипом и конструкцией стоит у нас ${k(M)} (${sum(M, lang)}). В Худжанде и Согдийской области такие флаги почти никто не делает, а мы — производитель в Ташкенте, это рядом. Заказы из Худжанда у нас уже были.`
      : `Logotipingiz tushirilgan parus bayroq konstruksiyasi bilan bizda ${k(M)} turadi (${sum(M, lang)}). Xo'jand va So'g'd viloyatida bunday bayroqlarni deyarli hech kim qilmaydi, biz esa Toshkentdagi ishlab chiqaruvchimiz — bu yaqin. Xo'janddan buyurtmalar bizda bo'lgan.`,
    compare: {
      title: ru ? 'Флаг или баннер: что выгоднее' : 'Bayroq yoki banner: qaysi biri foydali',
      intro: ru ? 'Флагов-парусов в Худжанде мы не нашли: в декабре 2026 года на местной доске объявлений в разделе рекламы не было ни одного такого предложения. Рекламщики печатают баннеры.'
        : "Xo'jandda parus bayroq topmadik: dekabr 2026 da mahalliy e'lonlar saytining reklama bo'limida bunday taklif bitta ham yo'q edi. Reklamachilar banner bosishadi.",
      head: ru ? ['Что', 'У нас', 'В Худжанде'] : ['Nima', 'Bizda', "Xo'jandda"],
      rows: ru ? [
        ['Флаг-парус с печатью и конструкцией', `${k(M)} (M, 280×70)`, 'не продают'],
        ['Флаг или баннер 150×100 см', `${k(F150)} — тканевый флаг`, `баннер — 52–105${NB}сомони`],
        ['Конструкция без полотна', k(C), 'не продают'],
      ] : [
        ['Bosma va konstruksiyali parus bayroq', `${k(M)} (M, 280×70)`, 'sotilmaydi'],
        ['150×100 sm bayroq yoki banner', `${k(F150)} — matoli bayroq`, `banner — 52–105${NB}somoniy`],
        ['Polotnosiz konstruksiya', k(C), 'sotilmaydi'],
      ],
      outro: ru ? 'Тканевый флаг 150×100 у нас стоит примерно как баннер того же размера. А флаг-парус у дороги ещё и двигается на ветру — его видно издалека.'
        : "150×100 matoli bayroq bizda xuddi shu o'lchamdagi banner narxida. Parus bayroq esa yo'l bo'yida shamolda harakatlanadi — uzoqdan ko'rinadi.",
    },
    market: {
      title: ru ? 'Почему заказывают у нас' : 'Nega bizga buyurtma qilishadi',
      text: ru ? [
        'Производителя флагов в Таджикистане мы не нашли: по запросу «флаги на заказ» поиск выдаёт российские и казахстанские сайты. А Ташкент от Худжанда ближе, чем Душанбе.',
        production(lang),
        'Принимаем заказы из Худжанда и всей Согдийской области: Истаравшан, Канибадам, Исфара, Бустон, Гулистон, Пенджикент.',
      ] : [
        "Tojikistonda bayroq ishlab chiqaruvchisini topmadik: «bayroq buyurtma» deb qidirilsa, Rossiya va Qozog'iston saytlari chiqadi. Toshkent esa Xo'jandga Dushanbedan yaqinroq.",
        production(lang),
        "Xo'jand va butun So'g'd viloyatidan buyurtma olamiz: Istaravshan, Konibodom, Isfara, Bo'ston, Guliston, Panjikent.",
      ],
    },
    kit: kit(lang, k), why: why(lang, k, 'TJS'), uses: uses(lang, k, { ru: 'Таджикистана', uz: 'Tojikiston' }), steps: steps(lang),
    stepsTitle: ru ? 'Как заказать из Худжанда' : "Xo'janddan qanday buyurtma qilish mumkin",
    delivery: ru ? 'Заказы из Худжанда мы уже отправляли: один раз клиенты забрали флаги в Ташкенте сами, один раз отправили такси до границы. С таможней проблем не было. Доставка обходится недорого — способ и цену подскажет менеджер.'
      : "Xo'janddan buyurtmalarni jo'natganmiz: bir marta mijozlar bayroqlarni Toshkentdan o'zlari olib ketishgan, bir marta chegaragacha taksida jo'natganmiz. Bojxonada muammo bo'lmagan. Yetkazish qimmat emas — usul va narxni menejer aytadi.",
    faq: [
      faqPrice(lang, k, 'Худжанде', "Xo'jandda"),
      ru ? { q: 'Вы уже отправляли флаги в Таджикистан?', a: 'Да, заказы из Худжанда у нас уже были. Клиенты забирали флаги сами или мы отправляли такси до границы. С таможней проблем не возникало.' }
        : { q: "Tojikistonga bayroq jo'natganmisiz?", a: "Ha, Xo'janddan buyurtmalar bizda bo'lgan. Mijozlar bayroqlarni o'zlari olib ketishgan yoki chegaragacha taksida jo'natganmiz. Bojxonada muammo bo'lmagan." },
      faqPay(lang, 'Таджикистана', 'Tojikistondan'),
      faqLang(lang, ['таджикском', 'таджикском'], ['tojik', 'tojik']),
    ],
    formTitle: ru ? 'Заказать флаги в Худжанд' : "Xo'jandga bayroq buyurtma qilish",
    wa: ru ? 'Здравствуйте! Я из Худжанда, хочу заказать флаги.' : "Assalomu alaykum! Men Xo'janddanman, bayroq buyurtma qilmoqchiman.",
    area: { city: 'Khujand', country: 'Tajikistan' },
  };
}

function osh(lang) {
  const k = (v) => lp(v, 'KGS', lang);
  const ru = lang === 'ru';
  return {
    path: ru ? '/flagi-osh/' : '/uz/bayroq-osh/',
    source: ru ? 'Ош' : "O'sh",
    crumb: ru ? 'Флаги в Оше' : "O'shda bayroqlar",
    title: ru ? 'Рекламные флаги в Оше — флаг-парус дешевле, чем в Бишкеке | Parus Bayroq'
      : "O'shda reklama bayroqlari — parus bayroq Bishkekdagidan arzon | Parus Bayroq",
    description: ru ? `Флаг-парус с логотипом для Оша и Джалал-Абада: комплект M с конструкцией ${k(M)} — примерно на 40% дешевле, чем в Бишкеке. Производитель из Ташкента, макет бесплатно.`
      : `O'sh va Jalolobod uchun logotipli parus bayroq: M komplekt konstruksiya bilan ${k(M)} — Bishkekdagidan taxminan 40% arzon. Toshkentdagi ishlab chiqaruvchi, maket bepul.`,
    h1: ru ? 'Рекламные флаги в Оше — флаги-паруса с логотипом' : "O'shda reklama bayroqlari — logotipli parus bayroqlar",
    badge: ru ? 'Производитель из Ташкента · дешевле, чем в Бишкеке' : 'Toshkentdagi ishlab chiqaruvchi · Bishkekdagidan arzon',
    lead: ru ? `Флаг-парус с вашим логотипом и конструкцией стоит у нас ${k(M)} (${sum(M, lang)}). В Оше и Джалал-Абаде такие флаги почти никто не продаёт, а в Бишкеке комплект стоит 5${NB}200–5${NB}500${NB}сомов — у нас дешевле примерно на 40%.`
      : `Logotipingiz tushirilgan parus bayroq konstruksiyasi bilan bizda ${k(M)} turadi (${sum(M, lang)}). O'sh va Jalolobodda bunday bayroqlarni deyarli hech kim sotmaydi, Bishkekda esa komplekt 5${NB}200–5${NB}500 som turadi — bizda taxminan 40% arzon.`,
    compare: {
      title: ru ? 'Сколько флаги стоят у нас и в Киргизии' : "Bayroqlar bizda va Qirg'izistonda qancha turadi",
      intro: ru ? 'Мы посмотрели открытые объявления в Киргизии в декабре 2026 года. В Оше, Джалал-Абаде, Кара-Суу и Узгене объявлений о флагах-парусах с ценой нет — поэтому сравниваем с Бишкеком.'
        : "Dekabr 2026 da Qirg'izistondagi ochiq e'lonlarni ko'rib chiqdik. O'sh, Jalolobod, Qorasuv va O'zganda narxi ko'rsatilgan parus bayroq e'lonlari yo'q — shuning uchun Bishkek bilan solishtiramiz.",
      head: ru ? ['Что', 'У нас', 'В Бишкеке'] : ['Nima', 'Bizda', 'Bishkekda'],
      rows: ru ? [
        ['Флаг-парус с печатью и конструкцией', `${k(M)} (M, 280×70)`, `5${NB}200–5${NB}500${NB}сомов`],
        ['Конструкция без полотна', k(C), `6${NB}900–8${NB}210${NB}сомов (стойка «капля», оптом)`],
      ] : [
        ['Bosma va konstruksiyali parus bayroq', `${k(M)} (M, 280×70)`, `5${NB}200–5${NB}500 som`],
        ['Polotnosiz konstruksiya', k(C), `6${NB}900–8${NB}210 som («tomchi» stoyka, optom)`],
      ],
      outro: ru ? `На одном комплекте разница — ${diff(5200, 5500, M, 'KGS', 100, lang).replace('сом', 'сомов')}, а конструкция у нас дешевле в 4 раза.`
        : `Bitta komplektda farq — ${diff(5200, 5500, M, 'KGS', 100, lang)}, konstruksiya esa bizda 4 baravar arzon.`,
    },
    market: {
      title: ru ? 'Почему заказывают у нас' : 'Nega bizga buyurtma qilishadi',
      text: ru ? [
        'В Оше и Джалал-Абаде флаги-паруса почти не продают, а от Бишкека до Оша дальше, чем от Ташкента.',
        production(lang),
        'Принимаем заказы из Оша и всего юга Киргизии: Джалал-Абад, Кара-Суу, Узген, Баткен, Кызыл-Кия.',
      ] : [
        "O'sh va Jalolobodda parus bayroq deyarli sotilmaydi, Bishkekdan O'shgacha esa Toshkentdan ko'ra uzoqroq.",
        production(lang),
        "O'sh va butun Qirg'iziston janubidan buyurtma olamiz: Jalolobod, Qorasuv, O'zgan, Botken, Qizil-Qiya.",
      ],
    },
    kit: kit(lang, k), why: why(lang, k, 'KGS'), uses: uses(lang, k, { ru: 'Киргизии', uz: "Qirg'iziston" }), steps: steps(lang),
    stepsTitle: ru ? 'Как заказать из Оша' : "O'shdan qanday buyurtma qilish mumkin",
    delivery: ru ? 'Как отправить в Ош, обсудим: заберёте флаги в Ташкенте сами, отправим такси до границы или договоримся о другом способе. Заказы из соседних стран у нас уже были, проблем на границе у клиентов не возникало.'
      : "O'shga qanday jo'natishni kelishamiz: Toshkentdan o'zingiz olib ketasiz, chegaragacha taksida jo'natamiz yoki boshqa usulni topamiz. Qo'shni davlatlardan buyurtmalar bizda bo'lgan, chegarada mijozlarda muammo bo'lmagan.",
    faq: [
      faqPrice(lang, k, 'Оше', "O'shda"),
      ru ? { q: 'Почему у вас дешевле, чем в Бишкеке?', a: `Мы производитель: печатаем полотно сами, флагштоки привозим из Турции напрямую. Поэтому комплект M у нас — ${k(M)}, а в Бишкеке — 5${NB}200–5${NB}500 сомов.` }
        : { q: 'Nega Bishkekdagidan arzon?', a: `Biz ishlab chiqaruvchimiz: polotnoni o'zimiz bosamiz, flagshtoklarni Turkiyadan to'g'ridan-to'g'ri olib kelamiz. Shuning uchun M komplekt bizda ${k(M)}, Bishkekda esa 5${NB}200–5${NB}500 som.` },
      faqPay(lang, 'Киргизии', "Qirg'izistondan"),
      faqLang(lang, ['киргизском или узбекском', 'киргизском'], ["qirg'iz yoki o'zbek", "qirg'iz"]),
    ],
    formTitle: ru ? 'Заказать флаги в Ош' : "O'shga bayroq buyurtma qilish",
    wa: ru ? 'Здравствуйте! Я из Оша, хочу заказать флаги.' : "Assalomu alaykum! Men O'shdanman, bayroq buyurtma qilmoqchiman.",
    area: { city: 'Osh', country: 'Kyrgyzstan' },
  };
}

function partners(lang) {
  const ru = lang === 'ru';
  const all = (v) => `${lp(v, 'KZT', lang)}, ${lp(v, 'TJS', lang)} ${ru ? 'или' : 'yoki'} ${lp(v, 'KGS', lang)}`;
  return {
    partners: true,
    path: ru ? '/partneram/' : '/uz/hamkorlarga/',
    source: ru ? 'Партнёрам' : 'Hamkorlarga',
    crumb: ru ? 'Партнёрам' : 'Hamkorlarga',
    title: ru ? 'Флаги-паруса оптом для агентств Казахстана, Таджикистана и Киргизии | Parus Bayroq'
      : "Qozog'iston, Tojikiston va Qirg'iziston agentliklari uchun parus bayroqlar optom | Parus Bayroq",
    description: ru ? `Флаги-паруса и конструкции оптом от производителя из Ташкента — для агентств и перекупщиков из Казахстана, Таджикистана и Киргизии. Конструкция — ${lp(C, 'KZT', lang)}, в 4 раза дешевле.`
      : `Toshkentdagi ishlab chiqaruvchidan parus bayroqlar va konstruksiyalar optom — Qozog'iston, Tojikiston va Qirg'iziston agentliklari va qayta sotuvchilari uchun. Konstruksiya — ${lp(C, 'KZT', lang)}, 4 baravar arzon.`,
    h1: ru ? 'Партнёрам: флаги-паруса и конструкции оптом' : 'Hamkorlarga: parus bayroqlar va konstruksiyalar optom',
    badge: ru ? 'Для рекламных агентств, типографий и перекупщиков' : 'Reklama agentliklari, bosmaxonalar va qayta sotuvchilar uchun',
    lead: ru ? `Конструкция флага-паруса у нас стоит ${sum(C, lang)} — это ${all(C)}. В Казахстане флагшток с основанием продают примерно за 40${NB}000${NB}₸, в Бишкеке оптом — за 6${NB}900–8${NB}210 сомов. Разница — в 4 раза.`
      : `Parus bayroq konstruksiyasi bizda ${sum(C, lang)} turadi — bu ${all(C)}. Qozog'istonda asosli flagshtokni taxminan 40${NB}000 tengega, Bishkekda optom 6${NB}900–8${NB}210 somga sotishadi. Farq — 4 baravar.`,
    offerTitle: ru ? 'Что делаем для партнёров' : 'Hamkorlar uchun nima qilamiz',
    offer: ru ? [
      ['Комплекты под ключ', 'Полотно с макетом вашего клиента, флагшток и бочка — готово к установке.'],
      ['Конструкции отдельно', 'Флагшток и бочка без полотна — если печатаете сами.'],
      ['Полотна по вашим макетам', `Турецкая флажная сетка, сублимационная печать. Полотно M без конструкции — ${sum(CANVAS_M, lang)}.`],
      ['Классические флаги любого размера', 'Полотно шириной до 1,5 м и длиной до 100 м, большие флаги сшиваем. Государственные флаги — тоже.'],
    ] : [
      ['Tayyor komplektlar', "Mijozingiz maketi bilan polotno, flagshtok va bochka — o'rnatishga tayyor."],
      ['Alohida konstruksiyalar', "Polotnosiz flagshtok va bochka — agar o'zingiz bossangiz."],
      ["Maketingiz bo'yicha polotnolar", `Turkiya bayroq to'ri, sublimatsion bosma. Konstruksiyasiz M polotno — ${sum(CANVAS_M, lang)}.`],
      ["Istalgan o'lchamdagi klassik bayroqlar", "Eni 1,5 m gacha, uzunligi 100 m gacha polotno, katta bayroqlarni tikib birlashtiramiz. Davlat bayroqlari ham."],
    ],
    termsTitle: ru ? 'Как работаем с партнёрами' : 'Hamkorlar bilan qanday ishlaymiz',
    terms: ru ? [
      ['Условия', 'Цены на партии и объёмы обсуждаем лично: напишите, сколько и чего нужно. На большие заказы — скидки.'],
      ['Оплата и сроки', 'Заказы из-за границы — по предоплате: переводом на карту или наличными. Обычный срок — 2–3 дня, срок для большой партии назовём вместе с расчётом.'],
      ['Отправка', 'Заберёте партию в Ташкенте, отправим такси до границы или договоримся о другом способе. Заказы из соседних стран у нас уже были — например, из Худжанда.'],
    ] : [
      ['Shartlar', "Partiya narxlari va hajmlarni shaxsan kelishamiz: qancha va nima kerakligini yozing. Katta buyurtmalarga — chegirmalar."],
      ["To'lov va muddat", "Chet eldan buyurtmalar — oldindan to'lov bilan: kartaga o'tkazma yoki naqd pul. Odatiy muddat — 2–3 kun, katta partiya muddatini hisob-kitob bilan birga aytamiz."],
      ["Jo'natish", "Partiyani Toshkentdan olib ketasiz, chegaragacha taksida jo'natamiz yoki boshqa usulni topamiz. Qo'shni davlatlardan buyurtmalar bizda bo'lgan — masalan, Xo'janddan."],
    ],
    faq: ru ? [
      { q: 'Какие скидки для партнёров?', a: 'Зависят от объёма — назовём вместе с расчётом. Напишите, сколько флагов или конструкций нужно.' },
      { q: 'Можно купить только конструкции?', a: `Да, флагшток с бочкой продаём и отдельно, без полотна: ${sum(C, lang)} за штуку, это ${all(C)}.` },
      { q: 'Вы печатаете по нашим макетам?', a: 'Да. Пришлите макет — проверим и напечатаем. Если макета нет, дизайнер сделает его бесплатно.' },
      { q: 'Как оплатить и получить партию?', a: 'По предоплате: переводом на карту или наличными. Партию можно забрать в Ташкенте, отправить такси до границы или договориться о другом способе.' },
    ] : [
      { q: 'Hamkorlar uchun qanday chegirmalar bor?', a: "Hajmga bog'liq — hisob-kitob bilan birga aytamiz. Qancha bayroq yoki konstruksiya kerakligini yozing." },
      { q: "Faqat konstruksiya sotib olsa bo'ladimi?", a: `Ha, flagshtok va bochkani polotnosiz ham sotamiz: donasi ${sum(C, lang)}, bu ${all(C)}.` },
      { q: "Bizning maketlarimiz bo'yicha bosasizmi?", a: "Ha. Maketni yuboring — tekshirib, bosamiz. Maket bo'lmasa, dizayner uni bepul qiladi." },
      { q: "Qanday to'lash va partiyani olish mumkin?", a: "Oldindan to'lov bilan: kartaga o'tkazma yoki naqd pul. Partiyani Toshkentdan olib ketish, chegaragacha taksida jo'natish yoki boshqa usulni kelishish mumkin." },
    ],
    formTitle: ru ? 'Стать партнёром' : "Hamkor bo'lish",
    wa: ru ? 'Здравствуйте! Мы рекламное агентство, интересует оптовый заказ флагов.' : "Assalomu alaykum! Biz reklama agentligimiz, bayroqlarni optom buyurtma qilmoqchimiz.",
    area: null,
  };
}

// false until the owner approves the pages: the live build skips them (no pages, no sitemap entries);
// the test copy (npm run build:local, PREVIEW=1) always shows them.
export const ABROAD_LIVE = false;
export const abroadLive = () => ABROAD_LIVE || process.env.PREVIEW === '1';
// Last change of these pages: <lastmod> in sitemap.xml (bump when the texts or prices change).
export const ABROAD_UPDATED = '2026-12-28';
// Order matters: the cross-links block lists the pages in this order.
export const ABROAD_KEYS = ['shymkent', 'khujand', 'osh', 'partners'];
const BUILD = { shymkent, khujand, osh, partners };
export const CURRENCY_OF = { shymkent: 'KZT', khujand: 'TJS', osh: 'KGS' };
export const abroad = (key, lang) => BUILD[key](lang);
export const abroadAlternates = (key) => ({ ru: BUILD[key]('ru').path, uz: BUILD[key]('uz').path });
export { RATES, ratesDate, XS, M, C, CANVAS_M, DOUBLE_M };

// Interface strings shared by all these pages.
export const ABROAD_UI = {
  ru: {
    home: 'Главная', wa: 'Написать в WhatsApp', tg: 'Telegram', order: 'Оставить заявку',
    priceLabel: 'Флаг-парус M с конструкцией', priceSub: 'полотно 280×70 см с печатью, флагшток и бочка',
    pricesTitle: (code) => ({ KZT: 'Цены в тенге', TJS: 'Цены в сомони', KGS: 'Цены в сомах' }[code]),
    pricesAll: 'Цены в сумах, тенге, сомони и сомах',
    pricesNote: (d) => `Цены в местной валюте — примерно, по курсу на ${d}. Точную сумму к оплате назовёт менеджер.`,
    size: 'Размер, см', sumCol: 'В сумах', what: 'Что',
    parus: 'Флаг-парус с конструкцией', parusSub: 'полотно с печатью, флагшток и бочка',
    flag: 'Классический флаг', flagSub: 'с печатью, без древка',
    extras: 'Ещё', canvasOnly: 'Полотно M без конструкции', construction: 'Конструкция отдельно: флагшток и бочка', double: 'Двусторонний флаг-парус M',
    kitTitle: 'Что входит в комплект', whyTitle: 'Почему флаг, а не вывеска', usesTitle: 'Что заказывают',
    faqTitle: 'Вопросы и ответы', otherTitle: 'Другие страницы',
    partnersCta: 'Вы рекламное агентство или хотите продавать наши флаги у себя? Условия для партнёров →',
    formSub: 'Оставьте имя и номер — менеджер свяжется с вами, посчитает заказ и бесплатно подготовит макет.',
    formSource: 'Заявка со страницы',
  },
  uz: {
    home: 'Bosh sahifa', wa: 'WhatsAppda yozish', tg: 'Telegram', order: 'Ariza qoldirish',
    priceLabel: 'Konstruksiyali M parus bayroq', priceSub: 'bosmali 280×70 sm polotno, flagshtok va bochka',
    pricesTitle: (code) => ({ KZT: 'Narxlar tengeda', TJS: 'Narxlar somoniyda', KGS: "Narxlar qirg'iz somida" }[code]),
    pricesAll: "Narxlar so'm, tenge, somoniy va somda",
    pricesNote: (d) => `Mahalliy valyutadagi narxlar taxminiy, ${d} dagi kurs bo'yicha. Aniq summani menejer aytadi.`,
    size: "O'lcham, sm", sumCol: "So'mda", what: 'Nima',
    parus: 'Konstruksiyali parus bayroq', parusSub: 'bosmali polotno, flagshtok va bochka',
    flag: 'Klassik bayroq', flagSub: 'bosmali, dastasiz',
    extras: 'Yana', canvasOnly: 'Konstruksiyasiz M polotno', construction: 'Alohida konstruksiya: flagshtok va bochka', double: 'Ikki tomonlama M parus bayroq',
    kitTitle: 'Komplektga nima kiradi', whyTitle: 'Nega peshlavha emas, bayroq', usesTitle: 'Nimalarga buyurtma qilishadi',
    faqTitle: 'Savol va javoblar', otherTitle: 'Boshqa sahifalar',
    partnersCta: "Reklama agentligimisiz yoki bayroqlarimizni o'zingizda sotmoqchimisiz? Hamkorlar uchun shartlar →",
    formSub: "Ismingiz va raqamingizni qoldiring — menejer siz bilan bog'lanadi, buyurtmani hisoblaydi va maketni bepul tayyorlaydi.",
    formSource: 'Sahifadan ariza',
  },
};
