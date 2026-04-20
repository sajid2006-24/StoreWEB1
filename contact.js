/* ═══════════════════════════════════════════
   SCENTORIUM BD — CONTACT SCRIPT (v2)
   contact.js

   ON SUBMIT:
   ▸ WhatsApp → +8801933038706 (pre-filled, opens new tab)
   ▸ Email    → hsajidul2342@gmail.com (EmailJS or mailto fallback)

   EMAIL SETUP (free, one-time at emailjs.com):
   1. Sign up → Add Gmail service → copy SERVICE_ID
   2. Create email template with these variables:
        {{ticket_id}} {{sender_name}} {{sender_email}}
        {{sender_phone}} {{subject}} {{order_id}}
        {{message}} {{newsletter}}
   3. Copy TEMPLATE_ID & PUBLIC_KEY below
═══════════════════════════════════════════ */

const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
const STORE_EMAIL  = (typeof STORE_CONFIG !== 'undefined') ? STORE_CONFIG.email    : 'hsajidul2342@gmail.com';
const WA_NUMBER    = (typeof STORE_CONFIG !== 'undefined') ? STORE_CONFIG.waNumber : '8801933038706';

/* ── EmailJS loader ── */
function loadEmailJS() {
  return new Promise(resolve => {
    if (window.emailjs) { resolve(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    s.onload  = () => { emailjs.init(EMAILJS_PUBLIC_KEY); resolve(); };
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

/* ── Helpers ── */
function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function markField(inputId, errId, ok, msg) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.style.borderColor = ok ? '' : '#ef4444';
  input.style.boxShadow   = ok ? '' : '0 0 0 3px rgba(239,68,68,.12)';
  const err = document.getElementById(errId);
  if (err) err.textContent = ok ? '' : msg;
  if (!ok) {
    const clear = () => {
      input.style.borderColor = '';
      input.style.boxShadow   = '';
      if (err) err.textContent = '';
    };
    input.addEventListener('input',  clear, { once: true });
    input.addEventListener('change', clear, { once: true });
  }
}

/* ── Toast ── */
let _tt = null;
function showToast(msg, type) {
  const t = document.getElementById('ctToast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'ct-toast show ' + (type || '');
  clearTimeout(_tt);
  _tt = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ── Character counter ── */
function initCharCounter() {
  const ta    = document.getElementById('ctMessage');
  const count = document.getElementById('charCount');
  if (!ta || !count) return;
  ta.addEventListener('input', () => {
    const len = Math.min(ta.value.length, 1000);
    if (ta.value.length > 1000) ta.value = ta.value.slice(0, 1000);
    count.textContent = len + ' / 1000';
    count.style.color = len > 900 ? '#ef4444' : '';
  });
}

/* ── Live badge ── */
function updateLiveBadge() {
  const badge = document.getElementById('ctLiveBadge');
  const text  = document.getElementById('ctLiveText');
  if (!badge || !text) return;
  const bst  = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  const day  = bst.getDay();   // 0=Sun … 5=Fri 6=Sat
  const hour = bst.getHours();
  const openHour = 10, closeHour = 20, closedDay = 5; // Fri=5; use STORE_CONFIG.hours for display
  const isOpen = day !== closedDay && hour >= openHour && hour < closeHour;
  badge.className = 'ct-live-badge' + (isOpen ? '' : ' offline');
  text.textContent = isOpen
    ? "We're online now — expect a reply soon!"
    : day === 5
      ? "We're closed on Fridays. Back Saturday 10am!"
      : "Currently offline — we'll reply next business day.";
}

/* ── Subject label map ── */
function subjectLabel(val) {
  return { order:'Order Status / Tracking', product:'Product Inquiry', return:'Returns & Exchanges',
    payment:'Payment Issue', fragrance:'Fragrance Recommendation', wholesale:'Wholesale / Bulk Order',
    other:'Other' }[val] || val;
}

/* ── Validation ── */
function validateForm() {
  let ok = true;

  const name    = getVal('ctName');
  const email   = getVal('ctEmail');
  const subject = getVal('ctSubject');
  const message = getVal('ctMessage');

  if (!name)  { markField('ctName',    'errName',    false, 'Full name is required.'); ok = false; }
  else          markField('ctName',    'errName',    true);

  if (!email) { markField('ctEmail',   'errEmail',   false, 'Email address is required.'); ok = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
               { markField('ctEmail',  'errEmail',   false, 'Please enter a valid email.'); ok = false; }
  else          markField('ctEmail',   'errEmail',   true);

  if (!subject){ markField('ctSubject','errSubject', false, 'Please select a topic.'); ok = false; }
  else          markField('ctSubject', 'errSubject', true);

  if (!message || message.length < 10)
               { markField('ctMessage','errMessage', false, 'Please write at least 10 characters.'); ok = false; }
  else          markField('ctMessage', 'errMessage', true);

  if (!ok) {
    showToast('Please fill in the highlighted fields.', 'err');
    const first = document.querySelector(
      '#ctName[style*="ef4444"], #ctEmail[style*="ef4444"], #ctSubject[style*="ef4444"], #ctMessage[style*="ef4444"]'
    );
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  return ok;
}

/* ── WhatsApp ── */
function sendWhatsApp(d) {
  const msg =
`📩 *NEW MESSAGE — Scentorium BD*
━━━━━━━━━━━━━━━━━━━━━
🎫 Ticket: ${d.ticket_id}

👤 *From*
Name:  ${d.sender_name}
Email: ${d.sender_email}
Phone: ${d.sender_phone || '—'}

📋 *Subject:* ${d.subject}
🆔 *Order ID:* ${d.order_id || '—'}

💬 *Message*
${d.message}
━━━━━━━━━━━━━━━━━━━━━
Newsletter opt-in: ${d.newsletter}`;

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ── Email (EmailJS or mailto fallback) ── */
async function sendEmail(d) {
  const configured =
    EMAILJS_SERVICE_ID  !== 'YOUR_SERVICE_ID'  &&
    EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
    EMAILJS_PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY';

  if (!configured) {
    const subj = encodeURIComponent(`[${d.ticket_id}] Contact: ${d.subject}`);
    const body = encodeURIComponent(
      `Ticket: ${d.ticket_id}\n\nFrom: ${d.sender_name}\nEmail: ${d.sender_email}\n` +
      `Phone: ${d.sender_phone || '—'}\n\nSubject: ${d.subject}\nOrder ID: ${d.order_id || '—'}\n\n` +
      `Message:\n${d.message}\n\nNewsletter: ${d.newsletter}`
    );
    window.location.href = `mailto:${STORE_EMAIL}?subject=${subj}&body=${body}`;
    return;
  }

  try {
    await loadEmailJS();
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: STORE_EMAIL,
      ticket_id: d.ticket_id, sender_name: d.sender_name,
      sender_email: d.sender_email, sender_phone: d.sender_phone || '—',
      subject: d.subject, order_id: d.order_id || '—',
      message: d.message, newsletter: d.newsletter,
    });
  } catch(e) { console.warn('[Scentorium] email failed:', e); }
}

/* ── SUBMIT ── */
async function submitContactForm() {
  if (!validateForm()) return;

  const btn = document.getElementById('ctSubmitBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

  const ticketId = '#MSG-' + Math.floor(100000 + Math.random() * 900000);
  const d = {
    ticket_id:    ticketId,
    sender_name:  getVal('ctName'),
    sender_email: getVal('ctEmail'),
    sender_phone: getVal('ctPhone'),
    subject:      subjectLabel(getVal('ctSubject')),
    order_id:     getVal('ctOrderId'),
    message:      getVal('ctMessage'),
    newsletter:   document.getElementById('ctNewsletter')?.checked ? 'Yes — opted in' : 'No',
  };

  try {
    sendWhatsApp(d);
    await sendEmail(d);

    const ref = document.getElementById('ctTicketRef');
    if (ref) ref.textContent = 'Your reference: ' + ticketId;

    document.getElementById('contactFormCard').style.display  = 'none';
    document.getElementById('ctSuccessCard').style.display    = 'flex';
    showToast("Message sent! We'll reply within 2 hours.", 'ok');

  } catch(err) {
    console.error(err);
    showToast('Something went wrong. Please try again.', 'err');
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message';
    }
  }
}

/* ── RESET ── */
function resetContactForm() {
  ['ctName','ctEmail','ctPhone','ctMessage','ctOrderId'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const s = document.getElementById('ctSubject');
  if (s) s.selectedIndex = 0;
  const c = document.getElementById('ctNewsletter');
  if (c) c.checked = false;
  const cc = document.getElementById('charCount');
  if (cc) cc.textContent = '0 / 1000';

  const btn = document.getElementById('ctSubmitBtn');
  if (btn) {
    btn.disabled = false;
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message';
  }

  document.getElementById('ctSuccessCard').style.display   = 'none';
  document.getElementById('contactFormCard').style.display = '';
}

/* ── FAQ toggle ── */
function toggleFaq(btn) {
  const item = btn.closest('.ct-faq-item');
  const ans  = item.querySelector('.ct-faq-a');
  const open = btn.getAttribute('aria-expanded') === 'true';

  // close all
  document.querySelectorAll('.ct-faq-item').forEach(i => {
    const b = i.querySelector('.ct-faq-q');
    const a = i.querySelector('.ct-faq-a');
    if (b) b.setAttribute('aria-expanded', 'false');
    if (a) a.style.maxHeight = '0';
  });

  if (!open) {
    btn.setAttribute('aria-expanded', 'true');
    ans.style.maxHeight = ans.scrollHeight + 'px';
  }
}

/* ── Footer accordion ── */
function ftog(el) {
  const lk = el.nextElementSibling, svg = el.querySelector('svg');
  const op = lk.style.display !== 'none' && lk.style.display !== '';
  lk.style.display = op ? 'none' : 'flex';
  if (svg) svg.style.transform = op ? '' : 'rotate(180deg)';
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initCharCounter();
  updateLiveBadge();
  document.getElementById('ctSuccessCard').style.display = 'none';
  if (EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') loadEmailJS();
});
