export const SITE = 'https://parusbayroq.uz';
export const LANGS = ['ru', 'uz'];
export const CONTACTS = {
  phone: '+998979000133', phoneText: '+998 97 900 01 33',
  manager: 'https://t.me/shox_11_01',
  // WhatsApp on the same number (owner 28.12.2026); used on the pages for neighbouring countries.
  whatsapp: 'https://wa.me/998979000133',
  channel: 'https://t.me/parusbayroq',
  instagram: 'https://www.instagram.com/parusbayroq/',
  // Yandex Maps card (owner 07.12.2026) and its embeddable widget.
  map: 'https://yandex.uz/maps/org/parus_bayroq/3296432984/',
  mapWidget: 'https://yandex.ru/map-widget/v1/?oid=3296432984&ol=biz&z=16',
  // Reviews tab of the same card: the «leave a review» button under the reviews on the home page.
  mapReviews: 'https://yandex.uz/maps/org/parus_bayroq/3296432984/reviews/',
  // Google Maps card (owner 24.12.2026; address fixed to Shota Rustaveli 150 the same day).
  google: 'https://share.google/FvIjGj7yHukaB1SGF',
};
// Kazakh, Tajik and Kyrgyz exist only on the pages for neighbouring countries: the rest of the site is Russian there.
export const paths = (lang) => lang === 'ru' || !LANGS.includes(lang)
  ? { home: '/', privacy: '/privacy/' }
  : { home: `/${lang}/`, privacy: `/${lang}/privacy/` };

export const META = {
  ru: {
    title: 'Флаг парус и рекламные флаги на заказ в Ташкенте | Parus Bayroq',
    description: 'Рекламные флаги на заказ: парус (виндер), перо, растяжка, флаги с логотипом — от 75 000 сум. Производитель в Ташкенте, 14 лет на рынке, бесплатный дизайн, срочно — от 2 часов.',
    keywords: 'флаг парус, рекламный флаг, флаг виндер, флаг перо, флаги на заказ, реклама флаг Ташкент, байроқ, parus bayroq, рекламные флаги Узбекистан, флаг растяжка, флажная сетка, yelkan bayroq, reklama bayroq, флаг классика, реклама флаг Узбекистан, уличная реклама флаги, изготовление флагов Ташкент, флаги для бизнеса, флаги для кафе, флаги для магазинов',
    locale: 'ru_RU', street: 'ул. Шота Руставели, 150', city: 'Ташкент',
  },
  uz: {
    title: 'Parus bayroq va reklama bayroqlari Toshkentda | Parus Bayroq',
    description: "Buyurtma asosida reklama bayroqlari: parus (vinder), pero, rastyajka, logotipli bayroqlar — 75 000 so'mdan. Toshkentda ishlab chiqaruvchi, bozorda 14 yil, bepul dizayn, shoshilinch — 2 soatdan.",
    keywords: "parus bayroq, yelkan bayroq, reklama bayroqlari, reklama bayroq, bayroq buyurtma, logotipli bayroq, bayroq narxi, bayroq tayyorlash, Toshkent",
    locale: 'uz_UZ', street: "Shota Rustaveli ko'chasi, 150", city: 'Toshkent',
  },
  // Pages for neighbouring countries only (src/content/abroad-local.mjs).
  kk: { locale: 'kk_KZ', street: 'Шота Руставели көшесі, 150', city: 'Ташкент' },
  tg: { locale: 'tg_TJ', street: 'кӯчаи Шота Руставели, 150', city: 'Тошкент' },
  ky: { locale: 'ky_KG', street: 'Шота Руставели көчөсү, 150', city: 'Ташкент' },
};

export function businessSchema(lang, description) {
  const m = META[lang];
  return {
    '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${SITE}/#business`,
    name: 'Parus Bayroq', description, url: SITE + paths(lang).home,
    logo: `${SITE}/img/logo-512.png`, image: `${SITE}/images/og-image.jpg`,
    telephone: CONTACTS.phone, priceRange: '75 000–500 000 UZS', currenciesAccepted: 'UZS',
    address: { '@type': 'PostalAddress', streetAddress: m.street, addressLocality: m.city, addressCountry: 'UZ' },
    areaServed: { '@type': 'Country', name: 'Uzbekistan' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '18:30' }],
    paymentAccepted: 'Click, Payme, Cash, Bank transfer',
    hasMap: CONTACTS.map,
    sameAs: [CONTACTS.channel, CONTACTS.instagram, CONTACTS.map, CONTACTS.google],
  };
}

// Last content change of the static pages (home, order page, privacy) — bump when they change.
// Used as <lastmod> in sitemap.xml so search engines trust the dates.
export const STATIC_UPDATED = '2026-12-24';
