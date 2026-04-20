/* ═══════════════════════════════════════════
   SCENTORIUM BD — CATALOG SCRIPT
   catalog.js
═══════════════════════════════════════════ */

/* ── LOCAL PRODUCT IMAGES ── */
const LOCAL_IMGS = [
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
function pImg(i) { return LOCAL_IMGS[i % LOCAL_IMGS.length]; }

/* ── FULL CATALOG DATA ── */
/* Each product: { id, br, n, p, v, badge, was, cats[], tags[] } */
const CATALOG = [
  {id:0,  br:'CHANEL',        n:"No.5 Eau de Parfum",          p:14500, v:'100ml',             cats:['women','designer']           },
  {id:1,  br:'TOM FORD',      n:'Oud Wood',                    p:22000, v:'50ml',  badge:'sale',was:26000, cats:['men','unisex','niche','designer']},
  {id:2,  br:'CREED',         n:'Aventus',                     p:28500, v:'100ml',             cats:['men','niche']                },
  {id:3,  br:'DIOR',          n:'Sauvage Elixir',              p:16800, v:'60ml',  badge:'new',  cats:['men','designer']           },
  {id:4,  br:'BYREDO',        n:"Bal d'Afrique",               p:19500, v:'100ml',             cats:['unisex','niche']             },
  {id:5,  br:'HERMÈS',        n:"Terre d'Hermès",              p:13200, v:'75ml',              cats:['men','designer']             },
  {id:6,  br:'JO MALONE',     n:'Wood Sage & Sea Salt',        p:11800, v:'30ml',  badge:'new',  cats:['unisex','designer']        },
  {id:7,  br:'YSL',           n:'Black Opium',                 p:12500, v:'90ml',  badge:'sale',was:14500, cats:['women','designer']},
  {id:8,  br:'GUERLAIN',      n:'Mon Guerlain',                p:11200, v:'50ml',              cats:['women','designer']           },
  {id:9,  br:'MFK',           n:'Baccarat Rouge 540',          p:32000, v:'70ml',  badge:'new',  cats:['unisex','niche']           },
  {id:10, br:'AMOUAGE',       n:'Interlude Man',               p:24500, v:'100ml',             cats:['men','niche']                },
  {id:11, br:'LE LABO',       n:'Santal 33',                   p:21500, v:'50ml',              cats:['unisex','niche']             },
  {id:12, br:'DIPTYQUE',      n:'Do Son',                      p:14800, v:'75ml',  badge:'new',  cats:['women','niche']            },
  {id:13, br:'PDM',           n:'Layton',                      p:18900, v:'125ml',             cats:['men','niche']                },
  {id:14, br:'XERJOFF',       n:'Naxos',                       p:26500, v:'50ml',              cats:['men','niche']                },
  {id:15, br:'BULGARI',       n:'Man in Black',                p:9800,  v:'60ml',  badge:'sale',was:11500, cats:['men','designer'] },
  {id:16, br:'PRADA',         n:'Luna Rossa Ocean',            p:10500, v:'100ml',             cats:['men','designer']             },
  {id:17, br:'BURBERRY',      n:'Her Elixir de Parfum',        p:8900,  v:'50ml',  badge:'new',  cats:['women','designer']         },
  {id:18, br:'VERSACE',       n:'Eros Flame',                  p:8200,  v:'100ml',             cats:['men','designer']             },
  {id:19, br:'ARMANI',        n:'Sì Passione',                 p:9500,  v:'50ml',              cats:['women','designer']           },
  {id:20, br:'GIVENCHY',      n:"L'Interdit",                  p:10200, v:'80ml',  badge:'sale',was:12000, cats:['women','designer']},
  {id:21, br:'VALENTINO',     n:'Born in Roma',                p:11500, v:'100ml',             cats:['unisex','designer']          },
  {id:22, br:'LANCÔME',       n:'La Vie Est Belle',            p:9800,  v:'75ml',              cats:['women','designer']           },
  {id:23, br:'GUCCI',         n:'Flora Gorgeous Gardenia',     p:8700,  v:'50ml',  badge:'new',  cats:['women','designer']         },
  {id:24, br:"PENHALIGON'S",  n:'Halfeti',                     p:22000, v:'75ml',              cats:['unisex','niche']             },
  {id:25, br:'FREDERIC MALLE',n:'Portrait of a Lady',          p:29500, v:'100ml',             cats:['women','niche']              },
  {id:26, br:'ROJA DOVE',     n:'Enigma',                      p:45000, v:'100ml',             cats:['unisex','niche']             },
  {id:27, br:'INITIO',        n:'Oud for Greatness',           p:27000, v:'90ml',              cats:['unisex','niche']             },
  {id:28, br:'KILIAN',        n:'Black Phantom',               p:35000, v:'50ml',  badge:'new',  cats:['unisex','niche']           },
  {id:29, br:'MEMO',          n:'Irish Leather',               p:23500, v:'75ml',  badge:'new',  cats:['unisex','niche']           },
  {id:30, br:'LATTAFA',       n:'Badee Al Oud',                p:3800,  v:'100ml',             cats:['unisex','niche']             },
  {id:31, br:'AL HARAMAIN',   n:'Amber Oud',                   p:4500,  v:'60ml',              cats:['unisex','niche']             },
  {id:32, br:'NISHANE',       n:'Hacivat',                     p:21000, v:'100ml',             cats:['men','niche']                },
  {id:33, br:'HOUSE OF OUD',  n:'Gold Tree',                   p:19800, v:'75ml',              cats:['unisex','niche']             },
  {id:34, br:'TIZIANA TERENZI',n:'Kirke',                      p:31000, v:'100ml',             cats:['women','niche']              },
  {id:35, br:'ETAT LIBRE',    n:'Remarkable People',           p:17500, v:'100ml',             cats:['unisex','niche']             },
  {id:36, br:'FRAGRANCE ONE', n:'Office for Men',              p:7200,  v:'60ml',              cats:['men','designer']             },
  {id:37, br:'HISTOIRES DP',  n:'1740',                        p:16000, v:'120ml',             cats:['men','niche']                },
  {id:38, br:'VILHELM',       n:'Sweet Sweet Country',         p:14200, v:'50ml',  badge:'new',  cats:['unisex','niche']           },
  {id:39, br:'NICHE JUNKIE',  n:'Oud & Agarwood',              p:8500,  v:'60ml',              cats:['unisex','niche']             },
];

/* ── CATEGORY CONFIG ── */
const CATS = [
  { key:'all',      label:'All Products',   icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>' },
  { key:'men',      label:'For Him',        icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
  { key:'women',    label:'For Her',        icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20"/><path d="M7 8h10"/><circle cx="12" cy="8" r="4"/></svg>' },
  { key:'unisex',   label:'Unisex',         icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5"/><path d="M21 3l-7 7"/><circle cx="10" cy="14" r="6"/></svg>' },
  { key:'niche',    label:'Niche & Rare',   icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.8 5.7L21 9l-4.5 4.4L17.6 21 12 18l-5.6 3 1.1-7.6L3 9l6.2-1.3L12 2z"/></svg>' },
  { key:'designer', label:'Designer',       icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 4v5c0 5-3.4 7.7-8 9-4.6-1.3-8-4-8-9V7l8-4z"/></svg>' },
];

/* ── STATE ── */
let activeCat   = 'all';
let showNew     = false;
let showSale    = false;
let priceMin    = 0;
let priceMax    = 999999;
let sortMode    = 'default';
let visibleCount = 20;
const PAGE_SIZE  = 20;

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  readURLParams();
  buildCategoryPills();
  renderPillCounts();
  renderProducts();
  bindEvents();
});

function readURLParams() {
  const p = new URLSearchParams(window.location.search);
  const cat = p.get('cat');
  const tag = p.get('tag');
  if (cat && CATS.find(c => c.key === cat)) activeCat = cat;
  if (tag === 'sale') { showSale = true; }
}

/* ── BUILD SIDEBAR PILLS ── */
function buildCategoryPills() {
  const wrap = document.getElementById('catPills');
  if (!wrap) return;
  wrap.innerHTML = CATS.map(c => `
    <div class="cat-pill ${activeCat === c.key ? 'active' : ''}" data-cat="${c.key}" onclick="setCategory('${c.key}')">
      <div class="cat-pill-left">
        <span class="cat-pill-icon">${c.icon}</span>
        <span>${c.label}</span>
      </div>
      <span class="cat-count" id="count-${c.key}">0</span>
    </div>
  `).join('');
}

function renderPillCounts() {
  CATS.forEach(c => {
    const el = document.getElementById('count-' + c.key);
    if (!el) return;
    const n = c.key === 'all' ? CATALOG.length : CATALOG.filter(p => p.cats.includes(c.key)).length;
    el.textContent = n;
  });
}

/* ── FILTER LOGIC ── */
function getFiltered() {
  return CATALOG.filter(p => {
    if (activeCat !== 'all' && !p.cats.includes(activeCat)) return false;
    if (showNew  && p.badge !== 'new')  return false;
    if (showSale && p.badge !== 'sale') return false;
    if (p.p < priceMin || p.p > priceMax) return false;
    return true;
  });
}

function getSorted(list) {
  const sorted = [...list];
  if (sortMode === 'price-asc')  sorted.sort((a,b) => a.p - b.p);
  if (sortMode === 'price-desc') sorted.sort((a,b) => b.p - a.p);
  if (sortMode === 'name')       sorted.sort((a,b) => a.n.localeCompare(b.n));
  if (sortMode === 'new')        sorted.sort((a,b) => (a.badge === 'new' ? -1 : 1));
  return sorted;
}

/* ── RENDER PRODUCTS ── */
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('catEmpty');
  const info = document.getElementById('resultInfo');
  const loadWrap = document.getElementById('loadMoreWrap');
  const activeTags = document.getElementById('activeTags');

  const filtered  = getFiltered();
  const sorted    = getSorted(filtered);
  const visible   = sorted.slice(0, visibleCount);

  // result info
  if (info) info.innerHTML = `Showing <strong>${visible.length}</strong> of <strong>${filtered.length}</strong> fragrances`;

  // active filter tags
  if (activeTags) {
    const tags = [];
    if (activeCat !== 'all') tags.push({ label: CATS.find(c=>c.key===activeCat)?.label, clear:'cat' });
    if (showNew)  tags.push({ label:'New Arrivals', clear:'new' });
    if (showSale) tags.push({ label:'On Sale', clear:'sale' });
    if (priceMin > 0 || priceMax < 999999) tags.push({ label:`BDT ${priceMin.toLocaleString()}–${priceMax === 999999 ? '∞' : priceMax.toLocaleString()}`, clear:'price' });
    activeTags.innerHTML = tags.map(t => `
      <div class="filter-tag">
        ${t.label}
        <button onclick="clearFilter('${t.clear}')" title="Remove filter">✕</button>
      </div>
    `).join('');
  }

  // empty state
  if (!filtered.length) {
    if (grid) grid.innerHTML = '';
    if (empty) empty.style.display = '';
    if (loadWrap) loadWrap.style.display = 'none';
    return;
  }
  if (empty) empty.style.display = 'none';

  // render cards
  if (grid) {
    grid.innerHTML = visible.map((p, i) => {
      const img = pImg(p.id);
      return `
      <div class="pc" onclick="location.href='product.html?id=${p.id}'">
        <div class="pimg">
          <img class="pimg-photo" src="${img}" alt="${p.n}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=400&q=80&fit=crop'">
          <div class="pvol">${p.v}</div>
          <button class="pwish" onclick="event.stopPropagation();toggleWish(${p.id},this)" title="Wishlist">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          ${p.badge === 'new'  ? '<div class="pbn">New</div>'  : ''}
          ${p.badge === 'sale' ? '<div class="pbs">Sale</div>' : ''}
        </div>
        <div class="pinfo">
          <div class="pbr">${p.br}</div>
          <div class="pname">${p.n}</div>
          <div class="prow">
            <div>
              <span class="pprice">BDT ${p.p.toLocaleString()}</span>
              ${p.was ? `<span class="pold">BDT ${p.was.toLocaleString()}</span>` : ''}
            </div>
            <button class="padd" onclick="event.stopPropagation();addToCart(${p.id})" title="Add to cart">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
          <a href="product.html?id=${p.id}" class="pshop" onclick="event.stopPropagation()">View Product</a>
        </div>
      </div>`;
    }).join('');
  }

  // load more
  if (loadWrap) {
    loadWrap.style.display = filtered.length > visibleCount ? '' : 'none';
  }

  syncWishButtons();
}

/* ── CATEGORY FILTER ── */
function setCategory(cat) {
  activeCat = cat;
  visibleCount = PAGE_SIZE;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
  renderProducts();
  updateURL();
}

function clearFilter(type) {
  if (type === 'cat')  { activeCat = 'all'; document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === 'all')); }
  if (type === 'new')  { showNew  = false; const el = document.getElementById('chkNew');  if(el) el.checked = false; }
  if (type === 'sale') { showSale = false; const el = document.getElementById('chkSale'); if(el) el.checked = false; }
  if (type === 'price'){ priceMin = 0; priceMax = 999999; const mn = document.getElementById('priceMin'); const mx = document.getElementById('priceMax'); if(mn) mn.value=''; if(mx) mx.value=''; }
  visibleCount = PAGE_SIZE;
  renderProducts();
  updateURL();
}

function clearAllFilters() {
  activeCat = 'all'; showNew = false; showSale = false; priceMin = 0; priceMax = 999999; visibleCount = PAGE_SIZE;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));
  const mn = document.getElementById('priceMin'); if(mn) mn.value = '';
  const mx = document.getElementById('priceMax'); if(mx) mx.value = '';
  const n = document.getElementById('chkNew');  if(n) n.checked = false;
  const s = document.getElementById('chkSale'); if(s) s.checked = false;
  renderProducts();
  updateURL();
}

function applyPrice() {
  const mn = document.getElementById('priceMin');
  const mx = document.getElementById('priceMax');
  priceMin = parseInt(mn?.value) || 0;
  priceMax = parseInt(mx?.value) || 999999;
  visibleCount = PAGE_SIZE;
  renderProducts();
}

function loadMore() {
  visibleCount += PAGE_SIZE;
  renderProducts();
}

function updateURL() {
  const p = new URLSearchParams();
  if (activeCat !== 'all') p.set('cat', activeCat);
  if (showSale) p.set('tag', 'sale');
  const newURL = window.location.pathname + (p.toString() ? '?' + p.toString() : '');
  window.history.replaceState({}, '', newURL);
}

/* ── BIND EVENTS ── */
function bindEvents() {
  // sort
  const sortSel = document.getElementById('sortSelect');
  const mobSort = document.getElementById('mobSortSelect');
  [sortSel, mobSort].forEach(s => {
    if (!s) return;
    s.addEventListener('change', () => { sortMode = s.value; if(s === sortSel && mobSort) mobSort.value = s.value; if(s === mobSort && sortSel) sortSel.value = s.value; visibleCount = PAGE_SIZE; renderProducts(); });
  });

  // badge checkboxes
  const chkNew  = document.getElementById('chkNew');
  const chkSale = document.getElementById('chkSale');
  if (chkNew)  chkNew.addEventListener('change',  () => { showNew  = chkNew.checked;  visibleCount = PAGE_SIZE; renderProducts(); });
  if (chkSale) chkSale.addEventListener('change', () => { showSale = chkSale.checked; visibleCount = PAGE_SIZE; renderProducts(); });

  // mobile sidebar
  const openBtn = document.getElementById('mobFilterBtn');
  const overlay = document.getElementById('sidebarOverlay');
  const closeBtn = document.getElementById('sidebarClose');
  const sidebar = document.querySelector('.cat-sidebar');
  function openSidebar() {
    sidebar?.classList.add('mob-open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeSidebar() {
    sidebar?.classList.remove('mob-open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (openBtn)  openBtn.addEventListener('click', openSidebar);
  if (overlay)  overlay.addEventListener('click', closeSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);

  // search in header
  const srchIn  = document.querySelector('.srch-in');
  const srchBtn = document.querySelector('.srch-btn');
  if (srchIn) {
    srchIn.addEventListener('keydown', e => {
      if (e.key === 'Enter') searchProducts(srchIn.value);
    });
  }
  if (srchBtn) srchBtn.addEventListener('click', () => searchProducts(srchIn?.value || ''));
}

function searchProducts(q) {
  q = q.trim().toLowerCase();
  if (!q) return;
  // Filter CATALOG in-place by name/brand match
  const grid = document.getElementById('productGrid');
  const results = CATALOG.filter(p => p.n.toLowerCase().includes(q) || p.br.toLowerCase().includes(q));
  const info = document.getElementById('resultInfo');
  if (info) info.innerHTML = `<strong>${results.length}</strong> results for "<strong>${q}</strong>"`;
  if (!grid) return;
  if (!results.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--txl)"><div style="font-size:2.5rem;opacity:.4;margin-bottom:12px">🔍</div><p style="font-family:var(--fd);font-size:1.4rem;color:var(--tx);margin-bottom:6px">No results found</p><p style="font-size:.88rem">Try a different brand or fragrance name.</p></div>`;
    return;
  }
  grid.innerHTML = results.slice(0,20).map(p => `
    <div class="pc" onclick="location.href='product.html?id=${p.id}'">
      <div class="pimg">
        <img class="pimg-photo" src="${pImg(p.id)}" alt="${p.n}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=400&q=80&fit=crop'">
        <div class="pvol">${p.v}</div>
        ${p.badge === 'new'  ? '<div class="pbn">New</div>'  : ''}
        ${p.badge === 'sale' ? '<div class="pbs">Sale</div>' : ''}
      </div>
      <div class="pinfo">
        <div class="pbr">${p.br}</div>
        <div class="pname">${p.n}</div>
        <div class="prow">
          <div><span class="pprice">BDT ${p.p.toLocaleString()}</span>${p.was?`<span class="pold">BDT ${p.was.toLocaleString()}</span>`:''}</div>
          <button class="padd" onclick="event.stopPropagation();addToCart(${p.id})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
        </div>
        <a href="product.html?id=${p.id}" class="pshop" onclick="event.stopPropagation()">View Product</a>
      </div>
    </div>`).join('');
}

/* ── WISHLIST ── */
function loadWish() { try { return JSON.parse(localStorage.getItem('scentorium_wishlist_v1') || '[]'); } catch { return []; } }
function saveWish(w) { localStorage.setItem('scentorium_wishlist_v1', JSON.stringify(w)); }

function toggleWish(id, btn) {
  const w = loadWish();
  const idx = w.findIndex(x => x.id === 'wish_' + id);
  if (idx > -1) {
    w.splice(idx, 1);
    btn.classList.remove('wished');
    btn.querySelector('svg').setAttribute('fill','none');
    showToast('Removed from wishlist', false);
  } else {
    const p = CATALOG.find(x => x.id === id);
    if (p) w.push({ id:'wish_'+id, name:p.n, brand:p.br, price:p.p, image: pImg(p.id) });
    btn.classList.add('wished');
    btn.querySelector('svg').setAttribute('fill','currentColor');
    showToast('Added to wishlist ♡', false);
  }
  saveWish(w);
  updateWishCount();
}

function syncWishButtons() {
  const w = loadWish();
  document.querySelectorAll('.pwish').forEach(btn => {
    const card = btn.closest('.pc');
    if (!card) return;
    const link = card.querySelector('.pshop');
    if (!link) return;
    const id = parseInt(new URL(link.href).searchParams.get('id'));
    const wished = w.some(x => x.id === 'wish_' + id);
    btn.classList.toggle('wished', wished);
    btn.querySelector('svg')?.setAttribute('fill', wished ? 'currentColor' : 'none');
  });
}

function updateWishCount() {
  const w = loadWish();
  document.querySelectorAll('.hbadge').forEach(b => {
    if (b.closest('.hact')?.textContent.includes('Wishlist')) b.textContent = w.length;
  });
}

/* ── CART ── */
function loadCart() { try { return JSON.parse(localStorage.getItem('scentorium_cart_v1') || '[]'); } catch { return []; } }
function saveCart(c) { localStorage.setItem('scentorium_cart_v1', JSON.stringify(c)); }

function addToCart(id) {
  const p = CATALOG.find(x => x.id === id);
  if (!p) return;
  const cart = loadCart();
  cart.push({ id: 'cart_' + id + '_' + Date.now(), name: p.n, brand: p.br, price: p.p, volume: p.v, image: pImg(p.id) });
  saveCart(cart);
  updateCartCount();
  showToast(`Added to cart — ${p.n}`, false);
}

function updateCartCount() {
  const c = loadCart();
  document.querySelectorAll('.hbadge').forEach(b => {
    if (b.closest('.hact')?.textContent.includes('Cart')) b.textContent = c.length;
  });
}

/* ── FOOTER ACCORDION ── */
function ftog(el) {
  const lk = el.nextElementSibling, svg = el.querySelector('svg');
  const op = lk.style.display !== 'none' && lk.style.display !== '';
  lk.style.display = op ? 'none' : 'flex';
  if (svg) svg.style.transform = op ? '' : 'rotate(180deg)';
}

/* ── TOAST ── */
let _tt;
function showToast(msg, isErr) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'show' + (isErr ? ' err' : '');
  clearTimeout(_tt);
  _tt = setTimeout(() => t.className = '', 2800);
}
