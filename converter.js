/* ═══════════════════════════════════════════════
   SCENTORIUM BD — BDT ↔ USD CURRENCY SWITCHER
   converter.js
   Simple header dropdown — tap BDT or USD.
   Selecting USD converts all prices sitewide.
═══════════════════════════════════════════════ */

(function () {
  const FALLBACK_RATE = 110;
  const RATE_URL      = 'https://open.er-api.com/v6/latest/USD';
  const LS_KEY        = 'scent_currency';

  let RATE = FALLBACK_RATE;
  let mode = localStorage.getItem(LS_KEY) || 'BDT';

  /* ── CSS ── */
  const css = `
    .cv-wrap { position:relative; flex-shrink:0; }

    .cv-trigger {
      display:flex; flex-direction:column; align-items:center;
      justify-content:center; width:58px; height:58px;
      border-radius:8px; border:none; background:none;
      cursor:pointer; font-family:inherit;
      color:var(--txm,#3D5C5A); gap:3px;
      transition:background .2s, color .2s;
    }
    .cv-trigger:hover, .cv-trigger.open {
      background:var(--tp,#E6F7F7); color:var(--t,#0ABAB5);
    }
    .cv-trigger-sym {
      font-size:1rem; font-weight:800; line-height:1;
      color:var(--t,#0ABAB5);
    }
    .cv-trigger-lbl {
      font-size:.6rem; font-weight:700;
      letter-spacing:.1em; text-transform:uppercase;
      color:var(--txm,#3D5C5A);
    }

    .cv-drop {
      position:absolute; top:calc(100% + 6px); right:0;
      background:rgba(255,255,255,.97);
      backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px);
      border:1.5px solid rgba(10,186,181,.25);
      border-radius:10px;
      box-shadow:0 8px 32px rgba(10,186,181,.18);
      min-width:140px; overflow:hidden; z-index:500;
      transform:translateY(-6px) scale(.97);
      opacity:0; pointer-events:none;
      transition:transform .18s ease, opacity .18s ease;
    }
    .cv-drop.open {
      transform:translateY(0) scale(1);
      opacity:1; pointer-events:all;
    }

    .cv-opt {
      display:flex; align-items:center; gap:9px;
      width:100%; padding:11px 14px;
      border:none; background:none; cursor:pointer;
      font-family:inherit; font-size:.78rem; font-weight:600;
      color:var(--txm,#3D5C5A); text-align:left;
      transition:background .15s, color .15s;
    }
    .cv-opt:hover { background:rgba(10,186,181,.08); color:var(--t,#0ABAB5); }
    .cv-opt.selected { background:rgba(10,186,181,.1); color:var(--t,#0ABAB5); }

    .cv-radio {
      width:14px; height:14px; border-radius:50%;
      border:1.5px solid rgba(10,186,181,.4);
      display:flex; align-items:center; justify-content:center;
      flex-shrink:0; transition:all .15s;
    }
    .cv-opt.selected .cv-radio {
      background:var(--t,#0ABAB5); border-color:var(--t,#0ABAB5);
    }
    .cv-opt.selected .cv-radio::after {
      content:''; width:5px; height:5px;
      border-radius:50%; background:#fff;
    }
    .cv-sym {
      font-size:.88rem; font-weight:800;
      color:var(--t,#0ABAB5); width:14px; text-align:center;
    }
    .cv-divider { height:1px; background:rgba(10,186,181,.12); }
  `;
  const s = document.createElement('style');
  s.textContent = css;
  document.head.appendChild(s);

  async function fetchRate() {
    try {
      const r = await fetch(RATE_URL, { cache:'no-cache' });
      const d = await r.json();
      if (d?.rates?.BDT) RATE = d.rates.BDT;
    } catch (_) {}
  }

  const origValues = new WeakMap();
  const SEL = '.pprice,.tprice,.dprice,.gprice,.cpc-price,.hcp,.acct-item-price';

  function applyUSD() {
    document.querySelectorAll(SEL).forEach(el => {
      if (origValues.has(el)) return;
      const txt = el.textContent;
      const m = txt.match(/[\d,]+/);
      if (!m) return;
      const bdt = parseFloat(m[0].replace(/,/g,''));
      origValues.set(el, txt);
      el.textContent = txt.replace(/BDT\s*[\d,]+/, '$ '+(bdt/RATE).toFixed(2));
    });
  }

  function restoreBDT() {
    document.querySelectorAll(SEL).forEach(el => {
      const orig = origValues.get(el);
      if (orig !== undefined) { el.textContent = orig; origValues.delete(el); }
    });
  }

  function buildWidget() {
    const hacts = document.querySelector('.hacts');
    if (!hacts) return;

    const wrap = document.createElement('div');
    wrap.className = 'cv-wrap';
    wrap.innerHTML = `
      <button class="cv-trigger" id="cvTrigger" type="button" title="Switch currency">
        <span class="cv-trigger-sym" id="cvSym">${mode==='USD'?'$':'৳'}</span>
        <span class="cv-trigger-lbl" id="cvLabel">${mode}</span>
      </button>
      <div class="cv-drop" id="cvDrop">
        <button class="cv-opt ${mode==='BDT'?'selected':''}" data-cv="BDT">
          <span class="cv-radio"></span><span class="cv-sym">৳</span>BDT — Taka
        </button>
        <div class="cv-divider"></div>
        <button class="cv-opt ${mode==='USD'?'selected':''}" data-cv="USD">
          <span class="cv-radio"></span><span class="cv-sym">$</span>USD — Dollar
        </button>
      </div>`;

    hacts.insertBefore(wrap, hacts.firstElementChild);

    const trigger = document.getElementById('cvTrigger');
    const drop    = document.getElementById('cvDrop');

    trigger.addEventListener('click', e => {
      e.stopPropagation();
      drop.classList.toggle('open');
      trigger.classList.toggle('open', drop.classList.contains('open'));
    });

    document.addEventListener('click', () => {
      drop.classList.remove('open');
      trigger.classList.remove('open');
    });

    wrap.querySelectorAll('.cv-opt').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const chosen = btn.dataset.cv;
        if (chosen === mode) { drop.classList.remove('open'); trigger.classList.remove('open'); return; }
        mode = chosen;
        localStorage.setItem(LS_KEY, mode);
        document.getElementById('cvLabel').textContent = mode;
        document.getElementById('cvSym').textContent = mode==='USD'?'$':'৳';
        wrap.querySelectorAll('.cv-opt').forEach(b => b.classList.toggle('selected', b.dataset.cv===mode));
        if (mode==='USD') applyUSD(); else restoreBDT();
        drop.classList.remove('open');
        trigger.classList.remove('open');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildWidget();
    fetchRate().then(() => {
      if (mode==='USD') setTimeout(applyUSD, 500);
    });
  });
})();
