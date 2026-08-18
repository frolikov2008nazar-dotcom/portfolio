/* ============================================================
   OSNOVA — логіка сайту
   1. Мобільне меню
   2. Порівняння «до / після»
   3. Калькулятор кошторису
   4. Формування повідомлення для месенджерів
   Реагує на подію langchange з ../../assets/js/i18n.js
   ============================================================ */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* --- поточна мова та доступ до службових рядків --- */
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ua'; }
  function u(key) {
    var table = (window.I18N && window.I18N[lang()] && window.I18N[lang()].u) || {};
    return table[key];
  }

  /* --- Тарифи. Ціни в гривнях та доларах задані окремо, а не конвертуються, --- */
  /* --- щоб у кожній валюті були охайні «маркетингові» числа.               --- */
  var MONEY = {
    ua: { cur: '₴', before: false, locale: 'uk-UA', basic: 4500, comfort: 7200, premium: 11500, design: 450 },
    en: { cur: '$', before: true,  locale: 'en-US', basic: 110,  comfort: 175,  premium: 280,   design: 11  }
  };
  var TYPE_MULT = { flat: 1, new: 0.92, house: 1.12 };
  var OPT_PCT   = { demolition: 0.08, engineering: 0.15, furnishing: 0.10 };
  var PKG_TIME  = { basic: 0.8, comfort: 1, premium: 1.25 };

  function money(n) {
    var m = MONEY[lang()];
    var s = Math.round(n).toLocaleString(m.locale).replace(/[   ]/g, ' ');
    return m.before ? m.cur + s : s + ' ' + m.cur;
  }

  function weeksWord(n) {
    if (lang() === 'en') return n + ' ' + u('week5');
    var mod100 = n % 100, mod10 = n % 10;
    if (mod100 >= 11 && mod100 <= 14) return n + ' ' + u('week5');
    if (mod10 === 1) return n + ' ' + u('week1');
    if (mod10 >= 2 && mod10 <= 4) return n + ' ' + u('week2');
    return n + ' ' + u('week5');
  }

  /* ==========================================================
     1. Мобільне меню
     ========================================================== */
  var nav = $('#nav'), navToggle = $('#navToggle');
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ==========================================================
     2. Порівняння «до / після»
     ========================================================== */
  var ba = $('#ba');
  var caseIndex = 0;

  function setPos(pct) {
    pct = Math.max(0, Math.min(100, pct));
    ba.style.setProperty('--pos', pct + '%');
    ba.setAttribute('aria-valuenow', Math.round(pct));
  }

  function fromPointer(clientX) {
    var r = ba.getBoundingClientRect();
    setPos(((clientX - r.left) / r.width) * 100);
  }

  function renderCase() {
    $('#baBefore').src = 'img/before-' + (caseIndex + 1) + '.jpg';
    $('#baAfter').src  = 'img/after-'  + (caseIndex + 1) + '.jpg';
    var area = u('caseArea'), pkg = u('casePkg'), term = u('caseTerm'), year = u('caseYear');
    if (area) $('#mArea').textContent = area[caseIndex];
    if (pkg)  $('#mPkg').textContent  = pkg[caseIndex];
    if (term) $('#mTerm').textContent = term[caseIndex];
    if (year) $('#mYear').textContent = year[caseIndex];
    setPos(50);
  }

  if (ba) {
    var dragging = false;
    ba.addEventListener('pointerdown', function (e) {
      dragging = true; ba.setPointerCapture(e.pointerId); fromPointer(e.clientX);
    });
    ba.addEventListener('pointermove', function (e) { if (dragging) fromPointer(e.clientX); });
    ba.addEventListener('pointerup',     function () { dragging = false; });
    ba.addEventListener('pointercancel', function () { dragging = false; });

    ba.addEventListener('keydown', function (e) {
      var now = parseFloat(ba.getAttribute('aria-valuenow')) || 50;
      if (e.key === 'ArrowLeft')  { setPos(now - 4); e.preventDefault(); }
      if (e.key === 'ArrowRight') { setPos(now + 4); e.preventDefault(); }
      if (e.key === 'Home')       { setPos(0);  e.preventDefault(); }
      if (e.key === 'End')        { setPos(100); e.preventDefault(); }
    });

    $$('.ba-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        $$('.ba-tab').forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
        tab.setAttribute('aria-selected', 'true');
        caseIndex = Number(tab.dataset.case);
        renderCase();
      });
    });
  }

  /* ==========================================================
     2b. Етапи: звʼязка шкали строків і рядків
     ========================================================== */
  (function stagesLink() {
    var segs  = $$('.tl__seg');
    var steps = $$('.step');
    if (!segs.length || !steps.length) return;

    function highlight(i) {
      segs.forEach(function (s, n)  { s.classList.toggle('is-active', n === i); });
      steps.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
    }
    function clear() {
      segs.forEach(function (s)  { s.classList.remove('is-active'); });
      steps.forEach(function (s) { s.classList.remove('is-active'); });
    }

    segs.forEach(function (seg, i) {
      seg.addEventListener('mouseenter', function () { highlight(i); });
      seg.addEventListener('focus',      function () { highlight(i); });
      seg.addEventListener('blur',  clear);
      seg.addEventListener('click', function () {
        steps[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
        highlight(i);
      });
    });

    steps.forEach(function (step, i) {
      step.addEventListener('mouseenter', function () { highlight(i); });
    });

    var wrapEl = $('#stages');
    if (wrapEl) wrapEl.addEventListener('mouseleave', clear);
  })();

  /* ==========================================================
     3. Калькулятор
     ========================================================== */
  var form = $('#calcForm');

  function readState() {
    var opts = $$('input[name="opt"]:checked').map(function (i) { return i.value; });
    return {
      area:  Number($('#area').value),
      type:  ($('input[name="ptype"]:checked') || {}).value || 'flat',
      pkg:   ($('input[name="pkg"]:checked')   || {}).value || 'comfort',
      opts:  opts
    };
  }

  function compute(s) {
    var m = MONEY[lang()];
    var rate = m[s.pkg];
    var pct = s.opts.reduce(function (acc, o) { return acc + (OPT_PCT[o] || 0); }, 0);
    var base = s.area * rate * TYPE_MULT[s.type] * (1 + pct);
    var design = s.opts.indexOf('design') > -1 ? s.area * m.design : 0;
    var total = base + design;

    var weeks = Math.round((4 + s.area * 0.115) * PKG_TIME[s.pkg]);
    if (s.opts.indexOf('engineering') > -1) weeks += 1;
    if (s.opts.indexOf('furnishing')  > -1) weeks += 1;
    weeks = Math.max(3, Math.min(52, weeks));

    return {
      total: total,
      low:  total * 0.93,
      high: total * 1.07,
      perM2: s.area > 0 ? total / s.area : 0,
      work: total * 0.55,
      mat:  total * 0.45,
      weeks: weeks
    };
  }

  function renderCalc() {
    if (!form) return;
    var s = readState();
    var r = compute(s);
    var m = MONEY[lang()];

    $('#areaOut').textContent = s.area + ' ' + u('m2');
    $('#total').textContent   = money(r.total);
    $('#range').textContent   = u('from') + ' ' + money(r.low) + ' ' + u('to') + ' ' + money(r.high);
    $('#perM2').textContent   = money(r.perM2);
    $('#rowWork').textContent = money(r.work);
    $('#rowMat').textContent  = money(r.mat);
    $('#rowTerm').textContent = weeksWord(r.weeks);

    // ціни в картках пакетів і підпис до дизайн-проєкту
    $$('[data-price]').forEach(function (el) { el.textContent = money(m[el.dataset.price]).replace(m.cur, '').trim(); });
    var od = $('#optDesign');
    if (od) od.textContent = '+' + Math.round(m.design) + ' ' + u('designUnit');

    buildMessage(s, r);
  }

  if (form) {
    form.addEventListener('input', renderCalc);
    form.addEventListener('change', renderCalc);
  }

  // кнопки «Розрахувати» в картках пакетів обирають відповідний пакет
  $$('[data-pkg]').forEach(function (link) {
    link.addEventListener('click', function () {
      var radio = $('input[name="pkg"][value="' + link.dataset.pkg + '"]');
      if (radio) { radio.checked = true; renderCalc(); }
    });
  });

  /* ==========================================================
     4. Повідомлення для месенджерів
     ========================================================== */
  var CONTACT = {
    telegram:  'https://t.me/osnova_demo',
    viber:     'viber://chat?number=%2B380440000000',
    whatsapp:  'https://wa.me/380440000000',
    messenger: 'https://m.me/osnova.demo'
  };

  function buildMessage(s, r) {
    var typeName = { flat: u('typeFlat'), new: u('typeNew'), house: u('typeHouse') }[s.type];
    var dict = window.I18N[lang()].calc;
    var pkgName = { basic: dict.p1, comfort: dict.p2, premium: dict.p3 }[s.pkg];

    var optNames = s.opts.map(function (o) {
      return u('opt' + o.charAt(0).toUpperCase() + o.slice(1));
    }).filter(Boolean);

    var lines = [
      u('msgHead'),
      '',
      u('msgArea')  + ': ' + s.area + ' ' + u('m2'),
      u('msgType')  + ': ' + typeName,
      u('msgPkg')   + ': ' + pkgName
    ];
    if (optNames.length) lines.push(u('msgOpts') + ': ' + optNames.join(', '));
    lines.push(u('msgTotal') + ': ' + money(r.total).replace(/ /g, ' '));
    lines.push(u('msgTerm')  + ': ' + weeksWord(r.weeks));

    var text = lines.join('\n');
    var enc = encodeURIComponent(text);

    var set = function (id, base, sep) {
      var el = $(id);
      if (el) el.href = base + sep + 'text=' + enc;
    };
    set('#lnkTelegram',  CONTACT.telegram,  '?');
    set('#lnkWhatsApp',  CONTACT.whatsapp,  '?');
    set('#lnkMessenger', CONTACT.messenger, '?');
    var viber = $('#lnkViber');
    if (viber) viber.href = CONTACT.viber;

    var prev = $('#msgPreview');
    if (prev) prev.textContent = u('previewOn') + ' ' + money(r.total).replace(/ /g, ' ') + ' · ' + weeksWord(r.weeks);
  }

  /* «Надіслати розрахунок» веде до блока месенджерів */
  var sendBtn = $('#calcSend');
  if (sendBtn) {
    sendBtn.addEventListener('click', function () {
      var t = $('#lnkTelegram');
      if (t) setTimeout(function () { t.focus(); }, 600);
    });
  }

  /* ==========================================================
     Старт і реакція на зміну мови
     ========================================================== */
  function boot() { renderCase(); renderCalc(); }

  document.addEventListener('langchange', boot);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
