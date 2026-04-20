/* ─────────────────────────────────────────────
   SCENTORIUM BD  ·  script.js
   Shared across ALL pages (index, catalog, product, contact)
   Edit STORE_CONFIG to update contact details site-wide.
───────────────────────────────────────────── */

// ── STORE CONFIG — single source of truth ────────────────────────────────────
const STORE_CONFIG = {
  name:            'Scentorium BD',
  waNumber:        '8801933038706',       // WhatsApp — no +, no spaces
  phone:           '+8801933038706',
  email:           'hsajidul2342@gmail.com',
  address:         'Gulshan-2, Dhaka 1212, Bangladesh',
  hours:           'Sat–Thu: 10am–8pm',
  closedDay:       5,                     // 0=Sun … 5=Fri 6=Sat
  openHour:        10,
  closeHour:       20,
  currency:        'BDT',
  minFreeShipping: 3000,
};

// ── IMAGE CONFIG ──────────────────────────────
const IMG = {
  // Hero banner: local files (avoid blank hero when external image/CDN fails)
  hero: './photos/hero-banner.jpg',
  heroFallback: './photos/hero-banner.jpg',

  // Product card image — keyed by brand slug for variety
  // Category background photos
  category: {
    // For Him — Bleu de Chanel-style dark masculine bottle
    men:      'https://images.unsplash.com/photo-1547887538-047edc79e5af?w=700&q=90&fit=crop&crop=center',
    // For Her — feminine bottle surrounded by pink roses
    women:    'https://images.unsplash.com/photo-1541643600914-78b084683702?w=700&q=90&fit=crop&crop=center',
    // Unisex — sleek modern glass flacons on clean surface
    unisex:   'https://images.unsplash.com/photo-1583945499926-a03ed81e9d2a?w=700&q=90&fit=crop&crop=center',
    // Niche & Rare — artisan luxury perfume close-up, warm amber tones
    niche:    'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=700&q=90&fit=crop&crop=center',
    // Designer — iconic crystal flacon on marble surface
    designer: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=90&fit=crop&crop=center',
    // Sale — colourful perfume collection flat lay
    sale:     'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=700&q=90&fit=crop&crop=center',
  },

  // Gift set images
  gift: [
    './photos/creed-unisex-centaurus-edp-spray-33-oz-fragrances-3508440001337_2.jpg',
    './photos/carolina-herrera-ladies-good-girl-edp-spray-27-oz-fragrances-8411061026342.jpg',
    './photos/lattafa-unisex-khamrah-qahwa-edp-spray-34-oz-fragrances-6290360593661.jpg',
  ],
};

// Local product images from ./photos
const SHARED_LOCAL_IMAGES = [
  './photos/afnan-mens-9pm-edp-spray-50-oz-fragrances-6290171075769.jpg',
  './photos/afnan-unisex-9pm-elixir-extrait-de-parfum-spray-34-oz-fragrances-6290171075738_2.jpg',
  './photos/afnan-unisex-9am-dive-edp-spray-34-oz-fragrances-6290171072836_2.jpg',
  './photos/armaf-unisex-odyssey-toffee-coffee-edp-spray-34-oz-fragrances-6295199807705.jpg',
  './photos/armaf-ladies-odyssey-candee-edp-spray-20-oz-fragrances-6295199800744.jpg',
  './photos/burberry-mens-hero-edp-spray-34-oz-fragrances-3614228838016_2.jpg',
  './photos/burberry-ladies-her-elixir-edp-spray-169-oz-fragrances-3616304061936.jpg',
  './photos/bvlgari-mens-pour-homme-edp-spray-34-oz-fragrances-783320421297.jpg',
  './photos/bvlgari-aqua-bvlgari-edt-spray-w-stand-tester-33-oz-m-783320916533.jpg',
  './photos/carolina-herrera-ladies-good-girl-edp-spray-27-oz-fragrances-8411061026342.jpg',
  './photos/carolina-herrera-ladies-good-girl-edp-34-oz-fragrances-8411061024164.jpg',
  './photos/christian-dior-mens-sauvage-elixir-spray-34-oz-fragrances-3348901640916.jpg',
  './photos/creed-unisex-centaurus-edp-spray-33-oz-fragrances-3508440001337_2.jpg',
  './photos/creed-original-santal-creed-edp-spray-33-oz-100-ml-u-3508441001107.jpg',
  './photos/dior-mens-sauvage-edp-spray-68-oz-fragrances-3348901428545.jpg',
  './photos/dolce-and-gabbana-mens-devotion-pour-homme-parfum-34-oz-fragrances-8054754403138.jpg',
  './photos/dolce-and-gabbana-mens-light-blue-edt-spray-34-oz-fragrances-8057971188116.jpg',
  './photos/the-one-men-by-dolce-gabbana-edp-spray-34-oz-100-ml-m-3423473021360_2.jpg',
  './photos/lattafa-mens-asad-edp-spray-34-oz-fragrances-6291108735411.jpg',
  './photos/lattafa-unisex-khamrah-qahwa-edp-spray-34-oz-fragrances-6290360593661.jpg',
];

const CAT_ICONS = {
  men: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  women: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2v20"/><path d="M7 8h10"/><circle cx="12" cy="8" r="4"/></svg>',
  unisex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M16 3h5v5"/><path d="M21 3l-7 7"/><circle cx="10" cy="14" r="6"/></svg>',
  niche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2l2.8 5.7L21 9l-4.5 4.4L17.6 21 12 18l-5.6 3 1.1-7.6L3 9l6.2-1.3L12 2z"/></svg>',
  designer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l8 4v5c0 5-3.4 7.7-8 9-4.6-1.3-8-4-8-9V7l8-4z"/></svg>',
  sale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20.6 13.4 11 23l-9-9 9.6-9.6a2 2 0 0 1 1.4-.6H20v6.9a2 2 0 0 1-.6 1.4z"/><circle cx="16" cy="8" r="1.8"/></svg>',
};

// ── DATA ──────────────────────────────────────
const CATS = [
  {n:'For Him',      s:'Woody & Spicy',      c:'bg-him', ik:'men',      h:'catalog.html?cat=men',      imgKey:'men'},
  {n:'For Her',      s:'Floral & Oriental',  c:'bg-her', ik:'women',    h:'catalog.html?cat=women',    imgKey:'women'},
  {n:'Unisex',       s:'Bold & Fluid',       c:'bg-uni', ik:'unisex',   h:'catalog.html?cat=unisex',   imgKey:'unisex'},
  {n:'Niche & Rare', s:"Collector's Picks", c:'bg-ni',  ik:'niche',    h:'catalog.html?cat=niche',    imgKey:'niche'},
  {n:'Designer',     s:'Iconic Houses',      c:'bg-des', ik:'designer', h:'catalog.html?cat=designer', imgKey:'designer'},
  {n:'Sale',         s:'Up to 40% Off',      c:'bg-sal', ik:'sale',     h:'catalog.html?tag=sale',     imgKey:'sale', sale:true},
];

const P = [
  {br:'CHANEL',    n:"No.5 Eau de Parfum",         p:14500, v:'100ml', badge:'new'},
  {br:'TOM FORD',  n:'Oud Wood',                    p:22000, v:'50ml',  badge:'sale', was:26000},
  {br:'CREED',     n:'Aventus',                     p:28500, v:'100ml'},
  {br:'DIOR',      n:'Sauvage Elixir',              p:16800, v:'60ml',  badge:'new'},
  {br:'BYREDO',    n:"Bal d'Afrique",               p:19500, v:'100ml'},
  {br:'HERMÈS',    n:"Terre d'Hermès",              p:13200, v:'75ml'},
  {br:'JO MALONE', n:'Wood Sage & Sea Salt',        p:11800, v:'30ml',  badge:'new'},
  {br:'YSL',       n:'Black Opium',                 p:12500, v:'90ml',  badge:'sale', was:14500},
  {br:'GUERLAIN',  n:'Mon Guerlain',                p:11200, v:'50ml'},
  {br:'MFK',       n:'Baccarat Rouge 540',          p:32000, v:'70ml',  badge:'new'},
  {br:'AMOUAGE',   n:'Interlude Man',               p:24500, v:'100ml'},
  {br:'LE LABO',   n:'Santal 33',                   p:21500, v:'50ml'},
  {br:'DIPTYQUE',  n:'Do Son',                      p:14800, v:'75ml',  badge:'new'},
  {br:'PDM',       n:'Layton',                      p:18900, v:'125ml'},
  {br:'XERJOFF',   n:'Naxos',                       p:26500, v:'50ml'},
  {br:'BULGARI',   n:'Man in Black',                p:9800,  v:'60ml',  badge:'sale', was:11500},
  {br:'PRADA',     n:'Luna Rossa Ocean',            p:10500, v:'100ml'},
  {br:'BURBERRY',  n:'Her Elixir de Parfum',        p:8900,  v:'50ml',  badge:'new'},
  {br:'VERSACE',   n:'Eros Flame',                  p:8200,  v:'100ml'},
  {br:'ARMANI',    n:'Sì Passione',                 p:9500,  v:'50ml'},
  {br:'GIVENCHY',  n:"L'Interdit",                  p:10200, v:'80ml',  badge:'sale', was:12000},
  {br:'VALENTINO', n:'Born in Roma',                p:11500, v:'100ml'},
  {br:'LANCÔME',   n:'La Vie Est Belle',            p:9800,  v:'75ml'},
  {br:'GUCCI',     n:'Flora Gorgeous Gardenia',     p:8700,  v:'50ml',  badge:'new'},
  {br:"PENHALIGON'S",n:'Halfeti',                   p:22000, v:'75ml'},
  {br:'FREDERIC MALLE',n:'Portrait of a Lady',      p:29500, v:'100ml'},
  {br:'ROJA DOVE', n:'Enigma',                      p:45000, v:'100ml'},
  {br:'INITIO',    n:'Oud for Greatness',           p:27000, v:'90ml'},
  {br:'KILIAN',    n:'Black Phantom',               p:35000, v:'50ml',  badge:'new'},
  {br:'MEMO',      n:'Irish Leather',               p:23500, v:'75ml',  badge:'new'},
  {br:'LATTAFA',   n:'Badee Al Oud',                p:3800,  v:'100ml'},
  {br:'AL HARAMAIN',n:'Amber Oud',                  p:4500,  v:'60ml'},
  {br:'NISHANE',   n:'Hacivat',                     p:21000, v:'100ml'},
  {br:'HOUSE OF OUD',n:'Gold Tree',                 p:19800, v:'75ml'},
  {br:'TIZIANA TERENZI',n:'Kirke',                  p:31000, v:'100ml'},
  {br:'ETAT LIBRE', n:'Remarkable People',          p:17500, v:'100ml'},
  {br:'FRAGRANCE ONE',n:'Office for Men',           p:7200,  v:'60ml'},
  {br:'HISTOIRES DP',n:'1740',                      p:16000, v:'120ml'},
  {br:'VILHELM',   n:'Sweet Sweet Country',         p:14200, v:'50ml',  badge:'new'},
  {br:'NICHE JUNKIE',n:'Oud & Agarwood',            p:8500,  v:'60ml'},
];

const BRANDS = [
  {n:'Creed',                 o:'London · Est. 1760',   t:'Royal Warrant Holder'},
  {n:'Tom Ford',              o:'New York · Est. 2006',  t:'Fashion House Icon'},
  {n:'Maison Francis\nKurkdjian', o:'Paris · Est. 2009', t:'Perfumer to the Stars'},
  {n:'Chanel',                o:'Paris · Est. 1910',     t:'The Iconic House'},
  {n:'Amouage',               o:'Muscat · Est. 1983',    t:'Gift of Kings'},
  {n:'Byredo',                o:'Stockholm · Est. 2006', t:'Modern Niche Icon'},
  {n:'Diptyque',              o:'Paris · Est. 1961',     t:'Left Bank Aesthetic'},
  {n:'Jo Malone',             o:'London · Est. 1983',    t:'British Elegance'},
  {n:'Hermès',                o:'Paris · Est. 1837',     t:'Maison of Artisans'},
  {n:'Dior',                  o:'Paris · Est. 1946',     t:'Parisian Couture'},
  {n:'Xerjoff',               o:'Turin · Est. 2003',     t:'Italian Luxe Niche'},
  {n:'Le Labo',               o:'New York · Est. 2006',  t:'Handcrafted Weekly'},
  {n:'Roja Dove',             o:'London · Est. 2001',    t:'Professor of Perfumery'},
  {n:'Kilian Paris',          o:'Paris · Est. 2007',     t:'Olfactive Heritage'},
  {n:'Frederic Malle',        o:'Paris · Est. 2000',     t:'Éditions de Parfums'},
  {n:"Penhaligon's",          o:'London · Est. 1870',    t:'Royal Family Supplier'},
];

const TESTIS = [
  {n:'Rafiq Ahmed',      l:'Dhaka, Gulshan',  tx:"The most authentic fragrance store in Bangladesh. Ordered Creed Aventus and it's 100% genuine. Already on my third order!"},
  {n:'Sadia Islam',      l:'Chittagong',       tx:"Packaging was absolutely gorgeous — felt like a luxury gift. Tom Ford Oud Wood was exactly what I wanted."},
  {n:'Tanvir Hossain',   l:'Sylhet',           tx:"Customer service is exceptional. Helped me choose the perfect fragrance for my wife's birthday. She loved it!"},
  {n:'Mehrin Haque',     l:'Dhaka, Banani',    tx:"Finally found authentic Byredo and Le Labo without worrying about counterfeits. The selection is world-class."},
  {n:'Akhtar Hosen',     l:'Mirpur, Dhaka',    tx:"Same-day delivery is a lifesaver! Ordered on my partner's birthday morning and it arrived by 6pm. Thrilled!"},
  {n:'Naira Khan',       l:'Gulshan, Dhaka',   tx:"The fragrance consultants helped me find my signature scent via WhatsApp. Incredible personal service."},
  {n:'Fahim Rahman',     l:'Banani, Dhaka',    tx:"Best prices for authentic luxury fragrances in BD. The gift wrapping is elegant. Very impressed overall."},
  {n:'Zaira Begum',      l:'Uttara, Dhaka',    tx:"Been a customer for over a year. They never disappoint. Quality is always guaranteed and new arrivals are fantastic!"},
  {n:'Imran Chowdhury',  l:'Chittagong',       tx:"Ordered MFK Baccarat Rouge 540 and was blown away. Could not tell the difference from what I wore in Paris."},
  {n:'Tahmina Akter',    l:'Rajshahi',         tx:"Got my Chanel No.5 within 2 days in Rajshahi. Beautiful packaging, authentic product. 10/10."},
];

let tp = 0;

// ── HELPERS ───────────────────────────────────
function productImg(seed) {
  return SHARED_LOCAL_IMAGES[seed % SHARED_LOCAL_IMAGES.length];
}

// ── HERO IMAGE ────────────────────────────────
function initHero() {
  const heroEl = document.getElementById('heroBanner');
  if (!heroEl) return;
  // Keep local hero image stable and provide fallback if the file is missing.
  const imgEl = heroEl.querySelector('.hero-bg-img');
  if (imgEl) {
    const initialSrc = imgEl.getAttribute('src');
    let triedFallback = false;
    if (IMG.hero) imgEl.src = IMG.hero;
    imgEl.onerror = () => {
      if (triedFallback) {
        imgEl.onerror = null;
        return;
      }
      triedFallback = true;
      imgEl.src = IMG.heroFallback || initialSrc || '';
    };
  }
}

// ── CATEGORIES ────────────────────────────────
function rCats() {
  if (!document.getElementById('catRow')) return;
  document.getElementById('catRow').innerHTML = CATS.map(c => `
    <div class="cattile" onclick="location.href='${c.h}'">
      <div class="catbg ${c.c}" style="background-image:url('${IMG.category[c.imgKey]}')">
        <div class="catbg-overlay"></div>
      </div>
      <div class="catface">
        <div class="catic">${CAT_ICONS[c.ik]}</div>
        <div class="catn">${c.n}</div>
        <div class="cats">${c.s}</div>
      </div>
      ${c.sale ? '<div class="srib">SALE</div>' : ''}
    </div>`).join('');
}

// ── PRODUCT CARD ──────────────────────────────
function pC(p, i) {
  const img = productImg(i);
  return `<div class="pc rv" data-product-id="${i}" style="transition-delay:${i * 55}ms">
    <div class="pimg">
      <img class="pimg-photo" src="${img}" alt="${p.n}" loading="lazy">
      <div class="pvol">${p.v}</div>
      <button class="pwish" onclick="event.stopPropagation()"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="0"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
      ${p.badge === 'new' ? '<div class="pbn">New</div>' : p.badge === 'sale' ? '<div class="pbs">Sale</div>' : ''}
    </div>
    <div class="pinfo">
      <div class="pbr">${p.br}</div>
      <div class="pname">${p.n}</div>
      <div class="prow">
        <div><span class="pprice">BDT ${p.p.toLocaleString()}</span>${p.was ? `<span class="pold">BDT ${p.was.toLocaleString()}</span>` : ''}</div>
        <button class="padd" type="button" onclick="event.stopPropagation()" aria-label="Quick View"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg></button>
      </div>
      <a href="product.html?id=${i}" class="pshop" onclick="event.stopPropagation()">View Product</a>
    </div>
  </div>`;
}

function rFeat() {
  if (!document.getElementById('featGrid')) return;
  document.getElementById('featGrid').innerHTML = P.slice(0, 8).map(pC).join('');
}

// ── DEALS ─────────────────────────────────────
function rDeals() {
  if (!document.getElementById('dealsGrid')) return;
  const d = P.map((p, i) => ({ ...p, _pi: i })).filter(x => x.was).slice(0, 4);
  document.getElementById('dealsGrid').innerHTML = d.map((p, i) => {
    const img = productImg(i + 20);
    return `<div class="dc" data-product-id="${p._pi}">
      <div class="dimg">
        <img class="dimg-photo" src="${img}" alt="${p.n}" loading="lazy">
        <div class="dtbar">
          <div class="tseg"><span class="tnum" id="h${i}">00</span><span class="tlbl">HRS</span></div>
          <span class="tsep">:</span>
          <div class="tseg"><span class="tnum" id="m${i}">00</span><span class="tlbl">MIN</span></div>
          <span class="tsep">:</span>
          <div class="tseg"><span class="tnum" id="s${i}">00</span><span class="tlbl">SEC</span></div>
        </div>
      </div>
      <div class="dinfo">
        <div class="dpct">Save ${Math.round((1 - p.p / p.was) * 100)}%</div>
        <div class="dbr">${p.br}</div>
        <div class="dname">${p.n}</div>
        <div class="dprices"><span class="dprice">BDT ${p.p.toLocaleString()}</span><span class="dwas">BDT ${p.was.toLocaleString()}</span></div>
        <a href="product.html?id=${p._pi}" class="dshop" onclick="event.stopPropagation()">View Product</a>
      </div>
    </div>`;
  }).join('');

  d.forEach((_, i) => {
    const e = Date.now() + (i + 1) * 3600000 + i * 600000;
    const t = () => {
      const r = Math.max(0, e - Date.now()), pad = n => String(n).padStart(2, '0');
      const h = document.getElementById(`h${i}`), m = document.getElementById(`m${i}`), s = document.getElementById(`s${i}`);
      if (h) h.textContent = pad(Math.floor(r / 3600000));
      if (m) m.textContent = pad(Math.floor((r % 3600000) / 60000));
      if (s) s.textContent = pad(Math.floor((r % 60000) / 1000));
    };
    t(); setInterval(t, 1000);
  });
}

// ── GIFTS ─────────────────────────────────────
function rGifts() {
  if (!document.getElementById('giftGrid')) return;
  const sets = [
    {br:'SCENTORIUM', n:"Gentleman's Signature Set",   d:'Creed Aventus, Dior Sauvage, Tom Ford Oud Wood',                    p:58000, was:64500, v:'3 x 50ml', tag:'Best Seller'},
    {br:'SCENTORIUM', n:'Floral Prestige Set',         d:'Chanel No.5, YSL Black Opium, Burberry Goddess',                    p:42000, was:46900, v:'3 x 50ml', tag:'Gift Ready'},
    {br:'SCENTORIUM', n:'Niche Discovery Set',         d:"MFK Baccarat Rouge 540, Byredo Bal d'Afrique, Le Labo Santal 33", p:72500, was:79900, v:'3 x 50ml', tag:'Premium'},
    {br:'SCENTORIUM', n:'Fresh Everyday Set',          d:'Prada Luna Rossa, Bvlgari Pour Homme, Light Blue Eau Intense',     p:36500, was:40500, v:'3 x 50ml', tag:'Popular'},
    {br:'SCENTORIUM', n:'Evening Luxe Set',            d:'Carolina Herrera Good Girl, Valentino Donna, Armani Si',           p:48800, was:53200, v:'3 x 50ml', tag:'New'},
  ];
  document.getElementById('giftGrid').innerHTML = sets.map((s, i) => `
    <div class="gc rv">
      <div class="gimg">
        <img class="gimg-photo" src="${productImg(i + 40)}" alt="${s.n}" loading="lazy">
        <div class="gtag">${s.tag}</div>
      </div>
      <div class="ginfo">
        <div class="gfor">${s.br}</div>
        <div class="gname">${s.n}</div>
        <div class="gdesc">${s.d}</div>
        <div class="gmeta">${s.v}</div>
        <div class="gprices">
          <span class="gprice">BDT ${s.p.toLocaleString()}</span>
          <span class="gwas">BDT ${s.was.toLocaleString()}</span>
        </div>
        <div class="gactions">
          <a href="catalog.html?tag=gift" class="gquick">View All Gift Sets</a>
          <button class="gcart" type="button">Add to Cart</button>
        </div>
      </div>
    </div>`).join('');
}

// ── TREND CARD ────────────────────────────────
function tC(p, i) {
  const img = productImg(i + 5);
  return `<div class="tc" data-product-id="${i}">
    <div class="timg">
      <img class="timg-photo" src="${img}" alt="${p.n}" loading="lazy">
      <div class="tvol">${p.v}</div>
      ${p.badge === 'new' ? '<div style="position:absolute;top:7px;left:7px;background:var(--t);color:#fff;font-size:.52rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:2px 7px;border-radius:3px">New</div>' : p.badge === 'sale' ? '<div style="position:absolute;top:7px;left:7px;background:#E05830;color:#fff;font-size:.52rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:2px 7px;border-radius:3px">Sale</div>' : ''}
    </div>
    <div class="tinfo">
      <div class="tbr">${p.br}</div>
      <div class="tname">${p.n}</div>
      <div class="trow"><span class="tprice">BDT ${p.p.toLocaleString()}</span><button class="tbtn" type="button" onclick="event.stopPropagation()" aria-label="Quick View"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg></button></div>
      <button class="tcart" type="button" onclick="event.stopPropagation()">Add to Cart</button>
    </div>
  </div>`;
}

function rTrend() {
  if (!document.getElementById('trendGrid')) return;
  document.getElementById('trendGrid').innerHTML = P.slice(0, 20).map(tC).join('');
  tp = 1;
}

function loadMore() {
  const s = tp * 20, e = s + 20, more = P.slice(s, e);
  if (!more.length) {
    document.getElementById('lmBtn').textContent = 'All Loaded';
    document.getElementById('lmBtn').disabled = true;
    return;
  }
  document.getElementById('trendGrid').insertAdjacentHTML('beforeend', more.map((p, i) => tC(p, s + i)).join(''));
  tp++;
  if (tp * 20 >= P.length) {
    document.getElementById('lmBtn').textContent = 'All Loaded';
    document.getElementById('lmBtn').disabled = true;
  }
  rv();
}

// ── BRANDS ────────────────────────────────────
function rBrands() {
  if (!document.getElementById('brandGrid')) return;
  document.getElementById('brandGrid').innerHTML = BRANDS.map(b => `
    <div class="btile rv" onclick="location.href='catalog.html'">
      <div class="bttl">${b.n.replace('\n', '<br>')}</div>
      <div class="borg">${b.o}</div>
      <div class="btag">${b.t}</div>
    </div>`).join('');
}

// ── TESTIMONIALS ──────────────────────────────
function rTesti() {
  if (!document.getElementById('testiBelt')) return;
  const all = [...TESTIS, ...TESTIS];
  const stars = new Array(5).fill('<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6 14.95 8.58l6.6.96-4.78 4.66 1.13 6.57L12 17.67 6.1 20.77l1.13-6.57L2.45 9.54l6.6-.96L12 2.6z"/></svg>').join('');
  document.getElementById('testiBelt').innerHTML = all.map(t => `
    <div class="testc">
      <div class="tstars">${stars}</div>
      <p class="ttxt">"${t.tx}"</p>
      <div class="trev"><div class="tava">${t.n[0]}</div><div><div class="trname">${t.n}</div><div class="trloc">${t.l}</div></div></div>
    </div>`).join('');
}

// ── REVEAL ON SCROLL ──────────────────────────
function rv() {
  const obs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.04, rootMargin: '0px 0px 140px 0px' });
  document.querySelectorAll('.rv:not(.in)').forEach(el => obs.observe(el));
  // Fallback: force-reveal any cards still hidden after 900ms (handles edge cases)
  setTimeout(() => document.querySelectorAll('.rv:not(.in)').forEach(el => el.classList.add('in')), 900);
}

// ── FOOTER TOGGLE ─────────────────────────────
function ftog(el) {
  const lk = el.nextElementSibling, svg = el.querySelector('svg');
  const op = lk.style.display !== 'none' && lk.style.display !== '';
  lk.style.display = op ? 'none' : 'flex';
  if (svg) svg.style.transform = op ? '' : 'rotate(180deg)';
}

const STORE_KEYS = {
  cart: 'scentorium_cart_v1',
  wishlist: 'scentorium_wishlist_v1',
};

let CART = [];
let WISHLIST = [];
let panelMode = 'cart';

function loadStore() {
  try {
    CART = JSON.parse(localStorage.getItem(STORE_KEYS.cart) || '[]');
    WISHLIST = JSON.parse(localStorage.getItem(STORE_KEYS.wishlist) || '[]');
  } catch (_) {
    CART = [];
    WISHLIST = [];
  }
}

function saveStore() {
  localStorage.setItem(STORE_KEYS.cart, JSON.stringify(CART));
  localStorage.setItem(STORE_KEYS.wishlist, JSON.stringify(WISHLIST));
}

function itemId(item) {
  return `${item.brand}-${item.name}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function extractItemFromCard(card) {
  if (!card) return null;
  const name = card.querySelector('.pname, .dname, .gname, .tname')?.textContent?.trim();
  const brand = card.querySelector('.pbr, .dbr, .gfor, .tbr')?.textContent?.trim() || 'SCENTORIUM';
  const priceText = card.querySelector('.pprice, .dprice, .gprice, .tprice')?.textContent?.trim() || 'BDT 0';
  const price = Number((priceText.match(/\d[\d,]*/) || ['0'])[0].replace(/,/g, ''));
  const image = card.querySelector('.pimg-photo, .dimg-photo, .gimg-photo, .timg-photo')?.getAttribute('src') || '';
  if (!name) return null;
  const item = { brand, name, price, image };
  item.id = itemId(item);
  return item;
}

function updateHeaderCounts() {
  const cartCount = document.getElementById('cartCount');
  const wishlistCount = document.getElementById('wishlistCount');
  const totalQty = CART.reduce((s, x) => s + (x.qty || 1), 0);
  if (cartCount) cartCount.textContent = String(totalQty);
  if (wishlistCount) wishlistCount.textContent = String(WISHLIST.length);
}

function syncWishlistButtons() {
  const ids = new Set(WISHLIST.map(x => x.id));
  document.querySelectorAll('.pc .pwish').forEach(btn => {
    const card = btn.closest('.pc');
    const item = extractItemFromCard(card);
    const active = item && ids.has(item.id);
    btn.classList.toggle('is-active', Boolean(active));
  });
}

function addToCart(item) {
  if (!item) return;
  const existing = CART.find(x => x.id === item.id);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    item.qty = 1;
    CART.push(item);
  }
  saveStore();
  updateHeaderCounts();
  syncAcctCounts();
  if (acctTab === 'bag') renderAcctTab();
}

function changeCartQty(id, delta) {
  const item = CART.find(x => x.id === id);
  if (!item) return;
  const newQty = (item.qty || 1) + delta;
  if (newQty < 1) {
    CART = CART.filter(x => x.id !== id);
    showToast('Removed from bag', 'info');
  } else {
    item.qty = newQty;
  }
  saveStore();
  updateHeaderCounts();
  syncAcctCounts();
  renderAcctTab();
}

function toggleWishlist(item) {
  if (!item) return;
  const ix = WISHLIST.findIndex(x => x.id === item.id);
  if (ix >= 0) WISHLIST.splice(ix, 1);
  else WISHLIST.push(item);
  saveStore();
  updateHeaderCounts();
  syncAcctCounts();
  syncWishlistButtons();
  if (acctTab === 'wishlist') renderAcctTab();
}

// openSidePanel → now routes into the unified acct panel
function openSidePanel(mode) {
  openAcctPanel(mode === 'cart' ? 'bag' : 'wishlist');
}
function closeSidePanel() { closeAcctPanel(); }
// legacy compat - renderSidePanel now handled inside unified panel
function renderSidePanel() { renderAcctTab(); }

// ── TOAST NOTIFICATIONS ──
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer') || (() => {
    const div = document.createElement('div');
    div.id = 'toastContainer';
    div.className = 'toast-container';
    document.body.appendChild(div);
    return div;
  })();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  toast.innerHTML = `<div class="toast-icon">${icons[type]}</div><span>${message}</span>`;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ── QUICK VIEW MODAL ──
function createQVModal() {
  if (document.getElementById('qvModal')) return document.getElementById('qvModal');
  const wrap = document.createElement('div');
  wrap.id = 'qvModal';
  wrap.className = 'qv-modal-wrap';
  wrap.innerHTML = `
    <div class="qv-modal">
      <div class="qv-left" id="qvLeft"></div>
      <div class="qv-right" id="qvRight">
        <button type="button" class="qv-close" id="qvClose">✕</button>
        <div id="qvContent"></div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  
  document.getElementById('qvClose').addEventListener('click', closeQVModal);
  wrap.addEventListener('click', (e) => {
    if (e.target === wrap) closeQVModal();
  });
  
  return wrap;
}

function openQVModal(item) {
  const modal = createQVModal();
  document.getElementById('qvLeft').innerHTML = `<img src="${item.image}" alt="${item.name}" class="qv-image">`;
  
  const content = document.getElementById('qvContent');
  const rating = 4.8;
  const reviews = 324;
  const volumes = ['30ml', '50ml', '100ml', '125ml'];
  
  content.innerHTML = `
    <div class="qv-brand">${item.brand}</div>
    <div class="qv-name">${item.name}</div>
    
    <div class="qv-rating">
      <div class="qv-stars">
        ${[...Array(5)].map(() => '<svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.6 14.95 8.58l6.6.96-4.78 4.66 1.13 6.57L12 17.67 6.1 20.77l1.13-6.57L2.45 9.54l6.6-.96L12 2.6z"/></svg>').join('')}
      </div>
      <span class="qv-rating-text">${rating} (${reviews} reviews)</span>
    </div>
    
    <div class="qv-options">
      <label>Size</label>
      <div class="qv-option-group">
        ${volumes.map(v => `<button class="qv-option-btn ${v === '100ml' ? 'active' : ''}">${v}</button>`).join('')}
      </div>
    </div>
    
    <div class="qv-price">BDT ${item.price.toLocaleString()}</div>
    
    <div class="qv-actions">
      <button class="qv-btn qv-btn-primary" id="qvBuyNow">Buy Now</button>
      <button class="qv-btn qv-btn-secondary" id="qvAddCart">Add to Cart</button>
      <button class="qv-btn qv-btn-outline" id="qvAddWish">♡ Wishlist</button>
    </div>`;
  
  document.getElementById('qvBuyNow').onclick = () => {
    addToCart(item);
    showToast('✓ Proceeding to checkout...', 'success');
    closeQVModal();
  };
  
  document.getElementById('qvAddCart').onclick = () => {
    addToCart(item);
    showToast('✓ Added to cart!', 'success');
  };
  
  document.getElementById('qvAddWish').onclick = () => {
    toggleWishlist(item);
    showToast('♡ Added to wishlist!', 'success');
  };
  
  modal.classList.add('is-open');
}

function closeQVModal() {
  const modal = document.getElementById('qvModal');
  if (modal) modal.classList.remove('is-open');
}

function bindShopActions() {
  document.addEventListener('click', (e) => {
    // ── Card navigation: clicking card body (not buttons/links) → product page ──
    const navCard = e.target.closest('.pc[data-product-id], .tc[data-product-id], .dc[data-product-id]');
    if (navCard && !e.target.closest('button, a')) {
      window.location.href = 'product.html?id=' + navCard.dataset.productId;
      return;
    }

    const wishBtn = e.target.closest('.pwish');
    if (wishBtn) {
      e.preventDefault();
      const item = extractItemFromCard(wishBtn.closest('.pc'));
      toggleWishlist(item);
      showToast('♡ Wishlist updated!', 'success');
      return;
    }

    const quickViewBtn = e.target.closest('.padd, .tbtn');
    if (quickViewBtn) {
      e.preventDefault();
      const item = extractItemFromCard(quickViewBtn.closest('.pc, .tc'));
      if (item) openQVModal(item);
      return;
    }

    const addBtn = e.target.closest('.pshop, .dshop, .gcart, .tcart');
    if (addBtn) {
      e.preventDefault();
      addToCart(extractItemFromCard(addBtn.closest('.pc, .dc, .gc, .tc')));
      showToast('✓ Added to cart!', 'success');
      return;
    }

    const cartHeader = e.target.closest('#cartBtn');
    if (cartHeader) {
      e.preventDefault();
      openAcctPanel('bag');
      return;
    }

    const wishHeader = e.target.closest('#wishlistBtn');
    if (wishHeader) {
      e.preventDefault();
      openAcctPanel('wishlist');
      return;
    }

    const acctHeader = e.target.closest('.hact:not(#wishlistBtn):not(#cartBtn)');
    if (acctHeader) {
      e.preventDefault();
      openAcctPanel();
      return;
    }

    const removeBtn = e.target.closest('.panel-remove');
    if (removeBtn) {
      const { mode, id } = removeBtn.dataset;
      if (mode === 'cart') CART = CART.filter(x => x.id !== id);
      else WISHLIST = WISHLIST.filter(x => x.id !== id);
      saveStore();
      updateHeaderCounts();
      syncWishlistButtons();
      syncAcctCounts();
      renderAcctTab();
      showToast('Removed from ' + (mode === 'cart' ? 'bag' : 'wishlist'), 'info');
    }
  });
}

// ── INIT ──────────────────────────────────────

// -- UNIFIED SIDEBAR (Account / Wishlist / Bag) --
let acctTab = 'account';

function switchAcctTab(tab) {
  acctTab = tab;
  const panel = document.getElementById('acctPanel');
  if (!panel) return;
  // highlight tabs
  panel.querySelectorAll('.acct-tab').forEach(b => b.classList.remove('active'));
  const map = { account: 'acctTabAccount', wishlist: 'acctTabWishlist', bag: 'acctTabBag' };
  const activeBtn = document.getElementById(map[tab]);
  if (activeBtn) activeBtn.classList.add('active');
  renderAcctTab();
}

function renderAcctTab() {
  const body = document.getElementById('acctBody');
  if (!body) return;

  if (acctTab === 'account') {
    body.innerHTML = `
      <div class="acct-hero">
        <div class="acct-hero-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
        <h2>Sign In / Create Account</h2>
        <p>Enter your email to sign in or create an account</p>
      </div>
      <div class="acct-field">
        <input type="email" placeholder="Email" id="acctEmail">
      </div>
      <button type="button" class="acct-btn-primary" id="acctContinue">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        Continue
      </button>
      <div class="acct-or">or</div>
      <button type="button" class="acct-social-btn">
        <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
        Sign in with Google
      </button>
      <button type="button" class="acct-social-btn">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
        Sign in with Apple
      </button>
      <p class="acct-legal">By selecting 'Sign in,' you agree to our <a href="#">Privacy Policy</a> and <a href="#">Terms and Conditions.</a></p>
      <div class="acct-glass-row">
        <div class="acct-glass-row-left">
          <div class="acct-glass-row-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
          <div><div class="acct-glass-row-label">Track order</div></div>
        </div>
        <svg class="acct-glass-row-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
      <div class="acct-glass-row">
        <div class="acct-glass-row-left">
          <div class="acct-glass-row-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
          <div><div class="acct-glass-row-label">Help Center</div></div>
        </div>
        <svg class="acct-glass-row-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
      <div class="acct-messages-pill">
        <div class="acct-messages-pill-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
        <span class="acct-messages-pill-text">All caught up! <strong>0 new messages</strong></span>
        <svg class="acct-glass-row-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </div>`;
    document.getElementById('acctContinue').addEventListener('click', () => {
      const email = document.getElementById('acctEmail').value;
      if (email) showToast('Check your email for a sign-in link!', 'success');
      else showToast('Please enter your email address.', 'info');
    });
    return;
  }

  const list = acctTab === 'bag' ? CART : WISHLIST;
  const label = acctTab === 'bag' ? 'cart' : 'wishlist';
  const emptyIcon = acctTab === 'bag'
    ? '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
    : '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';

  if (!list.length) {
    body.innerHTML = `
      <div class="acct-empty-state">
        <div class="acct-empty-icon">${emptyIcon}</div>
        <p class="acct-empty-title">Your ${acctTab === 'bag' ? 'bag' : 'wishlist'} is empty</p>
        <p class="acct-empty-sub">Browse our collection and add items you love.</p>
        <button class="acct-btn-primary" onclick="closeAcctPanel()" style="margin-top:4px">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
          Continue Shopping
        </button>
      </div>`;
    return;
  }

  const total = list.reduce((s, x) => s + (x.price * (x.qty || 1)), 0);

  body.innerHTML = `
    <div class="acct-list-header">
      <span class="acct-list-count">${acctTab === 'bag' ? (list.reduce((s,x)=>s+(x.qty||1),0)) : list.length} item${(acctTab === 'bag' ? list.reduce((s,x)=>s+(x.qty||1),0) : list.length) !== 1 ? 's' : ''}</span>
      ${acctTab === 'bag' ? `<span class="acct-list-total">BDT ${total.toLocaleString()}</span>` : ''}
    </div>
    <div class="acct-items">
      ${list.map(item => {
        const qty = item.qty || 1;
        const lineTotal = (item.price * qty).toLocaleString();
        const isCart = acctTab === 'bag';
        return `
        <div class="acct-item">
          <div class="acct-item-img-wrap">
            <img src="${item.image}" alt="${item.name}" class="acct-item-img">
          </div>
          <div class="acct-item-info">
            <p class="acct-item-brand">${item.brand}</p>
            <p class="acct-item-name">${item.name}</p>
            <p class="acct-item-price">BDT ${isCart ? lineTotal : item.price.toLocaleString()}</p>
            ${isCart ? `
            <div class="acct-qty-row">
              <button class="acct-qty-btn" onclick="changeCartQty('${item.id}',-1)" type="button">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </button>
              <span class="acct-qty-num">${qty}</span>
              <button class="acct-qty-btn" onclick="changeCartQty('${item.id}',1)" type="button">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </button>
            </div>` : ''}
          </div>
          <button type="button" class="acct-item-remove panel-remove" data-mode="${label}" data-id="${item.id}" title="Remove">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>`;
      }).join('')}
    </div>
    ${acctTab === 'bag' ? `
    <div class="acct-checkout-bar">
      <div class="acct-checkout-total">
        <span>Total</span>
        <span>BDT ${total.toLocaleString()}</span>
      </div>
      <button class="acct-btn-primary" style="margin-top:10px" onclick="window.location.href='checkout.html'">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        Checkout
      </button>
      <p class="acct-checkout-note">Free delivery on orders above ${STORE_CONFIG.currency} ${STORE_CONFIG.minFreeShipping.toLocaleString()}</p>
    </div>` : ''}`;
}

function ensureAcctPanel() {
  if (document.getElementById('acctPanel')) return;
  const wrap = document.createElement('div');
  wrap.id = 'acctPanel';
  wrap.innerHTML = `
    <div class="acct-backdrop" id="acctBackdrop"></div>
    <aside class="acct-drawer" id="acctDrawer">
      <div class="acct-drawer-head">
        <div class="acct-tabs">
          <button class="acct-tab active" id="acctTabAccount">My Account</button>
          <button class="acct-tab" id="acctTabWishlist">Wishlist(<span id="acctWishCount">0</span>)</button>
          <button class="acct-tab" id="acctTabBag">Bag(<span id="acctBagCount">0</span>)</button>
        </div>
        <button type="button" class="acct-close-x" id="acctClose">&#x2715;</button>
      </div>
      <div class="acct-body" id="acctBody"></div>
    </aside>`;
  document.body.appendChild(wrap);
  document.getElementById('acctBackdrop').addEventListener('click', closeAcctPanel);
  document.getElementById('acctClose').addEventListener('click', closeAcctPanel);
  document.getElementById('acctTabAccount').addEventListener('click', () => switchAcctTab('account'));
  document.getElementById('acctTabWishlist').addEventListener('click', () => switchAcctTab('wishlist'));
  document.getElementById('acctTabBag').addEventListener('click', () => switchAcctTab('bag'));
}

function syncAcctCounts() {
  const bc = document.getElementById('acctBagCount');
  const wc = document.getElementById('acctWishCount');
  if (bc) bc.textContent = CART.length;
  if (wc) wc.textContent = WISHLIST.length;
}

function openAcctPanel(tab) {
  acctTab = tab || 'account';
  ensureAcctPanel();
  syncAcctCounts();
  switchAcctTab(acctTab);
  document.getElementById('acctPanel').classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeAcctPanel() {
  const p = document.getElementById('acctPanel');
  if (p) p.classList.remove('is-open');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  // These must always run on every page
  loadStore();
  bindShopActions();
  updateHeaderCounts();
  syncWishlistButtons();

  // Index-only — guarded so they don't throw on catalog/product/contact pages
  initHero();
  if (document.getElementById('catRow'))      rCats();
  if (document.getElementById('featGrid'))    rFeat();
  if (document.getElementById('dealsGrid'))   rDeals();
  if (document.getElementById('giftGrid'))    rGifts();
  if (document.getElementById('trendGrid'))   rTrend();
  if (document.getElementById('testiBelt'))   rTesti();
  if (document.getElementById('brandGrid'))   rBrands();

  // Keyboard: Escape closes any open panel or modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeQVModal(); closeAcctPanel(); }
  });

  setTimeout(() => {
    rv();
    window.addEventListener('scroll', rv, { passive: true });
  }, 100);
  rv();
});



