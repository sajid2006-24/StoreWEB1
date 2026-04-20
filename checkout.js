/* ═══════════════════════════════════════════
   SCENTORIUM BD — CHECKOUT SCRIPT
   checkout.js

   ORDER NOTIFICATIONS:
   ▸ WhatsApp  → +8801933038706  (opens automatically)
   ▸ Email     → hsajidul2342@gmail.com  (via EmailJS)

   EMAIL SETUP (one-time, free):
   1. Go to https://www.emailjs.com and create a free account
   2. Add a Gmail service → copy your SERVICE_ID below
   3. Create an email template → copy your TEMPLATE_ID below
   4. Go to Account → API Keys → copy your PUBLIC_KEY below
   5. In the template, use these variables:
        {{order_id}}  {{customer_name}}  {{customer_email}}
        {{customer_phone}} {{address}} {{payment_method}}
        {{items_list}} {{subtotal}} {{delivery}} {{discount}} {{total}}
        {{order_note}}
═══════════════════════════════════════════ */

/* ── EMAILJS CONFIG — fill these in after setup ── */
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'abcDEFghiJKL'
const STORE_EMAIL         = 'hsajidul2342@gmail.com';
const WHATSAPP_NUMBER     = '8801933038706'; // Bangladesh +880 1933038706

/* ── EMAILJS SDK loader (injected once) ── */
function loadEmailJS() {
  return new Promise((resolve) => {
    if (window.emailjs) { resolve(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    s.onload = () => { emailjs.init(EMAILJS_PUBLIC_KEY); resolve(); };
    s.onerror = () => resolve(); // graceful fail
    document.head.appendChild(s);
  });
}

/* ─────────────────────────────────────────
   CART
───────────────────────────────────────── */
const CART_KEY = 'scentorium_cart_v1';

function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
  catch (_) { return []; }
}

/* ─────────────────────────────────────────
   RENDER ORDER SUMMARY
───────────────────────────────────────── */
function renderOrderSummary() {
  const cart           = loadCart();
  const container      = document.getElementById('sumItems');
  const emptyState     = document.getElementById('emptyCartState');
  const checkoutForm   = document.getElementById('checkoutForm');
  const summaryActions = document.getElementById('summaryActions');

  if (!cart.length) {
    if (container)      container.innerHTML          = '';
    if (emptyState)     emptyState.style.display     = 'block';
    if (checkoutForm)   checkoutForm.style.display   = 'none';
    if (summaryActions) summaryActions.style.display = 'none';
    return;
  }

  if (emptyState)     emptyState.style.display     = 'none';
  if (checkoutForm)   checkoutForm.style.display   = '';
  if (summaryActions) summaryActions.style.display = '';

  if (container) {
    container.innerHTML = cart.map(item => `
      <div class="sum-item" data-id="${item.id}">
        <img class="sum-item-img"
             src="${item.image || ''}"
             alt="${item.name}"
             onerror="this.src='';this.style.background='var(--pearl)'">
        <div class="sum-item-info">
          <div class="sum-item-brand">${item.brand || ''}</div>
          <div class="sum-item-name">${item.name}</div>
          <div class="sum-item-vol">${item.volume || item.v || ''}</div>
        </div>
        <div class="sum-item-price">BDT ${Number(item.price).toLocaleString()}</div>
      </div>`).join('');
  }

  baseSubtotal = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  discount = 0;

  const subEl = document.getElementById('sumSubtotal');
  if (subEl) subEl.textContent = 'BDT ' + baseSubtotal.toLocaleString();

  const discountRow = document.getElementById('sumDiscountRow');
  if (discountRow) discountRow.style.display = 'none';

  updateTotals();

  const itemCountEl = document.getElementById('ckItemCount');
  if (itemCountEl) {
    itemCountEl.textContent = cart.length + ' item' + (cart.length !== 1 ? 's' : '');
  }
}

/* ─────────────────────────────────────────
   CARD DETECTION
───────────────────────────────────────── */
const CARD_BRANDS = [
  { name: 'Visa',      type: 'Debit / Credit', pattern: /^4/,           logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png',                                                                       cvvLen: 3 },
  { name: 'Mastercard',type: 'Debit / Credit', pattern: /^5[1-5]|^2[2-7]/, logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png',                                                                 cvvLen: 3 },
  { name: 'Amex',      type: 'Credit',         pattern: /^3[47]/,       logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/200px-American_Express_logo_%282018%29.svg.png',                                    cvvLen: 4 },
  { name: 'Discover',  type: 'Credit',         pattern: /^6(?:011|5)/, logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Discover_Card_logo.svg/200px-Discover_Card_logo.svg.png',                                                                cvvLen: 3 },
  { name: 'UnionPay',  type: 'Debit / Credit', pattern: /^62/,          logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/UnionPay_logo.svg/200px-UnionPay_logo.svg.png',                                                                         cvvLen: 3 },
];

function detectCard(num) {
  const clean = num.replace(/\D/g, '');
  return CARD_BRANDS.find(b => b.pattern.test(clean)) || null;
}

function onCardInput(input) {
  let val = input.value.replace(/\D/g, '').slice(0, 16);
  input.value = val.replace(/(.{4})/g, '$1 ').trim();
  const brand = detectCard(val);
  const badge = document.getElementById('cardBrandBadge');
  const logo  = document.getElementById('cardBrandLogo');
  const label = document.getElementById('cardBrandLabel');
  const hint  = document.getElementById('cardHint');
  const cvvIn = document.getElementById('cardCvv');
  if (brand && val.length >= 4) {
    logo.src = brand.logo; logo.alt = brand.name;
    label.textContent = brand.name + ' · ' + brand.type;
    badge.classList.add('visible');
    hint.textContent = brand.name + ' detected · CVV is ' + brand.cvvLen + ' digits';
    hint.className = 'field-hint';
    if (cvvIn) cvvIn.maxLength = brand.cvvLen;
  } else {
    badge.classList.remove('visible');
    hint.textContent = val.length > 0 && val.length < 4 ? 'Enter at least 4 digits to detect card type' : '';
    hint.className = 'field-hint';
  }
}

function onExpiryInput(input) {
  let v = input.value.replace(/\D/g, '').slice(0, 4);
  if (v.length >= 2) v = v.slice(0, 2) + ' / ' + v.slice(2);
  input.value = v;
}

/* ─────────────────────────────────────────
   PAYMENT & DELIVERY SWITCHING
───────────────────────────────────────── */
function selectPayMethod(btn) {
  document.querySelectorAll('.pay-tab').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  const method = btn.dataset.method;
  document.querySelectorAll('.pay-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + method).classList.add('active');
}

let deliveryCost = 0;
function selectDelivery(el, type) {
  document.querySelectorAll('.delivery-opt').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  deliveryCost = type === 'express' ? 120 : 0;
  updateTotals();
  const deliveryEl  = document.getElementById('sumDelivery');
  const deliveryRow = document.getElementById('sumDeliveryRow');
  if (deliveryEl)  deliveryEl.textContent = deliveryCost ? 'BDT ' + deliveryCost.toLocaleString() : 'Free';
  if (deliveryRow) deliveryRow.className  = 'sum-row' + (deliveryCost ? '' : ' free');
}

/* ─────────────────────────────────────────
   TOTALS
───────────────────────────────────────── */
let baseSubtotal = 0;
let discount     = 0;

function updateTotals() {
  const total = baseSubtotal - discount + deliveryCost;
  const el = document.getElementById('sumTotal');
  if (el) el.textContent = 'BDT ' + total.toLocaleString();
}

/* ─────────────────────────────────────────
   PROMO CODE
───────────────────────────────────────── */
function applyPromo() {
  const inp  = document.getElementById('promoInput');
  const code = (inp ? inp.value : '').trim().toUpperCase();
  if (code === 'SCENTORIUM15') {
    discount = Math.round(baseSubtotal * 0.15);
    document.getElementById('sumDiscount').textContent      = '−BDT ' + discount.toLocaleString();
    document.getElementById('sumDiscountRow').style.display = 'flex';
    document.getElementById('sumSubtotal').textContent      = 'BDT ' + baseSubtotal.toLocaleString();
    updateTotals();
    showToast('15% discount applied!', 'ok');
    if (inp) { inp.style.borderColor = '#22c55e'; setTimeout(() => { inp.style.borderColor = ''; }, 2400); }
  } else if (code) {
    showToast('Invalid promo code.', 'err');
    if (inp) { inp.style.borderColor = '#ef4444'; setTimeout(() => { inp.style.borderColor = ''; }, 2400); }
  }
}

/* ─────────────────────────────────────────
   COPY ADDRESS (crypto panels)
───────────────────────────────────────── */
function copyAddr(btn) {
  const addr = btn.previousElementSibling.textContent.trim();
  navigator.clipboard.writeText(addr).then(() => {
    const orig = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = orig; }, 2000);
  }).catch(() => showToast('Copy failed — please copy manually.', 'err'));
}

/* ─────────────────────────────────────────
   VALIDATION
───────────────────────────────────────── */
function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function highlight(id, ok) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.borderColor = ok ? '' : '#ef4444';
  el.style.boxShadow   = ok ? '' : '0 0 0 3px rgba(239,68,68,.12)';
  if (!ok) {
    el.addEventListener('input', () => {
      el.style.borderColor = '';
      el.style.boxShadow   = '';
    }, { once: true });
  }
}

function validateForm() {
  let ok = true;

  const required = [
    { id: 'firstName', label: 'First name' },
    { id: 'lastName',  label: 'Last name'  },
    { id: 'email',     label: 'Email'      },
    { id: 'phone',     label: 'Phone'      },
    { id: 'address',   label: 'Address'    },
    { id: 'area',      label: 'Area'       },
    { id: 'city',      label: 'City'       },
  ];

  const missing = [];
  required.forEach(f => {
    const val = getVal(f.id);
    if (!val) { highlight(f.id, false); missing.push(f.label); ok = false; }
    else       { highlight(f.id, true); }
  });

  // Email format
  if (getVal('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(getVal('email'))) {
    highlight('email', false);
    missing.push('valid email');
    ok = false;
  }

  // Phone — at least 10 digits
  if (getVal('phone') && getVal('phone').replace(/\D/g, '').length < 10) {
    highlight('phone', false);
    missing.push('valid phone (10+ digits)');
    ok = false;
  }

  // Payment-specific validation
  const activeMethod = (document.querySelector('.pay-tab.selected') || {}).dataset?.method || 'cod';

  if (activeMethod === 'card') {
    const cardNum = getVal('cardNumber').replace(/\D/g, '');
    if (cardNum.length < 13) { highlight('cardNumber', false); missing.push('card number'); ok = false; }
    if (!getVal('cardHolder'))  { highlight('cardHolder', false); missing.push('cardholder name'); ok = false; }
    if (!getVal('cardExpiry') || getVal('cardExpiry').length < 7) { highlight('cardExpiry', false); missing.push('expiry date'); ok = false; }
    const cvvLen = parseInt(document.getElementById('cardCvv')?.maxLength) || 3;
    if (getVal('cardCvv').length < cvvLen) { highlight('cardCvv', false); missing.push('CVV'); ok = false; }
  }

  if (activeMethod === 'bkash' && getVal('bkashNum').replace(/\D/g, '').length < 11) {
    highlight('bkashNum', false); missing.push('bKash number'); ok = false;
  }
  if (activeMethod === 'nagad' && getVal('nagadNum').replace(/\D/g, '').length < 11) {
    highlight('nagadNum', false); missing.push('Nagad number'); ok = false;
  }

  if (!ok) {
    showToast('Please fill in: ' + missing.slice(0, 3).join(', ') + (missing.length > 3 ? '…' : ''), 'err');
    // Scroll to first red field
    const first = document.querySelector('[style*="borderColor: rgb(239, 68, 68)"], [style*="border-color: rgb(239, 68, 68)"]');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  return ok;
}

/* ─────────────────────────────────────────
   BUILD ORDER SUMMARY STRINGS
───────────────────────────────────────── */
function buildOrderData(orderId) {
  const cart         = loadCart();
  const firstName    = getVal('firstName');
  const lastName     = getVal('lastName');
  const customerName = firstName + ' ' + lastName;
  const email        = getVal('email');
  const phone        = getVal('phone');
  const address      = getVal('address');
  const area         = getVal('area');
  const city         = getVal('city');
  const postal       = getVal('postal');
  const fullAddress  = [address, area, city, postal, 'Bangladesh'].filter(Boolean).join(', ');

  const deliveryOpt  = document.querySelector('.delivery-opt.selected .do-name')?.textContent?.trim() || 'Standard';
  const payMethod    = (document.querySelector('.pay-tab.selected') || {}).textContent?.trim() || 'COD';

  const orderNote    = getVal('orderNote') || '—';

  const total        = baseSubtotal - discount + deliveryCost;

  // Items list (plain text)
  const itemsText = cart.map((item, i) =>
    `  ${i + 1}. ${item.brand ? item.brand + ' – ' : ''}${item.name}${item.volume || item.v ? ' (' + (item.volume || item.v) + ')' : ''}: BDT ${Number(item.price).toLocaleString()}`
  ).join('\n');

  return {
    order_id:       orderId,
    customer_name:  customerName,
    customer_email: email,
    customer_phone: phone,
    address:        fullAddress,
    delivery:       deliveryOpt + (deliveryCost ? ' — BDT ' + deliveryCost : ' — Free'),
    payment_method: payMethod,
    items_list:     itemsText,
    subtotal:       'BDT ' + baseSubtotal.toLocaleString(),
    discount:       discount ? '−BDT ' + discount.toLocaleString() : 'None',
    total:          'BDT ' + total.toLocaleString(),
    order_note:     orderNote,
    cart,
  };
}

/* ─────────────────────────────────────────
   SEND WHATSAPP NOTIFICATION
───────────────────────────────────────── */
function sendWhatsApp(data) {
  const msg =
`🛍️ *NEW ORDER — Scentorium BD*
━━━━━━━━━━━━━━━━━━━━━
🆔 Order ID: ${data.order_id}

👤 *Customer*
Name:   ${data.customer_name}
Email:  ${data.customer_email}
Phone:  ${data.customer_phone}

📦 *Items*
${data.items_list}

📍 *Shipping Address*
${data.address}
Delivery: ${data.delivery}

💳 *Payment*
Method:   ${data.payment_method}
Subtotal: ${data.subtotal}
Discount: ${data.discount}
*Total:   ${data.total}*

📝 *Note*
${data.order_note}
━━━━━━━━━━━━━━━━━━━━━`;

  const encoded = encodeURIComponent(msg);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
}

/* ─────────────────────────────────────────
   SEND EMAIL NOTIFICATION (EmailJS)
───────────────────────────────────────── */
async function sendEmail(data) {
  // Skip if not configured
  if (
    EMAILJS_SERVICE_ID  === 'YOUR_SERVICE_ID'  ||
    EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
    EMAILJS_PUBLIC_KEY  === 'YOUR_PUBLIC_KEY'
  ) {
    // Fallback: open default mail client
    const subject = encodeURIComponent(`New Order ${data.order_id} — Scentorium BD`);
    const body = encodeURIComponent(
      `New Order: ${data.order_id}\n\n` +
      `Customer: ${data.customer_name}\n` +
      `Email: ${data.customer_email}\n` +
      `Phone: ${data.customer_phone}\n` +
      `Address: ${data.address}\n\n` +
      `Items:\n${data.items_list}\n\n` +
      `Delivery: ${data.delivery}\n` +
      `Payment: ${data.payment_method}\n` +
      `Subtotal: ${data.subtotal}\n` +
      `Discount: ${data.discount}\n` +
      `Total: ${data.total}\n\n` +
      `Note: ${data.order_note}`
    );
    window.location.href = `mailto:${STORE_EMAIL}?subject=${subject}&body=${body}`;
    return;
  }

  try {
    await loadEmailJS();
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email:       STORE_EMAIL,
      order_id:       data.order_id,
      customer_name:  data.customer_name,
      customer_email: data.customer_email,
      customer_phone: data.customer_phone,
      address:        data.address,
      delivery:       data.delivery,
      payment_method: data.payment_method,
      items_list:     data.items_list,
      subtotal:       data.subtotal,
      discount:       data.discount,
      total:          data.total,
      order_note:     data.order_note,
    });
    console.log('[Scentorium] Email sent ✓');
  } catch (err) {
    console.warn('[Scentorium] Email failed:', err);
    // Non-blocking — WhatsApp already sent
  }
}

/* ─────────────────────────────────────────
   PLACE ORDER  ← main entry point
───────────────────────────────────────── */
async function placeOrder() {
  if (!validateForm()) return;

  // Disable button to prevent double-submit
  const btn = document.querySelector('.place-order-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Placing Order…'; }

  const orderId = '#SCT-' + Math.floor(100000 + Math.random() * 900000);
  const data    = buildOrderData(orderId);

  try {
    // 1 — Send WhatsApp (opens in new tab)
    sendWhatsApp(data);

    // 2 — Send Email (EmailJS or mailto fallback)
    await sendEmail(data);

    // 3 — Clear cart
    localStorage.removeItem(CART_KEY);

    // 4 — Show success overlay
    const el = document.getElementById('successOrderId');
    if (el) el.textContent = orderId;
    document.getElementById('successOverlay').classList.add('show');

    setStep('step2', 'done', '✓');
    setStep('step3', 'done', '✓');
    setStep('step4', 'active', '4');

    showToast('Order placed! WhatsApp confirmation sent.', 'ok');

  } catch (err) {
    console.error('[Scentorium] placeOrder error:', err);
    showToast('Something went wrong. Please try again.', 'err');
    if (btn) { btn.disabled = false; btn.textContent = 'Place Order Securely'; }
  }
}

/* ─────────────────────────────────────────
   STEP INDICATOR
───────────────────────────────────────── */
function setStep(id, cls, num) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = 'hstep ' + cls;
  const n = el.querySelector('.hstep-num');
  if (n) n.textContent = num;
}

/* ─────────────────────────────────────────
   TOAST
───────────────────────────────────────── */
let toastTimer = null;
function showToast(msg, type) {
  let toast = document.getElementById('ckToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ckToast';
    toast.className = 'ck-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = 'ck-toast ' + (type || '');
  void toast.offsetWidth;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderOrderSummary();
  // Pre-load EmailJS in background if configured
  if (EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') loadEmailJS();
});
