/* nadlanidit.co.il - accessibility widget (self contained), by Sapir Art */
(function () {
  if (window.__saA11y) return; window.__saA11y = true;
  var KEY = 'sa-a11y', de = document.documentElement, state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var STATEMENT_URL = window.SA_A11Y_STATEMENT || 'accessibility.html';

  var css = ''
    + '#saa-btn{position:fixed;right:16px;bottom:22px;z-index:2147483000;width:54px;height:54px;border-radius:50%;border:2px solid #fff;background:#1a1a5e;color:#fff;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.28);display:grid;place-items:center;padding:0}'
    + '#saa-btn svg{width:32px;height:32px;fill:currentColor}'
    + '#saa-box{position:fixed;right:16px;bottom:86px;z-index:2147483001;width:min(330px,calc(100vw - 32px));max-height:min(560px,calc(100vh - 190px));overflow:auto;background:#fff;color:#14213d;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.3);direction:rtl;text-align:right;font-family:Arial,Helvetica,sans-serif;padding:16px;display:none}'
    + '#saa-box.open{display:block}'
    + '#saa-btn,#saa-box,#saa-box *{box-sizing:border-box}#saa-box button{text-decoration:none!important}'
    + 'html.saa-contrast body header img,html.saa-contrast body .elementor-location-header img{background:#fff!important;border-radius:8px;padding:4px}'
    + '#saa-box h2{margin:0 0 12px;font:700 20px/1.2 Arial,sans-serif;color:#14213d;display:flex;justify-content:space-between;align-items:center}'
    + '#saa-box button{font:600 14px/1.3 Arial,sans-serif;color:#14213d;background:#f2f4f8;border:2px solid transparent;border-radius:12px;cursor:pointer;padding:11px 8px;margin:0;text-transform:none;letter-spacing:0;min-height:0}'
    + '#saa-box button[aria-pressed="true"]{background:#14213d;color:#fff}'
    + '#saa-box .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '#saa-box .z{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;margin-bottom:8px}'
    + '#saa-box .z output{font:700 14px Arial;min-width:52px;text-align:center}'
    + '#saa-box .full{width:100%;margin-top:8px}'
    + '#saa-box a{display:block;text-align:center;margin-top:12px;color:#14213d;text-decoration:underline;font:600 14px Arial}'
    + '#saa-x{background:none!important;font-size:22px!important;padding:2px 8px!important}'
    + '#saa-btn:focus-visible,#saa-box :focus-visible{outline:3px solid #ffb703!important;outline-offset:2px}'
    + 'html.saa-keys :focus{outline:3px solid #ffb703!important;outline-offset:2px!important}'
    + 'html.saa-gray{filter:grayscale(1)}'
    + 'html.saa-contrast body,html.saa-contrast body *:not(img):not(video):not(svg):not(path):not(iframe){background-color:#000!important;color:#fff!important;border-color:#fff!important;text-shadow:none!important}'
    + 'html.saa-contrast body a,html.saa-contrast body a *{color:#ffe14d!important}'
    + 'html.saa-light body,html.saa-light body *:not(img):not(video):not(svg):not(path):not(iframe){background-color:#fff!important;color:#000!important;text-shadow:none!important}'
    + 'html.saa-light body a,html.saa-light body a *{color:#00308f!important}'
    + 'html.saa-links body a{text-decoration:underline!important;text-decoration-thickness:2px!important;outline:1px dashed currentColor}'
    + 'html.saa-heads body :is(h1,h2,h3,h4,h5,h6){outline:2px solid #ffb703!important;outline-offset:3px}'
    + 'html.saa-font body,html.saa-font body *:not(i):not([class*="icon"]):not([class*="fa-"]):not([class*="eicon"]){font-family:Arial,Helvetica,sans-serif!important}'
    + 'html.saa-space body :is(p,li,a,span,h1,h2,h3,h4,h5,h6,label){line-height:1.9!important;letter-spacing:.04em!important;word-spacing:.12em!important}'
    + 'html.saa-still body *,html.saa-still body *::before,html.saa-still body *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'
    + 'html.saa-still body .elementor-invisible{visibility:visible!important}'
    + 'html.saa-cursor,html.saa-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'48\' height=\'48\'%3E%3Cpath d=\'M6 3l32 22-15 2 9 15-7 4-9-16-10 11z\' fill=\'%23000\' stroke=\'%23fff\' stroke-width=\'3\'/%3E%3C/svg%3E") 6 3,auto!important}';

  var st = document.createElement('style'); st.id = 'saa-css'; st.textContent = css; document.head.appendChild(st);

  var TOGGLES = [
    ['contrast', 'ניגודיות כהה'], ['light', 'ניגודיות בהירה'],
    ['gray', 'גווני אפור'], ['links', 'הדגשת קישורים'],
    ['heads', 'הדגשת כותרות'], ['font', 'גופן קריא'],
    ['space', 'ריווח טקסט'], ['still', 'עצירת אנימציות'],
    ['cursor', 'סמן גדול'], ['keys', 'ניווט מקלדת']
  ];

  var btn = document.createElement('button');
  btn.id = 'saa-btn'; btn.type = 'button';
  btn.setAttribute('aria-label', 'תפריט נגישות');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'saa-box');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2.2"/><path d="M3.5 7.6c0-.8.8-1.3 1.5-1.1 2 .6 4.4 1 7 1s5-.4 7-1c.7-.2 1.500.3 1.500 1.1 0 .6-.4 1-1 1.2-1.4.4-3 .700-4.600.9v3.400l1.800 7.500c.200.800-.300 1.500-1 1.700-.700.200-1.400-.300-1.600-1L12.500 15h-1l-1.600 6.300c-.2.700-.9 1.200-1.600 1-.7-.2-1.2-.9-1-1.700l1.8-7.500V9.700c-1.6-.2-3.200-.5-4.600-.9-.6-.2-1-.6-1-1.200z"/></svg>';

  var box = document.createElement('div');
  box.id = 'saa-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'הגדרות נגישות');
  var html = '<h2><span>נגישות</span><button type="button" id="saa-x" aria-label="סגירה">×</button></h2>'
    + '<div class="z"><button type="button" data-z="-1">הקטנת טקסט</button><output id="saa-zv" aria-live="polite">100%</output><button type="button" data-z="1">הגדלת טקסט</button></div><div class="g">';
  TOGGLES.forEach(function (t) { html += '<button type="button" data-t="' + t[0] + '" aria-pressed="false">' + t[1] + '</button>'; });
  html += '</div><button type="button" class="full" id="saa-reset">איפוס הגדרות</button>';
  if (STATEMENT_URL) html += '<a href="' + STATEMENT_URL + '">הצהרת נגישות</a>';
  box.innerHTML = html;

  /* text size: scale every text element from its original size */
  function zoomText(level) {
    var els = document.querySelectorAll('body p,body li,body a,body span,body h1,body h2,body h3,body h4,body h5,body h6,body label,body input,body textarea,body button,body td,body div');
    var list = [];
    Array.prototype.forEach.call(els, function (el) {
      if (el.closest('#saa-box') || el.id === 'saa-btn') return;
      if (el.tagName === 'DIV' && !Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })) return;
      if (!el.dataset.saaFs) { if (!level) return; el.dataset.saaFs = parseFloat(getComputedStyle(el).fontSize); el.dataset.saaOld = el.style.fontSize; }
      list.push(el);
    });
    list.forEach(function (el) {
      if (level) el.style.setProperty('font-size', (el.dataset.saaFs * (1 + level * 0.12)) + 'px', 'important');
      else { el.style.fontSize = el.dataset.saaOld || ''; delete el.dataset.saaFs; delete el.dataset.saaOld; }
    });
  }
  function apply() {
    TOGGLES.forEach(function (t) {
      de.classList.toggle('saa-' + t[0], !!state[t[0]]);
      var b = box.querySelector('[data-t="' + t[0] + '"]'); if (b) b.setAttribute('aria-pressed', !!state[t[0]]);
    });
    box.querySelector('#saa-zv').textContent = (100 + (state.zoom || 0) * 12) + '%';
    if (state.still) Array.prototype.forEach.call(document.querySelectorAll('video'), function (v) { v.pause(); });
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function open(v) {
    box.classList.toggle('open', v); btn.setAttribute('aria-expanded', v);
    if (v) box.querySelector('#saa-x').focus(); else btn.focus();
  }
  btn.addEventListener('click', function () { open(!box.classList.contains('open')); });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'saa-x') return open(false);
    if (b.id === 'saa-reset') { state = {}; zoomText(0); return apply(); }
    if (b.dataset.z) { state.zoom = Math.max(0, Math.min(5, (state.zoom || 0) + Number(b.dataset.z))); zoomText(state.zoom); return apply(); }
    var k = b.dataset.t; state[k] = !state[k];
    if (k === 'contrast' && state[k]) state.light = false;
    if (k === 'light' && state[k]) state.contrast = false;
    apply();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) open(false);
    if (e.key === 'Tab') de.classList.add('saa-keys');
  });

  /* invisible fixes: names for links, labels for fields, main landmark, skip link target */
  var SITES = { 'ofergavish.co.il': 'עופר גביש', 'mor-levi.co.il': 'מור לוי צילום', 'reut-bitton.co.il': 'רעות ביטון', 'yonim.org.il': 'מור הפקות', 'intech-il.co.il': 'INTECH', 'refund4u.co.il': 'החזר 4U', 'knowbetter.co.il': 'Know Better', 'mikoom.io': 'MIKOOM', 'galittaliailuz.co.il': 'גלית טליה אילוז' };
  var PATHS = { '': 'לעמוד הבית', 'blog-1': 'לבלוג', 'blog-event-design': 'לבלוג עיצוב אירועים', 'branding': 'לעמוד מיתוג', 'analytics': 'לעמוד אנליטיקס' };
  /* image descriptions and heading levels (nothing changes visually) */
  function siteFix() {}
  function nameFromHref(h) {
    if (/wa\.me|whatsapp/i.test(h)) return 'שליחת הודעה בוואטסאפ';
    if (/^tel:/i.test(h)) return 'התקשרות בטלפון';
    if (/^mailto:/i.test(h)) return 'שליחת אימייל';
    if (/instagram/i.test(h)) return 'אינסטגרם';
    if (/facebook/i.test(h)) return 'פייסבוק';
    if (/linkedin/i.test(h)) return 'לינקדאין';
    if (/youtube/i.test(h)) return 'יוטיוב';
    if (/tiktok/i.test(h)) return 'טיקטוק';
    if (/\.(jpe?g|png|webp|gif)(\?|$)/i.test(h)) return 'הגדלת תמונה';
    try {
      var u = new URL(h, location.href), host = u.hostname.replace(/^www\./, '');
      var s = decodeURIComponent(u.pathname).replace(/\/+$/, '').split('/').pop();
      if (host !== location.hostname.replace(/^www\./, '')) return 'לאתר ' + (SITES[host] || host);
      return PATHS[s] !== undefined ? PATHS[s] : 'לעמוד ' + s.replace(/[-_]+/g, ' ');
    } catch (e) { return 'קישור'; }
  }
  /* readable colour pairs (client landing previews are left as designed) */
  function contrastFix() {}
  function firstHeading() {
    if (document.querySelector('h1,[aria-level="1"]')) return;
    var h = Array.prototype.filter.call(document.querySelectorAll('h2,h3'), function (x) { return x.offsetParent && x.textContent.trim() && !x.closest('#saa-box,header,footer,nav,#wpadminbar'); })[0];
    if (h) h.setAttribute('aria-level', '1');
  }
  function fix() {
    siteFix();
    contrastFix();
    firstHeading();
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      if ((a.textContent || '').trim() || a.getAttribute('aria-label') || a.getAttribute('title') || a.getAttribute('aria-labelledby')) return;
      var img = a.querySelector('img[alt]:not([alt=""])'); if (img) return;
      a.setAttribute('aria-label', nameFromHref(a.getAttribute('href')));
    });
    Array.prototype.forEach.call(document.querySelectorAll('input:not([type=hidden]):not([type=submit]),select,textarea'), function (f) {
      if ((f.labels && f.labels.length) || f.getAttribute('aria-label') || f.getAttribute('aria-labelledby')) return;
      var n = f.getAttribute('placeholder') || f.getAttribute('title') || ({ email: 'אימייל', tel: 'טלפון', search: 'חיפוש', checkbox: 'אישור', textarea: 'הודעה' })[f.type] || 'שדה בטופס';
      f.setAttribute('aria-label', n);
    });
    if (!document.querySelector('main,[role=main]')) {
      var m = document.querySelector('#content,.site-content,[data-elementor-type="wp-page"],[data-elementor-type="wp-post"]');
      if (m) m.setAttribute('role', 'main');
    }
  }
  function init() {
    document.body.appendChild(btn); document.body.appendChild(box);
    /* keep the widget outside body filters */
    de.appendChild(btn); de.appendChild(box);
    fix(); setTimeout(fix, 2500);
    if (state.zoom) zoomText(state.zoom);
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
