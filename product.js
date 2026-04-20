/* ═══════════════════════════════════════════════════
   SCENTORIUM BD — PRODUCT PAGE SCRIPT
   product.js
═══════════════════════════════════════════════════ */

const CART_KEY    = 'scentorium_cart_v1';
const WISH_KEY    = 'scentorium_wish_v1';
const REVIEWS_KEY = 'scentorium_reviews_v1';

/* ──────────────────────────────────────────────────
   PRODUCT DATA — mirrors and extends script.js P[]
   Each product is identified by index (id param in URL)
────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 0, br: 'CHANEL', n: "No.5 Eau de Parfum", badge: 'new',
    origin: 'Paris · France',
    tagline: 'The world\'s most iconic fragrance — timeless, radiant, eternally feminine.',
    desc: `<p>Chanel No.5 is the first abstract fragrance created by Gabrielle "Coco" Chanel in 1921. It was composed by the legendary perfumer Ernest Beaux. Unlike the single-floral scents that dominated the era, No.5 was revolutionary — a lush, multi-layered composition that smelled unmistakably of a woman, not just a flower.</p>
<p>The Eau de Parfum concentration deepens the original formula, adding a richer, more sensuous dimension. Warm musks and soft sandalwood wrap around the iconic floral heart, ensuring the scent lingers on the skin for hours, evolving beautifully as it dries down.</p>
<p>To wear Chanel No.5 is to wear a century of culture, artistry, and feminine power. It is not merely a fragrance — it is an identity.</p>`,
    specs: [
      { k: 'Concentration', v: 'Eau de Parfum' },
      { k: 'Gender', v: 'For Her' },
      { k: 'Launch Year', v: '1921 (reformulated)' },
      { k: 'Perfumer', v: 'Ernest Beaux · In-house' },
      { k: 'Batch Code', v: 'CN5EDP-2024' },
      { k: 'Country of Origin', v: 'France' },
    ],
    sizes: [
      { ml: '35ml', price: 8900, stock: 12 },
      { ml: '50ml', price: 11500, stock: 5, low: true },
      { ml: '100ml', price: 14500, stock: 18 },
    ],
    notes: {
      top:   [{ n: 'Aldehyde', ic: '✨' }, { n: 'Neroli', ic: '🌸' }, { n: 'Bergamot', ic: '🍋' }, { n: 'Lemon', ic: '🍋' }],
      heart: [{ n: 'May Rose', ic: '🌹' }, { n: 'Jasmine', ic: '🌺' }, { n: 'Lily of the Valley', ic: '🌼' }, { n: 'Ylang Ylang', ic: '🌻' }],
      base:  [{ n: 'Sandalwood', ic: '🪵' }, { n: 'Vetiver', ic: '🌿' }, { n: 'Civet', ic: '🐾' }, { n: 'Vanilla', ic: '🍦' }],
    },
    profile: {
      longevity: 80,
      sillage:   70,
      intensity: 65,
      versatility: 90,
    },
    occasions: ['Evening', 'Office', 'Date Night', 'Special Occasion'],
    seasons:   ['Spring', 'Autumn', 'Winter'],
    family:    ['Floral Aldehyde', 'Powdery', 'Feminine'],
    rating: 4.9, reviews: 214,
    images: [
      'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=700&q=90&fit=crop',
    ],
  },
  {
    id: 1, br: 'TOM FORD', n: 'Oud Wood', badge: 'sale', was: 26000,
    origin: 'New York · USA',
    tagline: 'Rare oud and precious woods — a signature of quiet, understated power.',
    desc: `<p>Tom Ford's Oud Wood is a landmark in modern niche perfumery. Launched in 2007 as part of the Private Blend collection, it introduced a Western interpretation of oud — sophisticated, clean, and wearable for all occasions.</p>
<p>The fragrance opens with warm, exotic rare oud wood, then blends seamlessly with roasted sandalwood and Eastern rosewood. A touch of cardamom and Chinese pepper provide a spicy backbone, while vanilla and amber form a smooth, addictive base.</p>
<p>Oud Wood is the definition of understated luxury — powerful without being loud, distinctive without being eccentric. It is perfectly suited to the modern connoisseur who values quality above all.</p>`,
    specs: [
      { k: 'Concentration', v: 'Eau de Parfum' },
      { k: 'Gender', v: 'Unisex' },
      { k: 'Launch Year', v: '2007' },
      { k: 'Collection', v: 'Private Blend' },
      { k: 'Batch Code', v: 'TF-OW50-2024' },
      { k: 'Country of Origin', v: 'USA / Manufactured in France' },
    ],
    sizes: [
      { ml: '50ml', price: 22000, stock: 7, low: true },
      { ml: '100ml', price: 32000, stock: 0, out: true },
      { ml: '250ml', price: 68000, stock: 3, low: true },
    ],
    notes: {
      top:   [{ n: 'Oud', ic: '🪵' }, { n: 'Chinese Pepper', ic: '🌶️' }, { n: 'Cardamom', ic: '🫚' }],
      heart: [{ n: 'Sandalwood', ic: '🌲' }, { n: 'Rosewood', ic: '🌳' }, { n: 'Vetiver', ic: '🌿' }],
      base:  [{ n: 'Tonka Bean', ic: '🫘' }, { n: 'Amber', ic: '✨' }, { n: 'Vanilla', ic: '🍦' }],
    },
    profile: { longevity: 90, sillage: 75, intensity: 72, versatility: 85 },
    occasions: ['Evening', 'Date Night', 'Formal', 'Special Occasion'],
    seasons:   ['Autumn', 'Winter'],
    family:    ['Woody Oud', 'Spicy', 'Oriental'],
    rating: 4.8, reviews: 186,
    images: [
      'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1584260927900-40c1c01b5f39?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1548142813-c348350df52b?w=700&q=90&fit=crop',
    ],
  },
  {
    id: 2, br: 'CREED', n: 'Aventus',
    origin: 'London · Est. 1760',
    tagline: 'Inspired by the triumphs of Napoleon — bold, smoky, and unforgettable.',
    desc: `<p>Creed Aventus is arguably the most celebrated and imitated masculine fragrance of the 21st century. Launched in 2010 to mark Creed's 250th anniversary, it was inspired by the life of Napoleon Bonaparte — his power, determination, and legendary status.</p>
<p>The opening is a burst of fresh pineapple, blackcurrant, and bergamot that is instantly distinctive. The heart of dry birch and patchouli gives it a smoky, leathery character, while a base of ambergris, oakmoss, and musk provides extraordinary depth and projection.</p>
<p>Aventus has a cult following worldwide for good reason. Its longevity and sillage are exceptional, and its modern versatility — wearable from the boardroom to a black-tie event — makes it a true signature for the contemporary man.</p>`,
    specs: [
      { k: 'Concentration', v: 'Eau de Parfum' },
      { k: 'Gender', v: 'For Him' },
      { k: 'Launch Year', v: '2010' },
      { k: 'Perfumer', v: 'Olivier Creed · Erwin Creed' },
      { k: 'Batch Code', v: 'CRD-AVT-2024' },
      { k: 'Country of Origin', v: 'United Kingdom' },
    ],
    sizes: [
      { ml: '50ml', price: 18500, stock: 4, low: true },
      { ml: '100ml', price: 28500, stock: 11 },
      { ml: '250ml', price: 58000, stock: 2, low: true },
    ],
    notes: {
      top:   [{ n: 'Pineapple', ic: '🍍' }, { n: 'Blackcurrant', ic: '🫐' }, { n: 'Bergamot', ic: '🍋' }, { n: 'Apple', ic: '🍎' }],
      heart: [{ n: 'Birch', ic: '🌿' }, { n: 'Patchouli', ic: '🌾' }, { n: 'Jasmine', ic: '🌺' }, { n: 'Rose', ic: '🌹' }],
      base:  [{ n: 'Ambergris', ic: '🌊' }, { n: 'Oakmoss', ic: '🍀' }, { n: 'Musk', ic: '🐾' }, { n: 'Vanilla', ic: '🍦' }],
    },
    profile: { longevity: 95, sillage: 90, intensity: 78, versatility: 92 },
    occasions: ['Office', 'Evening', 'Formal', 'Casual', 'Date Night'],
    seasons:   ['Spring', 'Summer', 'Autumn'],
    family:    ['Fruity Chypre', 'Smoky', 'Masculine'],
    rating: 4.9, reviews: 342,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=700&q=90&fit=crop',
    ],
  },
  {
    id: 3, br: 'DIOR', n: 'Sauvage Elixir', badge: 'new',
    origin: 'Paris · France',
    tagline: 'Raw, intense, magnetic — the most powerful Sauvage ever created.',
    desc: `<p>Dior Sauvage Elixir is the most concentrated and potent version of the iconic Sauvage line. Launched in 2021, it pushes the masculine freshness of Sauvage into darker, more complex territory — a true parfum extrait experience.</p>
<p>The composition opens with a blast of grapefruit and pepper, but quickly transitions into a rich, resinous heart of lavender and cinnamon bark. The base is extraordinary — a woody, leathery drydown of olibanum, sandalwood, and nutmeg that lasts for an entire day on skin.</p>
<p>If the original Sauvage is the open blue sky, the Elixir is the night that follows — darker, more intimate, and unforgettable. Perfect for the man who wants to make an impression that lingers.</p>`,
    specs: [
      { k: 'Concentration', v: 'Parfum / Elixir' },
      { k: 'Gender', v: 'For Him' },
      { k: 'Launch Year', v: '2021' },
      { k: 'Perfumer', v: 'François Demachy' },
      { k: 'Batch Code', v: 'DR-SVE-2024' },
      { k: 'Country of Origin', v: 'France' },
    ],
    sizes: [
      { ml: '60ml', price: 16800, stock: 9 },
      { ml: '100ml', price: 22500, stock: 3, low: true },
    ],
    notes: {
      top:   [{ n: 'Grapefruit', ic: '🍊' }, { n: 'Pepper', ic: '🌶️' }, { n: 'Cinnamon Bark', ic: '🫚' }],
      heart: [{ n: 'Lavender', ic: '💜' }, { n: 'Nutmeg', ic: '🌰' }, { n: 'Sandalwood', ic: '🌲' }],
      base:  [{ n: 'Olibanum', ic: '✨' }, { n: 'Leather', ic: '🤎' }, { n: 'Haitian Vetiver', ic: '🌿' }],
    },
    profile: { longevity: 92, sillage: 85, intensity: 88, versatility: 78 },
    occasions: ['Evening', 'Date Night', 'Formal', 'Special Occasion'],
    seasons:   ['Autumn', 'Winter'],
    family:    ['Woody Aromatic', 'Spicy', 'Masculine'],
    rating: 4.7, reviews: 298,
    images: [
      'https://images.unsplash.com/photo-1548142813-c348350df52b?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1584260927900-40c1c01b5f39?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=700&q=90&fit=crop',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=90&fit=crop',
    ],
  },
];

/* ── All remaining products (ids 4–39) auto-generated from catalog data ── */
const ALL_REMAINING = [
  // id 4
  { br:'BYREDO', n:"Bal d'Afrique", p:19500, v:'100ml', origin:'Stockholm · Sweden',
    tagline:'A tribute to Africa — vibrant, warm, and irresistibly modern.',
    notes:{ top:[{n:'Marigold',ic:'🌼'},{n:'Violet',ic:'💜'},{n:'Bergamot',ic:'🍋'}], heart:[{n:'Violet Leaf',ic:'🌿'},{n:'Cyclamen',ic:'🌸'},{n:'African Bluegrass',ic:'🌾'}], base:[{n:'Musk',ic:'🐾'},{n:'Woody Notes',ic:'🪵'},{n:'Vetiver',ic:'🌿'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2009'},{k:'Country of Origin',v:'Sweden'}],
    sizes:[{ml:'50ml',price:14200,stock:6},{ml:'100ml',price:19500,stock:12}], rating:4.7, reviews:134 },
  // id 5
  { br:'HERMÈS', n:"Terre d'Hermès", p:13200, v:'75ml', origin:'Paris · France',
    tagline:'The spirit of the earth — mineral, woody, and timeless.',
    notes:{ top:[{n:'Grapefruit',ic:'🍊'},{n:'Orange',ic:'🟠'},{n:'Flint',ic:'🪨'}], heart:[{n:'Pepper',ic:'🌶️'},{n:'Pelargonium',ic:'🌸'},{n:'Vetiver',ic:'🌿'}], base:[{n:'Benzoin',ic:'✨'},{n:'Vetiver',ic:'🌿'},{n:'Cedar',ic:'🌲'}] },
    specs:[{k:'Concentration',v:'Eau de Toilette'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2006'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'75ml',price:13200,stock:9},{ml:'100ml',price:16500,stock:5,low:true}], rating:4.8, reviews:198 },
  // id 6
  { br:'JO MALONE', n:'Wood Sage & Sea Salt', p:11800, v:'30ml', badge:'new', origin:'London · England',
    tagline:'Fresh coastal air distilled into a bottle — wild, free, and uniquely British.',
    notes:{ top:[{n:'Sea Salt',ic:'🌊'},{n:'Ambrette Seeds',ic:'✨'}], heart:[{n:'Sage',ic:'🌿'},{n:'Driftwood',ic:'🪵'}], base:[{n:'Grapefruit',ic:'🍊'},{n:'Ambergris',ic:'🌊'}] },
    specs:[{k:'Concentration',v:'Cologne'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2014'},{k:'Country of Origin',v:'United Kingdom'}],
    sizes:[{ml:'30ml',price:11800,stock:4,low:true},{ml:'100ml',price:24500,stock:8}], rating:4.6, reviews:89 },
  // id 7
  { br:'YSL', n:'Black Opium', p:12500, v:'90ml', badge:'sale', was:14500, origin:'Paris · France',
    tagline:'Dark, seductive, and addictively vibrant — the night in a bottle.',
    notes:{ top:[{n:'Pink Pepper',ic:'🌶️'},{n:'Pear',ic:'🍐'},{n:'Mandarin',ic:'🍊'}], heart:[{n:'Coffee',ic:'☕'},{n:'Jasmine',ic:'🌺'},{n:'Licorice',ic:'🖤'}], base:[{n:'Vanilla',ic:'🍦'},{n:'Patchouli',ic:'🌾'},{n:'Cedarwood',ic:'🌲'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2014'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'30ml',price:8200,stock:7},{ml:'50ml',price:10500,stock:3,low:true},{ml:'90ml',price:12500,stock:11}], rating:4.6, reviews:312 },
  // id 8
  { br:'GUERLAIN', n:'Mon Guerlain', p:11200, v:'50ml', origin:'Paris · France',
    tagline:'A modern, feminine ode to lavender — romantic, free, and deeply sensual.',
    notes:{ top:[{n:'Lavender',ic:'💜'},{n:'Bergamot',ic:'🍋'}], heart:[{n:'Sambac Jasmine',ic:'🌺'},{n:'Lavender',ic:'💜'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Vanilla Tahitensis',ic:'🍦'},{n:'Cashmeran',ic:'✨'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2017'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'30ml',price:7800,stock:10},{ml:'50ml',price:11200,stock:8},{ml:'100ml',price:15500,stock:4,low:true}], rating:4.5, reviews:167 },
  // id 9
  { br:'MFK', n:'Baccarat Rouge 540', p:32000, v:'70ml', badge:'new', origin:'Paris · France',
    tagline:'The most talked-about fragrance of the decade — shimmering, amber, extraordinary.',
    notes:{ top:[{n:'Jasmine',ic:'🌺'},{n:'Saffron',ic:'🌼'}], heart:[{n:'Amberwood',ic:'🪵'},{n:'Ambergris',ic:'🌊'},{n:'Fir Resin',ic:'🌲'}], base:[{n:'Oakmoss',ic:'🍀'},{n:'Cedar',ic:'🌲'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2015'},{k:'Perfumer',v:'Francis Kurkdjian'}],
    sizes:[{ml:'35ml',price:22000,stock:3,low:true},{ml:'70ml',price:32000,stock:7}], rating:4.9, reviews:278 },
  // id 10
  { br:'AMOUAGE', n:'Interlude Man', p:24500, v:'100ml', origin:'Muscat · Oman',
    tagline:'The Gift of Kings — complex, layered, and utterly magnificent.',
    notes:{ top:[{n:'Oregano',ic:'🌿'},{n:'Bergamot',ic:'🍋'},{n:'Cistus',ic:'🌸'}], heart:[{n:'Amber',ic:'✨'},{n:'Oud',ic:'🪵'},{n:'Frankincense',ic:'✨'}], base:[{n:'Sandalwood',ic:'🌲'},{n:'Patchouli',ic:'🌾'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2012'},{k:'Country of Origin',v:'Oman'}],
    sizes:[{ml:'100ml',price:24500,stock:5,low:true}], rating:4.8, reviews:143 },
  // id 11
  { br:'LE LABO', n:'Santal 33', p:21500, v:'50ml', origin:'New York · USA',
    tagline:'The cult classic — smoky, leathery, and undeniably magnetic.',
    notes:{ top:[{n:'Violet',ic:'💜'},{n:'Cardamom',ic:'🫚'},{n:'Iris',ic:'🌸'}], heart:[{n:'Ambrox',ic:'✨'},{n:'Cedarwood',ic:'🌲'},{n:'Sandalwood',ic:'🪵'}], base:[{n:'Leather',ic:'🤎'},{n:'Musk',ic:'🐾'},{n:'Papyrus',ic:'📜'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2011'},{k:'Country of Origin',v:'USA'}],
    sizes:[{ml:'50ml',price:21500,stock:6},{ml:'100ml',price:34500,stock:2,low:true}], rating:4.8, reviews:221 },
  // id 12
  { br:'DIPTYQUE', n:'Do Son', p:14800, v:'75ml', badge:'new', origin:'Paris · France',
    tagline:'A white tuberose bouquet carried on a summer sea breeze.',
    notes:{ top:[{n:'Tuberose',ic:'🌸'},{n:'Violet',ic:'💜'}], heart:[{n:'Tuberose',ic:'🌸'},{n:'Jasmine',ic:'🌺'},{n:'Rose',ic:'🌹'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Toilette'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2005'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'50ml',price:11200,stock:8},{ml:'75ml',price:14800,stock:5,low:true}], rating:4.6, reviews:98 },
  // id 13
  { br:'PDM', n:'Layton', p:18900, v:'125ml', origin:'Paris · France',
    tagline:"Parfums de Marly's best-seller — fresh, spicy, and endlessly wearable.",
    notes:{ top:[{n:'Apple',ic:'🍎'},{n:'Bergamot',ic:'🍋'},{n:'Lavender',ic:'💜'}], heart:[{n:'Geranium',ic:'🌸'},{n:'Jasmine',ic:'🌺'},{n:'Violet',ic:'💜'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Guaiac Wood',ic:'🌲'},{n:'Vanilla',ic:'🍦'}] },
    specs:[{k:'Concentration',v:'Extrait de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2016'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'75ml',price:14200,stock:9},{ml:'125ml',price:18900,stock:6}], rating:4.9, reviews:189 },
  // id 14
  { br:'XERJOFF', n:'Naxos', p:26500, v:'50ml', origin:'Turin · Italy',
    tagline:'Italian elegance meets Mediterranean warmth — honeyed tobacco and lavender.',
    notes:{ top:[{n:'Lavender',ic:'💜'},{n:'Lemon',ic:'🍋'},{n:'Bergamot',ic:'🍋'}], heart:[{n:'Tobacco',ic:'🍂'},{n:'Honey',ic:'🍯'},{n:'Jasmine',ic:'🌺'}], base:[{n:'Tonka Bean',ic:'🫘'},{n:'Vanilla',ic:'🍦'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2012'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'50ml',price:26500,stock:4,low:true},{ml:'100ml',price:42000,stock:2,low:true}], rating:4.8, reviews:112 },
  // id 15
  { br:'BULGARI', n:'Man in Black', p:9800, v:'60ml', badge:'sale', was:11500, origin:'Rome · Italy',
    tagline:'Powerful and magnetic — inspired by the mythology of volcanoes and fire.',
    notes:{ top:[{n:'Rum',ic:'🥃'},{n:'Tobacco',ic:'🍂'}], heart:[{n:'Leather',ic:'🤎'},{n:'Iris',ic:'🌸'},{n:'Spices',ic:'🌶️'}], base:[{n:'Benzyl Benzoate',ic:'✨'},{n:'Guaiac Wood',ic:'🌲'},{n:'Tuberose',ic:'🌸'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2014'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'60ml',price:9800,stock:12},{ml:'100ml',price:13500,stock:7}], rating:4.5, reviews:234 },
  // id 16
  { br:'PRADA', n:'Luna Rossa Ocean', p:10500, v:'100ml', origin:'Milan · Italy',
    tagline:"Fresh, aquatic, and distinctly modern — the ocean at dawn.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Bitter Orange',ic:'🍊'}], heart:[{n:'Ambergris',ic:'🌊'},{n:'Patchouli',ic:'🌾'},{n:'Styrax',ic:'✨'}], base:[{n:'Cedarwood',ic:'🌲'},{n:'Vetiver',ic:'🌿'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Toilette'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2021'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'50ml',price:7800,stock:10},{ml:'100ml',price:10500,stock:15},{ml:'150ml',price:13900,stock:4,low:true}], rating:4.5, reviews:156 },
  // id 17
  { br:'BURBERRY', n:'Her Elixir de Parfum', p:8900, v:'50ml', badge:'new', origin:'London · England',
    tagline:"Intensely feminine and wildly vibrant — Burberry Her reimagined.",
    notes:{ top:[{n:'Blackcurrant',ic:'🫐'},{n:'Raspberry',ic:'🍓'},{n:'Jasmine',ic:'🌺'}], heart:[{n:'Violet',ic:'💜'},{n:'Jasmine',ic:'🌺'},{n:'Rose',ic:'🌹'}], base:[{n:'Musk',ic:'🐾'},{n:'Amber',ic:'✨'},{n:'Sandalwood',ic:'🪵'}] },
    specs:[{k:'Concentration',v:'Elixir de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2022'},{k:'Country of Origin',v:'United Kingdom'}],
    sizes:[{ml:'50ml',price:8900,stock:9},{ml:'100ml',price:12500,stock:5,low:true}], rating:4.6, reviews:145 },
  // id 18
  { br:'VERSACE', n:'Eros Flame', p:8200, v:'100ml', origin:'Milan · Italy',
    tagline:"Passion ignited — bold, fiery, and undeniably masculine.",
    notes:{ top:[{n:'Lemon',ic:'🍋'},{n:'Mandarin',ic:'🍊'},{n:'Pepper',ic:'🌶️'}], heart:[{n:'Geranium',ic:'🌸'},{n:'Rosemary',ic:'🌿'},{n:'Orange Blossom',ic:'🌸'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Tonka Bean',ic:'🫘'},{n:'Vanilla',ic:'🍦'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2018'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'30ml',price:5200,stock:11},{ml:'50ml',price:6900,stock:8},{ml:'100ml',price:8200,stock:14}], rating:4.4, reviews:289 },
  // id 19
  { br:'ARMANI', n:'Sì Passione', p:9500, v:'50ml', origin:'Milan · Italy',
    tagline:"The passionate Sì — bold rose, blackcurrant, and an intoxicating freedom.",
    notes:{ top:[{n:'Blackcurrant',ic:'🫐'},{n:'Freesia',ic:'🌸'}], heart:[{n:'Rose Centifolia',ic:'🌹'},{n:'Ylang Ylang',ic:'🌻'}], base:[{n:'Patchouli',ic:'🌾'},{n:'Vanilla',ic:'🍦'},{n:'Ambroxan',ic:'✨'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2017'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'30ml',price:6200,stock:10},{ml:'50ml',price:9500,stock:7},{ml:'100ml',price:13200,stock:3,low:true}], rating:4.5, reviews:178 },
  // id 20
  { br:'GIVENCHY', n:"L'Interdit", p:10200, v:'80ml', badge:'sale', was:12000, origin:'Paris · France',
    tagline:"Forbidden and irresistible — the white floral that defies convention.",
    notes:{ top:[{n:'Pear',ic:'🍐'},{n:'Bergamot',ic:'🍋'}], heart:[{n:'Orange Blossom',ic:'🌸'},{n:'Jasmine',ic:'🌺'},{n:'Tuberose',ic:'🌸'}], base:[{n:'Patchouli',ic:'🌾'},{n:'Vetiver',ic:'🌿'},{n:'White Musks',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2018'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'35ml',price:7200,stock:8},{ml:'50ml',price:8900,stock:6},{ml:'80ml',price:10200,stock:10}], rating:4.5, reviews:203 },
  // id 21
  { br:'VALENTINO', n:'Born in Roma', p:11500, v:'100ml', origin:'Rome · Italy',
    tagline:"A fusion of Roman classicism and downtown New York — bold yet poetic.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Blackcurrant',ic:'🫐'}], heart:[{n:'Jasmine Grandiflorum',ic:'🌺'},{n:'Bulgarian Rose',ic:'🌹'}], base:[{n:'Virginia Cedarwood',ic:'🌲'},{n:'Vetiver',ic:'🌿'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2019'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'30ml',price:7500,stock:9},{ml:'50ml',price:9800,stock:6},{ml:'100ml',price:11500,stock:12}], rating:4.6, reviews:167 },
  // id 22
  { br:'LANCÔME', n:'La Vie Est Belle', p:9800, v:'75ml', origin:'Paris · France',
    tagline:"Life is beautiful — an optimistic, joyful iris fragrance loved worldwide.",
    notes:{ top:[{n:'Blackcurrant',ic:'🫐'},{n:'Pear',ic:'🍐'}], heart:[{n:'Iris',ic:'🌸'},{n:'Jasmine',ic:'🌺'},{n:'Orange Blossom',ic:'🌸'}], base:[{n:'Praline',ic:'🍫'},{n:'Vanilla',ic:'🍦'},{n:'Patchouli',ic:'🌾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2012'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'30ml',price:6500,stock:10},{ml:'50ml',price:8200,stock:8},{ml:'75ml',price:9800,stock:11}], rating:4.7, reviews:445 },
  // id 23
  { br:'GUCCI', n:'Flora Gorgeous Gardenia', p:8700, v:'50ml', badge:'new', origin:'Florence · Italy',
    tagline:"A lush, sun-drenched gardenia — feminine, radiant, and effortlessly glamorous.",
    notes:{ top:[{n:'Red Berries',ic:'🍓'},{n:'Pear',ic:'🍐'}], heart:[{n:'Gardenia',ic:'🌸'},{n:'Jasmine',ic:'🌺'}], base:[{n:'Brown Sugar',ic:'🍬'},{n:'Sandalwood',ic:'🪵'},{n:'Patchouli',ic:'🌾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2021'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'30ml',price:6200,stock:7},{ml:'50ml',price:8700,stock:9},{ml:'100ml',price:12500,stock:4,low:true}], rating:4.6, reviews:198 },
  // id 24
  { br:"PENHALIGON'S", n:'Halfeti', p:22000, v:'75ml', origin:'London · Est. 1870',
    tagline:"Named after a rare Turkish rose village — intoxicating and utterly beguiling.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Pepper',ic:'🌶️'},{n:'Grapefruit',ic:'🍊'}], heart:[{n:'Oud',ic:'🪵'},{n:'Rose',ic:'🌹'},{n:'Amber',ic:'✨'}], base:[{n:'Musk',ic:'🐾'},{n:'Sandalwood',ic:'🪵'},{n:'Vanilla',ic:'🍦'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2019'},{k:'Country of Origin',v:'United Kingdom'}],
    sizes:[{ml:'75ml',price:22000,stock:5,low:true}], rating:4.7, reviews:88 },
  // id 25
  { br:'FREDERIC MALLE', n:'Portrait of a Lady', p:29500, v:'100ml', origin:'Paris · France',
    tagline:"A monumental rose — rich, dark, and opulently feminine.",
    notes:{ top:[{n:'Blackcurrant',ic:'🫐'},{n:'Raspberry',ic:'🍓'},{n:'Cardamom',ic:'🫚'}], heart:[{n:'Turkish Rose',ic:'🌹'},{n:'Patchouli',ic:'🌾'},{n:'Sandalwood',ic:'🪵'}], base:[{n:'Benzoin',ic:'✨'},{n:'Musk',ic:'🐾'},{n:'Frankincense',ic:'✨'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2010'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'50ml',price:21000,stock:4,low:true},{ml:'100ml',price:29500,stock:3,low:true}], rating:4.8, reviews:122 },
  // id 26
  { br:'ROJA DOVE', n:'Enigma', p:45000, v:'100ml', origin:'London · England',
    tagline:"The pinnacle of British perfumery — mysterious, lavish, and utterly unique.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Grapefruit',ic:'🍊'},{n:'Lemon',ic:'🍋'}], heart:[{n:'Rose',ic:'🌹'},{n:'Jasmine',ic:'🌺'},{n:'Iris',ic:'🌸'}], base:[{n:'Oud',ic:'🪵'},{n:'Sandalwood',ic:'🌲'},{n:'Civet',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Parfum'},{k:'Gender',v:'Unisex'},{k:'Perfumer',v:'Roja Dove'},{k:'Country of Origin',v:'United Kingdom'}],
    sizes:[{ml:'100ml',price:45000,stock:2,low:true}], rating:4.9, reviews:67 },
  // id 27
  { br:'INITIO', n:'Oud for Greatness', p:27000, v:'90ml', origin:'Paris · France',
    tagline:"Raw power and animal magnetism — oud pushed to its absolute extreme.",
    notes:{ top:[{n:'Oud',ic:'🪵'},{n:'Saffron',ic:'🌼'},{n:'Nutmeg',ic:'🌰'}], heart:[{n:'Oud',ic:'🪵'},{n:'Patchouli',ic:'🌾'},{n:'Iso E Super',ic:'✨'}], base:[{n:'Musk',ic:'🐾'},{n:'Ambergris',ic:'🌊'},{n:'Woody Notes',ic:'🌲'}] },
    specs:[{k:'Concentration',v:'Extrait de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2018'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'90ml',price:27000,stock:6}], rating:4.8, reviews:134 },
  // id 28
  { br:'KILIAN', n:'Black Phantom', p:35000, v:'50ml', badge:'new', origin:'Paris · France',
    tagline:"Remember you must die — rum, coffee, and dark caramel beckon seductively.",
    notes:{ top:[{n:'Coffee',ic:'☕'},{n:'Rum',ic:'🥃'}], heart:[{n:'Caramel',ic:'🍮'},{n:'Sugar',ic:'🍬'},{n:'Dark Rum',ic:'🥃'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Vetiver',ic:'🌿'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2015'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'50ml',price:35000,stock:3,low:true}], rating:4.8, reviews:156 },
  // id 29
  { br:'MEMO', n:'Irish Leather', p:23500, v:'75ml', badge:'new', origin:'Paris · France',
    tagline:"Wild Irish landscapes in olfactory form — green, earthy, and memorably rugged.",
    notes:{ top:[{n:'Juniper',ic:'🌲'},{n:'Pink Pepper',ic:'🌶️'}], heart:[{n:'Leather',ic:'🤎'},{n:'Birch',ic:'🌿'},{n:'Violet',ic:'💜'}], base:[{n:'Benzoin',ic:'✨'},{n:'Ambergris',ic:'🌊'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2012'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'75ml',price:23500,stock:5,low:true}], rating:4.7, reviews:78 },
  // id 30
  { br:'LATTAFA', n:'Badee Al Oud', p:3800, v:'100ml', origin:'Dubai · UAE',
    tagline:"Oriental luxury at an unbeatable price — rich oud, amber, and musk.",
    notes:{ top:[{n:'Saffron',ic:'🌼'},{n:'Bergamot',ic:'🍋'}], heart:[{n:'Oud',ic:'🪵'},{n:'Rose',ic:'🌹'},{n:'Amber',ic:'✨'}], base:[{n:'Musk',ic:'🐾'},{n:'Sandalwood',ic:'🌲'},{n:'Vanilla',ic:'🍦'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2018'},{k:'Country of Origin',v:'UAE'}],
    sizes:[{ml:'100ml',price:3800,stock:20}], rating:4.4, reviews:312 },
  // id 31
  { br:'AL HARAMAIN', n:'Amber Oud', p:4500, v:'60ml', origin:'Dubai · UAE',
    tagline:"Classic Gulf luxury — warm amber and rich oud for the discerning connoisseur.",
    notes:{ top:[{n:'Orange',ic:'🍊'},{n:'Bergamot',ic:'🍋'}], heart:[{n:'Amber',ic:'✨'},{n:'Oud',ic:'🪵'},{n:'Rose',ic:'🌹'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Musk',ic:'🐾'},{n:'Vanilla',ic:'🍦'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2015'},{k:'Country of Origin',v:'UAE'}],
    sizes:[{ml:'60ml',price:4500,stock:18},{ml:'120ml',price:7200,stock:10}], rating:4.5, reviews:267 },
  // id 32
  { br:'NISHANE', n:'Hacivat', p:21000, v:'100ml', origin:'Istanbul · Turkey',
    tagline:"A modern chypre masterpiece from Istanbul — deep, complex, and utterly addictive.",
    notes:{ top:[{n:'Pineapple',ic:'🍍'},{n:'Bergamot',ic:'🍋'},{n:'Grapefruit',ic:'🍊'}], heart:[{n:'Jasmine',ic:'🌺'},{n:'Oakmoss',ic:'🍀'},{n:'Patchouli',ic:'🌾'}], base:[{n:'Ambergris',ic:'🌊'},{n:'Musk',ic:'🐾'},{n:'Sandalwood',ic:'🪵'}] },
    specs:[{k:'Concentration',v:'Extrait de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2017'},{k:'Country of Origin',v:'Turkey'}],
    sizes:[{ml:'50ml',price:15500,stock:7},{ml:'100ml',price:21000,stock:9}], rating:4.8, reviews:189 },
  // id 33
  { br:'HOUSE OF OUD', n:'Gold Tree', p:19800, v:'75ml', origin:'Dubai · UAE',
    tagline:"Golden warmth and resinous depth — a luxury oud experience without compromise.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Saffron',ic:'🌼'}], heart:[{n:'Oud',ic:'🪵'},{n:'Rose',ic:'🌹'},{n:'Amber',ic:'✨'}], base:[{n:'Sandalwood',ic:'🌲'},{n:'Musk',ic:'🐾'},{n:'Benzoin',ic:'✨'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2019'},{k:'Country of Origin',v:'UAE'}],
    sizes:[{ml:'75ml',price:19800,stock:4,low:true}], rating:4.7, reviews:92 },
  // id 34
  { br:'TIZIANA TERENZI', n:'Kirke', p:31000, v:'100ml', origin:'Rome · Italy',
    tagline:"A tropical garden blooming with gourmand florals — Italian artisan at its finest.",
    notes:{ top:[{n:'Tropical Fruits',ic:'🍊'},{n:'Peach',ic:'🍑'},{n:'Melon',ic:'🍈'}], heart:[{n:'Tuberose',ic:'🌸'},{n:'Jasmine',ic:'🌺'},{n:'Orange Blossom',ic:'🌸'}], base:[{n:'Musk',ic:'🐾'},{n:'Sandalwood',ic:'🪵'},{n:'Amber',ic:'✨'}] },
    specs:[{k:'Concentration',v:'Extrait de Parfum'},{k:'Gender',v:'For Her'},{k:'Launch Year',v:'2016'},{k:'Country of Origin',v:'Italy'}],
    sizes:[{ml:'50ml',price:22000,stock:3,low:true},{ml:'100ml',price:31000,stock:4,low:true}], rating:4.8, reviews:108 },
  // id 35
  { br:'ETAT LIBRE', n:'Remarkable People', p:17500, v:'100ml', origin:'Paris · France',
    tagline:"Transparent yet complex — a fragrance that celebrates your individuality.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Ginger',ic:'🫚'}], heart:[{n:'Patchouli',ic:'🌾'},{n:'Cedarwood',ic:'🌲'},{n:'Vetiver',ic:'🌿'}], base:[{n:'Musk',ic:'🐾'},{n:'Ambergris',ic:'🌊'},{n:'Labdanum',ic:'✨'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2021'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'50ml',price:12500,stock:6},{ml:'100ml',price:17500,stock:8}], rating:4.5, reviews:76 },
  // id 36
  { br:'FRAGRANCE ONE', n:'Office for Men', p:7200, v:'60ml', origin:'New York · USA',
    tagline:"The perfect office scent — fresh, clean, and universally liked.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Citrus',ic:'🍋'}], heart:[{n:'Ambroxan',ic:'✨'},{n:'Aromatic Woods',ic:'🌲'}], base:[{n:'Musk',ic:'🐾'},{n:'Woody Notes',ic:'🪵'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2020'},{k:'Country of Origin',v:'USA'}],
    sizes:[{ml:'60ml',price:7200,stock:14}], rating:4.3, reviews:543 },
  // id 37
  { br:'HISTOIRES DP', n:'1740', p:16000, v:'120ml', origin:'Paris · France',
    tagline:"An 18th century gentleman's fantasy — leather, honey, and heliotrope.",
    notes:{ top:[{n:'Bergamot',ic:'🍋'},{n:'Honey',ic:'🍯'},{n:'Heliotrope',ic:'🌸'}], heart:[{n:'Leather',ic:'🤎'},{n:'Honey',ic:'🍯'},{n:'Benzoin',ic:'✨'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Amber',ic:'✨'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'For Him'},{k:'Launch Year',v:'2015'},{k:'Country of Origin',v:'France'}],
    sizes:[{ml:'60ml',price:11500,stock:7},{ml:'120ml',price:16000,stock:5,low:true}], rating:4.7, reviews:89 },
  // id 38
  { br:'VILHELM', n:'Sweet Sweet Country', p:14200, v:'50ml', badge:'new', origin:'New York · USA',
    tagline:"A sweet, rosy daydream — soft, comforting, and deeply personal.",
    notes:{ top:[{n:'Rose',ic:'🌹'},{n:'Bergamot',ic:'🍋'}], heart:[{n:'Heliotrope',ic:'🌸'},{n:'Peach',ic:'🍑'},{n:'Jasmine',ic:'🌺'}], base:[{n:'Sandalwood',ic:'🪵'},{n:'Vanilla',ic:'🍦'},{n:'Musk',ic:'🐾'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2022'},{k:'Country of Origin',v:'USA'}],
    sizes:[{ml:'50ml',price:14200,stock:5,low:true},{ml:'100ml',price:22000,stock:3,low:true}], rating:4.6, reviews:54 },
  // id 39
  { br:'NICHE JUNKIE', n:'Oud & Agarwood', p:8500, v:'60ml', origin:'Dhaka · Bangladesh',
    tagline:"Local luxury — premium agarwood sourced from Sylhet, crafted in Dhaka.",
    notes:{ top:[{n:'Agarwood',ic:'🪵'},{n:'Saffron',ic:'🌼'}], heart:[{n:'Oud',ic:'🪵'},{n:'Rose',ic:'🌹'},{n:'Amber',ic:'✨'}], base:[{n:'Sandalwood',ic:'🌲'},{n:'Musk',ic:'🐾'},{n:'Vanilla',ic:'🍦'}] },
    specs:[{k:'Concentration',v:'Eau de Parfum'},{k:'Gender',v:'Unisex'},{k:'Launch Year',v:'2023'},{k:'Country of Origin',v:'Bangladesh'}],
    sizes:[{ml:'60ml',price:8500,stock:15}], rating:4.5, reviews:178 },
];

const IMG_POOL = [
  'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=700&q=90&fit=crop',
  'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&q=90&fit=crop',
  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=700&q=90&fit=crop',
  'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=700&q=90&fit=crop',
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=90&fit=crop',
  'https://images.unsplash.com/photo-1548142813-c348350df52b?w=700&q=90&fit=crop',
  'https://images.unsplash.com/photo-1584260927900-40c1c01b5f39?w=700&q=90&fit=crop',
];

ALL_REMAINING.forEach((r, i) => {
  const imgA = IMG_POOL[(i * 2)     % IMG_POOL.length];
  const imgB = IMG_POOL[(i * 2 + 1) % IMG_POOL.length];
  PRODUCTS.push({
    id: PRODUCTS.length,
    br: r.br, n: r.n, badge: r.badge || null, was: r.was || null,
    origin: r.origin,
    tagline: r.tagline,
    desc: `<p>${r.br} ${r.n} — ${r.tagline}</p><p>Available exclusively through Scentorium BD. 100% authentic, certified origin, with every batch code verifiable. Experience world-class luxury delivered to your door anywhere in Bangladesh.</p>`,
    specs: r.specs || [],
    sizes: r.sizes,
    notes: r.notes || { top:[{n:'Top Note',ic:'✨'}], heart:[{n:'Heart Note',ic:'🌸'}], base:[{n:'Base Note',ic:'🪵'}] },
    profile: { longevity:78, sillage:72, intensity:70, versatility:82 },
    occasions: ['Evening','Office','Casual','Special Occasion'],
    seasons:   ['Spring','Summer','Autumn','Winter'],
    family:    ['Luxury','Artisan'],
    rating: r.rating, reviews: r.reviews,
    images: [imgA, imgB, IMG_POOL[(i * 3) % IMG_POOL.length]],
  });
});

/* ──────────────────────────────────────────────────
   SAMPLE REVIEWS DATA
────────────────────────────────────────────────── */
const SAMPLE_REVIEWS_BASE = [
  { name:'Rafiq Ahmed', loc:'Dhaka, Gulshan', rating:5, title:'Absolutely worth every taka!', body:'Received it in perfect condition, beautifully packaged. The fragrance is exactly as described — fresh, powerful, and incredibly long lasting. Easily 12+ hours on my skin. Scentorium BD has earned a customer for life.', date:'April 10, 2026', helpful:24, verified:true },
  { name:'Sadia Islam', loc:'Chittagong', rating:5, title:'Stunning fragrance, stunning service', body:'Ordered for my husband\'s birthday and he absolutely loved it. The packaging was luxurious — felt like a proper gift. The scent itself is sophisticated and mature. Will definitely order again!', date:'March 28, 2026', helpful:18, verified:true },
  { name:'Tanvir Hossain', loc:'Sylhet', rating:4, title:'Excellent authenticity, great value', body:'I\'ve worn this in Paris and I can confirm this is 100% authentic — identical in every way. Sillage is moderate but longevity is impressive. Shipping was faster than expected to Sylhet.', date:'March 15, 2026', helpful:12, verified:true },
  { name:'Mehrin Haque', loc:'Dhaka, Banani', rating:5, title:'My new signature scent', body:'I was nervous ordering luxury fragrances online but Scentorium BD exceeded every expectation. Authentic batch codes check out. The scent is divine — perfectly balanced. Already on my third bottle!', date:'February 22, 2026', helpful:31, verified:true },
  { name:'Akhtar Hosen', loc:'Mirpur, Dhaka', rating:3, title:'Good product, slight delay in delivery', body:'The fragrance itself is genuine and lovely. However, delivery took a day longer than estimated. Customer service responded quickly though and offered a discount code. Would order again.', date:'February 10, 2026', helpful:7, verified:false },
  { name:'Naira Khan', loc:'Gulshan, Dhaka', rating:5, title:'Surpassed all expectations', body:'I gifted this to myself for Eid and I have no regrets. The projection is incredible — I get compliments every single time I wear it. Scentorium BD ships with care and speed.', date:'January 30, 2026', helpful:19, verified:true },
  { name:'Fahim Rahman', loc:'Banani, Dhaka', rating:4, title:'Solid choice for any collection', body:'A masterclass in perfumery. The opening is bright and fresh, but the drydown is where this really shines — warm, woody, and deeply satisfying. Best prices in BD for authentic luxury.', date:'January 12, 2026', helpful:9, verified:true },
  { name:'Zaira Begum', loc:'Uttara, Dhaka', rating:5, title:'Perfect — will always come back', body:'One year of ordering from Scentorium and they never disappoint. The quality is always guaranteed, packaging is always pristine, and the team is always helpful. This fragrance in particular is gorgeous.', date:'December 25, 2025', helpful:22, verified:true },
];

/* ──────────────────────────────────────────────────
   STATE
────────────────────────────────────────────────── */
let currentProduct = null;
let selectedSize   = 0;
let currentThumb   = 0;
let lbIndex        = 0;
let qty            = 1;
let isWished       = false;
let userRating     = 0;
let activeFilter   = 'all';
let visibleReviews = 4;

/* ──────────────────────────────────────────────────
   INIT
────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id') || '0', 10);
  currentProduct = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  renderProduct();
  renderTabs();
  renderPyramid();
  renderProfile();
  renderReviews();
  renderRelated();
  initTabNav();
  initRvFilters();
  initStarPicker();
  updateCartBadge();
  checkWishState();
  setDeliveryDate();
});

/* ──────────────────────────────────────────────────
   RENDER PRODUCT HERO
────────────────────────────────────────────────── */
function renderProduct() {
  const p = currentProduct;
  document.title = `${p.n} — ${p.br} · Scentorium BD`;
  document.getElementById('pdpTitle').textContent = `${p.n} — Scentorium BD`;
  document.getElementById('bcrumbName').textContent = p.n;

  // Badge
  if (p.badge) {
    const b = document.getElementById('pdpImgBadge');
    b.style.display = '';
    b.textContent = p.badge === 'new' ? 'New Arrival' : 'Sale';
    if (p.badge === 'sale') b.classList.add('sale');
  }

  // Gallery
  const imgs = p.images || [];
  document.getElementById('mainImg').src = imgs[0] || '';
  document.getElementById('mainImg').alt = p.n;

  const thumbsEl = document.getElementById('pdpThumbs');
  thumbsEl.innerHTML = imgs.map((src, i) => `
    <div class="pdp-thumb ${i === 0 ? 'active' : ''}" onclick="selectThumb(${i})">
      <img src="${src}" alt="${p.n} view ${i+1}" loading="lazy">
    </div>
  `).join('');

  // Lightbox dots
  document.getElementById('lbDots').innerHTML = imgs.map((_, i) => `
    <div class="lb-dot ${i === 0 ? 'active' : ''}" onclick="lbGoto(${i})"></div>
  `).join('');

  // Brand, name, tagline
  document.getElementById('pdpBrand').textContent = p.br;
  document.getElementById('pdpOrigin').textContent = p.origin || '';
  document.getElementById('pdpName').textContent = p.n;
  document.getElementById('pdpTagline').textContent = p.tagline || '';

  // Rating
  renderStars('pdpStars', p.rating);
  document.getElementById('pdpRatingScore').textContent = p.rating.toFixed(1);
  document.getElementById('pdpRatingCount').textContent = p.reviews + ' reviews';
  document.getElementById('tabRvCount').textContent = `(${p.reviews})`;

  // Sizes
  renderSizes();

  // Review summary
  renderRvSummary();
}

function renderStars(containerId, rating) {
  const el = document.getElementById(containerId);
  if (!el) return;
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const filled = i <= Math.floor(rating);
    const half   = !filled && (i - 0.5) <= rating;
    const color  = (filled || half) ? '#FACC15' : 'var(--bdr2)';
    html += `<svg class="pdp-star" viewBox="0 0 24 24" fill="${color}" width="16" height="16"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
  }
  el.innerHTML = html;
}

function renderSizes() {
  const p = currentProduct;
  const el = document.getElementById('pdpSizePills');
  el.innerHTML = p.sizes.map((s, i) => `
    <div class="pdp-size-pill ${i === selectedSize ? 'active' : ''} ${s.out ? 'out' : ''}"
         onclick="${s.out ? '' : `selectSize(${i})`}">
      <span class="pdp-size-ml">${s.ml}</span>
      <span class="pdp-size-price">BDT ${s.price.toLocaleString()}</span>
      <span class="pdp-size-stock">${s.out ? 'Out of stock' : s.low ? `Only ${s.stock} left` : 'In stock'}</span>
    </div>
  `).join('');
  updatePriceForSize();
}

function selectSize(i) {
  selectedSize = i;
  renderSizes();
  updatePriceForSize();
}

function updatePriceForSize() {
  const p = currentProduct;
  const s = p.sizes[selectedSize];
  if (!s) return;

  document.getElementById('pdpPrice').textContent = 'BDT ' + s.price.toLocaleString();
  document.getElementById('pdpSelectedSize').textContent = '— ' + s.ml;

  // Was price
  const wasEl = document.getElementById('pdpPriceWas');
  const savEl = document.getElementById('pdpSavingsBadge');
  if (p.badge === 'sale' && p.was) {
    wasEl.style.display = '';
    wasEl.textContent = 'BDT ' + p.was.toLocaleString();
    const pct = Math.round((1 - s.price / p.was) * 100);
    savEl.style.display = '';
    savEl.textContent = pct + '% OFF';
  } else {
    wasEl.style.display = 'none';
    savEl.style.display = 'none';
  }

  // Stock status
  const stockEl = document.getElementById('pdpStock');
  const stockLabel = document.getElementById('pdpStockLabel');
  const lowWarn = document.getElementById('pdpLowWarn');

  if (s.out) {
    stockEl.className = 'pdp-stock out-stock';
    stockLabel.textContent = 'Out of Stock';
    lowWarn.style.display = 'none';
  } else if (s.low) {
    stockEl.className = 'pdp-stock low-stock';
    stockLabel.textContent = 'Low Stock';
    lowWarn.style.display = 'flex';
    document.getElementById('pdpLowCount').textContent = s.stock;
  } else {
    stockEl.className = 'pdp-stock in-stock';
    stockLabel.textContent = 'In Stock';
    lowWarn.style.display = 'none';
  }
}

/* ──────────────────────────────────────────────────
   GALLERY INTERACTIONS
────────────────────────────────────────────────── */
function selectThumb(i) {
  currentThumb = i;
  lbIndex = i;
  document.getElementById('mainImg').src = currentProduct.images[i];
  document.querySelectorAll('.pdp-thumb').forEach((t, ti) => {
    t.classList.toggle('active', ti === i);
  });
}

/* ──────────────────────────────────────────────────
   LIGHTBOX
────────────────────────────────────────────────── */
function openLightbox(i) {
  lbIndex = i;
  const lb = document.getElementById('pdpLightbox');
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
  updateLb();
}
function closeLightbox(e) {
  if (e && e.target !== document.getElementById('pdpLightbox') && !e.target.classList.contains('lb-close')) return;
  if (e && e.currentTarget && e.currentTarget.classList.contains('lb-close')) { /* ok */ }
  document.getElementById('pdpLightbox').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  const lb = document.getElementById('pdpLightbox');
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') { lb.classList.remove('open'); document.body.style.overflow = ''; }
  if (e.key === 'ArrowLeft') lbNav(-1);
  if (e.key === 'ArrowRight') lbNav(1);
});
function lbNav(dir) {
  const imgs = currentProduct.images;
  lbIndex = (lbIndex + dir + imgs.length) % imgs.length;
  updateLb();
}
function lbGoto(i) { lbIndex = i; updateLb(); }
function updateLb() {
  const imgs = currentProduct.images;
  document.getElementById('lbImg').src = imgs[lbIndex];
  document.querySelectorAll('.lb-dot').forEach((d, i) => d.classList.toggle('active', i === lbIndex));
}

/* ──────────────────────────────────────────────────
   QTY
────────────────────────────────────────────────── */
function changeQty(delta) {
  const input = document.getElementById('pdpQty');
  let v = parseInt(input.value) + delta;
  v = Math.max(1, Math.min(10, v));
  input.value = v;
  qty = v;
}

/* ──────────────────────────────────────────────────
   CART
────────────────────────────────────────────────── */
function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
}
function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); }

function addToCart() {
  const p = currentProduct;
  const s = p.sizes[selectedSize];
  if (s.out) { showToast('This size is out of stock.', 'error'); return; }
  const item = {
    id: p.id + '_' + s.ml,
    name: p.n, brand: p.br,
    price: s.price, volume: s.ml,
    image: p.images[0] || '',
    qty: 1,
  };
  // Sync with script.js shared CART array so the panel reflects it immediately
  if (typeof CART !== 'undefined' && typeof saveStore !== 'undefined') {
    const existing = CART.find(x => x.id === item.id);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      CART.push(item);
    }
    saveStore();
    updateHeaderCounts();
    syncAcctCounts();
  } else {
    // Fallback: write directly to localStorage
    const cart = loadCart();
    const existing = cart.find(x => x.id === item.id);
    if (existing) existing.qty = (existing.qty || 1) + 1;
    else cart.push(item);
    saveCart(cart);
    updateCartBadge();
  }
  showToast('✓ Added to cart — ' + p.n + ' ' + s.ml, 'success');
}

function buyNow() {
  addToCart();
  setTimeout(() => { window.location.href = 'checkout.html'; }, 300);
}

function updateCartBadge() {
  const cart = loadCart();
  const el = document.getElementById('cartCount');
  if (el) el.textContent = cart.length;
}

/* ──────────────────────────────────────────────────
   WISHLIST
────────────────────────────────────────────────── */
function loadWish() {
  try { return JSON.parse(localStorage.getItem(WISH_KEY) || '[]'); } catch { return []; }
}
function saveWish(w) { localStorage.setItem(WISH_KEY, JSON.stringify(w)); }

function checkWishState() {
  const wish = loadWish();
  isWished = wish.includes(currentProduct.id);
  const btn = document.getElementById('pdpWishBtn');
  if (btn) btn.classList.toggle('active', isWished);
}

function toggleWish() {
  const wish = loadWish();
  if (isWished) {
    const idx = wish.indexOf(currentProduct.id);
    if (idx > -1) wish.splice(idx, 1);
    isWished = false;
    showToast('Removed from wishlist', 'info');
  } else {
    wish.push(currentProduct.id);
    isWished = true;
    showToast('Added to wishlist ♡', 'success');
  }
  saveWish(wish);
  document.getElementById('pdpWishBtn').classList.toggle('active', isWished);
  const wc = document.getElementById('wishlistCount');
  if (wc) wc.textContent = wish.length;
}

/* ──────────────────────────────────────────────────
   SHARE
────────────────────────────────────────────────── */
function toggleShare(e) {
  e.stopPropagation();
  const menu = document.getElementById('pdpShareMenu');
  menu.classList.toggle('open');
}
document.addEventListener('click', () => {
  document.getElementById('pdpShareMenu')?.classList.remove('open');
});

function shareVia(method) {
  const url  = window.location.href;
  const text = `Check out ${currentProduct.n} by ${currentProduct.br} on Scentorium BD!`;
  if (method === 'whatsapp') {
    window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n' + url)}`, '_blank');
  } else if (method === 'facebook') {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  } else if (method === 'copy') {
    navigator.clipboard.writeText(url).then(() => showToast('Link copied to clipboard!', 'success'));
  }
  document.getElementById('pdpShareMenu')?.classList.remove('open');
}

/* ──────────────────────────────────────────────────
   DELIVERY DATE
────────────────────────────────────────────────── */
function setDeliveryDate() {
  const now = new Date();
  const hour = now.getHours();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let dateStr;
  if (hour < 14) {
    dateStr = 'Today by 8pm (Dhaka same-day)';
  } else {
    dateStr = `${days[tomorrow.getDay()]}, ${tomorrow.getDate()} ${months[tomorrow.getMonth()]}`;
  }
  const el = document.getElementById('pdpDeliveryDate');
  if (el) el.textContent = dateStr;
}

/* ──────────────────────────────────────────────────
   TABS
────────────────────────────────────────────────── */
function initTabNav() {
  document.querySelectorAll('.pdp-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pdp-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.pdp-tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });
}

/* ──────────────────────────────────────────────────
   DESCRIPTION TAB
────────────────────────────────────────────────── */
function renderTabs() {
  const p = currentProduct;
  document.getElementById('pdpDescText').innerHTML = p.desc || '';
  const specs = document.getElementById('pdpSpecs');
  specs.innerHTML = (p.specs || []).map(s => `
    <div class="pdp-spec-row">
      <div class="pdp-spec-key">${s.k}</div>
      <div class="pdp-spec-val">${s.v}</div>
    </div>
  `).join('');
}

/* ──────────────────────────────────────────────────
   NOTES PYRAMID
────────────────────────────────────────────────── */
function renderPyramid() {
  const notes = currentProduct.notes;
  const tiers = [
    { label: '✦ Top Notes',   key: 'top',   desc: 'First impression — the opening burst (0–30 min)' },
    { label: '✦ Heart Notes', key: 'heart', desc: 'The soul of the fragrance (30 min – 4 hrs)' },
    { label: '✦ Base Notes',  key: 'base',  desc: 'The lasting impression — the drydown (4–12+ hrs)' },
  ];
  document.getElementById('pdpPyramid').innerHTML = tiers.map(tier => `
    <div class="pdp-pyr-tier">
      <div class="pdp-pyr-inner">
        <div class="pdp-pyr-label">${tier.label}</div>
        <div class="pdp-pyr-notes">
          ${(notes[tier.key] || []).map(n => `
            <div class="pdp-pyr-note">
              <span class="pdp-pyr-note-ic">${n.ic}</span>
              ${n.n}
            </div>
          `).join('')}
        </div>
        <div style="font-size:.7rem;color:var(--txl);margin-top:12px;text-align:center">${tier.desc}</div>
      </div>
    </div>
  `).join('');
}

/* ──────────────────────────────────────────────────
   SCENT PROFILE
────────────────────────────────────────────────── */
function renderProfile() {
  const p = currentProduct;

  // Meters
  const meters = [
    { label: 'Longevity',    key: 'longevity',    suffix: ['Short', 'Moderate', 'Long', 'Exceptional'] },
    { label: 'Sillage',     key: 'sillage',      suffix: ['Intimate', 'Moderate', 'Strong', 'Enormous'] },
    { label: 'Intensity',   key: 'intensity',    suffix: ['Light', 'Moderate', 'Bold', 'Intense'] },
    { label: 'Versatility', key: 'versatility',  suffix: ['Niche', 'Seasonal', 'Broad', 'Universal'] },
  ];
  document.getElementById('pdpMeters').innerHTML = meters.map(m => {
    const val = p.profile?.[m.key] || 70;
    const idx = val < 40 ? 0 : val < 65 ? 1 : val < 85 ? 2 : 3;
    return `
      <div class="pdp-meter-row">
        <div class="pdp-meter-top">
          <div class="pdp-meter-label">${m.label}</div>
          <div class="pdp-meter-val">${m.suffix[idx]}</div>
        </div>
        <div class="pdp-meter-bar">
          <div class="pdp-meter-fill" style="width:${val}%"></div>
        </div>
      </div>
    `;
  }).join('');

  // Occasions
  const occEl = document.getElementById('pdpOccasions');
  const occIcons = { 'Evening':'🌙','Office':'💼','Date Night':'❤️','Formal':'🎩','Casual':'☀️','Special Occasion':'🥂','Black Tie':'✨' };
  occEl.innerHTML = (p.occasions || []).map(o => `
    <div class="pdp-tag active">
      <span class="pdp-tag-ic">${occIcons[o] || '🌟'}</span>${o}
    </div>
  `).join('');

  // Seasons
  const seaEl = document.getElementById('pdpSeasons');
  const seaIcons = { 'Spring':'🌸','Summer':'☀️','Autumn':'🍂','Winter':'❄️','All Seasons':'🌍' };
  seaEl.innerHTML = (p.seasons || []).map(s => `
    <div class="pdp-tag">
      <span class="pdp-tag-ic">${seaIcons[s] || '🌿'}</span>${s}
    </div>
  `).join('');

  // Family
  const famEl = document.getElementById('pdpFamily');
  famEl.innerHTML = (p.family || []).map(f => `
    <div class="pdp-tag">
      <span class="pdp-tag-ic">🫧</span>${f}
    </div>
  `).join('');
}

/* ──────────────────────────────────────────────────
   REVIEWS
────────────────────────────────────────────────── */
function getReviews() {
  const saved = localStorage.getItem(REVIEWS_KEY + '_' + currentProduct.id);
  const userReviews = saved ? JSON.parse(saved) : [];
  return [...userReviews, ...SAMPLE_REVIEWS_BASE];
}

function renderRvSummary() {
  const p = currentProduct;
  const reviews = getReviews();
  const score = p.rating;

  // Big score
  const bigStars = document.getElementById('rvBigStars');
  if (bigStars) {
    bigStars.innerHTML = [1,2,3,4,5].map(i =>
      `<svg viewBox="0 0 24 24" fill="${i <= Math.round(score) ? '#FACC15' : 'var(--bdr2)'}"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`
    ).join('');
  }
  const bigScore = document.getElementById('rvBigScore');
  if (bigScore) bigScore.textContent = score.toFixed(1);
  const bigCount = document.getElementById('rvBigCount');
  if (bigCount) bigCount.textContent = p.reviews + ' verified reviews';

  // Bars
  const dist = { 5:0,4:0,3:0,2:0,1:0 };
  reviews.forEach(r => { if (dist[r.rating] !== undefined) dist[r.rating]++; });
  // Pad towards expected distribution
  const total = Math.max(reviews.length, 1);
  const barsEl = document.getElementById('rvBars');
  if (barsEl) {
    barsEl.innerHTML = [5,4,3,2,1].map(star => {
      const count = dist[star] || 0;
      const pct = Math.round((count / total) * 100);
      return `
        <div class="pdp-rv-bar-row" onclick="filterReviews('${star}')">
          <div class="pdp-rv-bar-label">${star} ★</div>
          <div class="pdp-rv-bar-track">
            <div class="pdp-rv-bar-fill" style="width:${pct}%"></div>
          </div>
          <div class="pdp-rv-bar-count">${count}</div>
        </div>
      `;
    }).join('');
  }
}

function initRvFilters() {
  document.querySelectorAll('.pdp-rv-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.rating;
      document.querySelectorAll('.pdp-rv-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      visibleReviews = 4;
      renderReviews();
    });
  });
}

function filterReviews(rating) {
  activeFilter = rating;
  document.querySelectorAll('.pdp-rv-filter').forEach(b => {
    b.classList.toggle('active', b.dataset.rating === String(rating));
  });
  visibleReviews = 4;
  renderReviews();
  document.getElementById('tab-reviews').scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelector('[data-tab="reviews"]')?.click();
}

function renderReviews() {
  const sort = document.getElementById('rvSort')?.value || 'recent';
  let reviews = getReviews();

  if (activeFilter !== 'all') {
    reviews = reviews.filter(r => r.rating === parseInt(activeFilter));
  }

  if (sort === 'helpful') reviews.sort((a,b) => b.helpful - a.helpful);
  else if (sort === 'high') reviews.sort((a,b) => b.rating - a.rating);
  else if (sort === 'low') reviews.sort((a,b) => a.rating - b.rating);

  const visible = reviews.slice(0, visibleReviews);
  const listEl  = document.getElementById('rvList');
  if (!listEl) return;

  if (!visible.length) {
    listEl.innerHTML = `<div style="text-align:center;padding:40px;color:var(--txl);font-size:.9rem">No reviews found for this filter.</div>`;
    return;
  }

  listEl.innerHTML = visible.map((r, ri) => `
    <div class="pdp-rv-card">
      <div class="pdp-rv-card-top">
        <div class="pdp-rv-user">
          <div class="pdp-rv-avatar">${r.name.charAt(0)}</div>
          <div>
            <div class="pdp-rv-name">${r.name}</div>
            <div class="pdp-rv-loc">${r.loc || ''}</div>
          </div>
        </div>
        <div class="pdp-rv-card-meta">
          <div class="pdp-rv-card-stars">
            ${[1,2,3,4,5].map(s => `<svg viewBox="0 0 24 24" fill="${s <= r.rating ? '#FACC15' : 'var(--bdr2)'}"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`).join('')}
          </div>
          <div class="pdp-rv-date">${r.date || ''}</div>
        </div>
      </div>
      ${r.verified ? `<div class="pdp-rv-verified"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>Verified Purchase</div>` : ''}
      <div class="pdp-rv-title">${r.title || ''}</div>
      <div class="pdp-rv-body">${r.body}</div>
      ${r.photos && r.photos.length ? `<div class="pdp-rv-photos">${r.photos.map(src => `<img class="pdp-rv-photo" src="${src}" alt="Review photo" onclick="openLightbox(0)">`).join('')}</div>` : ''}
      <div class="pdp-rv-helpful">
        <span>Helpful?</span>
        <button class="pdp-rv-helpful-btn ${r.votedHelpful ? 'voted' : ''}" onclick="voteHelpful(${ri}, this)">
          👍 Yes (${r.helpful || 0})
        </button>
        <button class="pdp-rv-helpful-btn" onclick="voteNotHelpful(${ri}, this)">
          👎 No
        </button>
      </div>
    </div>
  `).join('');

  // Load more button
  const loadMoreBtn = document.getElementById('rvLoadMore');
  if (loadMoreBtn) {
    loadMoreBtn.style.display = reviews.length > visibleReviews ? '' : 'none';
  }
}

function loadMoreReviews() {
  visibleReviews += 4;
  renderReviews();
}

function voteHelpful(index, btn) {
  if (btn.classList.contains('voted')) return;
  btn.classList.add('voted');
  const n = parseInt(btn.textContent.match(/\d+/)[0]) + 1;
  btn.textContent = `👍 Yes (${n})`;
  showToast('Thank you for your feedback!', 'success');
}
function voteNotHelpful(i, btn) {
  btn.classList.add('voted');
  showToast('Thank you for your feedback!', 'info');
}

/* ──────────────────────────────────────────────────
   STAR PICKER
────────────────────────────────────────────────── */
function initStarPicker() {
  const stars = document.querySelectorAll('.pdp-star-pick');
  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      const v = parseInt(star.dataset.v);
      stars.forEach(s => s.classList.toggle('lit', parseInt(s.dataset.v) <= v));
    });
    star.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.toggle('lit', parseInt(s.dataset.v) <= userRating));
    });
    star.addEventListener('click', () => {
      userRating = parseInt(star.dataset.v);
      stars.forEach(s => s.classList.toggle('lit', parseInt(s.dataset.v) <= userRating));
    });
  });
}

/* ──────────────────────────────────────────────────
   SUBMIT REVIEW
────────────────────────────────────────────────── */
function previewPhotos(input) {
  const preview = document.getElementById('rvPhotoPreview');
  preview.innerHTML = '';
  Array.from(input.files).slice(0, 5).forEach(file => {
    const url = URL.createObjectURL(file);
    const img = document.createElement('img');
    img.src = url; img.className = 'pdp-rv-preview-img';
    preview.appendChild(img);
  });
}

function submitReview() {
  const name  = document.getElementById('rvName').value.trim();
  const loc   = document.getElementById('rvLocation').value.trim();
  const title = document.getElementById('rvTitle').value.trim();
  const body  = document.getElementById('rvBody').value.trim();

  if (!userRating) { showToast('Please select a star rating.', 'error'); return; }
  if (!name)       { showToast('Please enter your name.', 'error'); return; }
  if (!title)      { showToast('Please enter a review title.', 'error'); return; }
  if (body.length < 20) { showToast('Please write at least 20 characters.', 'error'); return; }

  const review = {
    name, loc, rating: userRating, title, body,
    date: new Date().toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' }),
    helpful: 0, verified: false,
  };

  const key  = REVIEWS_KEY + '_' + currentProduct.id;
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  saved.unshift(review);
  localStorage.setItem(key, JSON.stringify(saved));

  // Reset form
  document.getElementById('rvName').value = '';
  document.getElementById('rvLocation').value = '';
  document.getElementById('rvTitle').value = '';
  document.getElementById('rvBody').value = '';
  document.getElementById('rvPhotoPreview').innerHTML = '';
  userRating = 0;
  document.querySelectorAll('.pdp-star-pick').forEach(s => s.classList.remove('lit'));

  activeFilter = 'all';
  visibleReviews = 4;
  renderReviews();
  renderRvSummary();

  showToast('Thank you! Your review has been posted.', 'success');
  document.getElementById('rvList').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ──────────────────────────────────────────────────
   RELATED PRODUCTS
────────────────────────────────────────────────── */
function renderRelated() {
  const p = currentProduct;
  const related = PRODUCTS.filter(pr => pr.id !== p.id).slice(0, 4);
  const grid = document.getElementById('relatedGrid');
  if (!grid) return;

  grid.innerHTML = related.map(pr => {
    const s = pr.sizes[0];
    return `
    <div class="pc" onclick="window.location.href='product.html?id=${pr.id}'">
      <div class="pimg">
        <img class="pimg-photo" src="${pr.images[0] || ''}" alt="${pr.n}" loading="lazy"
             onerror="this.style.display='none'">
        ${pr.badge === 'new' ? '<div class="pbn">New</div>' : ''}
        ${pr.badge === 'sale' ? '<div class="pbs">Sale</div>' : ''}
        <button class="pwish" onclick="event.stopPropagation();addRelatedToWish(${pr.id})" title="Wishlist">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <div class="pvol">${s.ml}</div>
      </div>
      <div class="pinfo">
        <div class="pbr">${pr.br}</div>
        <div class="pname">${pr.n}</div>
        <div class="prow">
          <div class="pprice">BDT ${s.price.toLocaleString()}</div>
          <button class="padd" onclick="event.stopPropagation();addRelatedToCart(${pr.id})" title="Add to cart">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
        <a class="pshop" href="product.html?id=${pr.id}">View Product →</a>
      </div>
    </div>
  `}).join('');
}

function addRelatedToCart(id) {
  const pr = PRODUCTS.find(p => p.id === id);
  if (!pr) return;
  const s = pr.sizes[0];
  const cart = loadCart();
  cart.push({ id: pr.id + '_' + s.ml, name: pr.n, brand: pr.br, price: s.price, volume: s.ml, image: pr.images[0] || '' });
  saveCart(cart);
  updateCartBadge();
  showToast('Added to cart — ' + pr.n, 'success');
}
function addRelatedToWish(id) {
  const wish = loadWish();
  if (!wish.includes(id)) { wish.push(id); saveWish(wish); showToast('Added to wishlist ♡', 'success'); }
  else showToast('Already in wishlist', 'info');
}

/* ──────────────────────────────────────────────────
   TOAST
────────────────────────────────────────────────── */
function showToast(msg, type) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  const icons = { success:'✓', error:'✕', info:'i' };
  toast.className = `toast ${type || ''}`;
  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || 'i'}</div>
    <span>${msg}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
