/* ============================================================
   VEZI — логіка сайту
   1. Меню
   2. Калькулятор переїзду (обʼєм, поверхи, відстань, послуги)
   3. Тарифи, повʼязані з калькулятором
   4. Заявка з перевіркою полів
   Реагує на подію langchange з ../../assets/js/i18n.js
   ============================================================ */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ua'; }
  function u(key) {
    var t = (window.I18N && window.I18N[lang()] && window.I18N[lang()].u) || {};
    return t[key];
  }
  function fill(tpl, map) {
    return String(tpl || '').replace(/\{(\w+)\}/g, function (_, k) { return map[k] !== undefined ? map[k] : ''; });
  }

  /* --- Тарифікація. Гривні й долари задані окремо. --- */
  var MONEY = {
    ua: {
      cur: '₴', before: false, locale: 'uk-UA',
      min: 1800, perM3: 260, perKm: 22, packing: 55, assembly: 75, loader: 450,
      valMin: 20000, valMax: 600000, valStep: 10000, valDefault: 150000, maxCover: 1000000
    },
    en: {
      cur: '$', before: true, locale: 'en-US',
      min: 60, perM3: 7.5, perKm: 0.7, packing: 1.6, assembly: 2.2, loader: 14,
      valMin: 500, valMax: 20000, valStep: 500, valDefault: 5000, maxCover: 35000
    }
  };

  var ROOM_VOL  = { 1: 12, 2: 20, 3: 30, 4: 42 };
  var TYPE_MULT = { flat: 1, house: 1.1, office: 1.15 };
  var FREE_KM   = 20;
  var INS_RATE  = 0.015;
  /* надбавка за кожен поверх без ліфта, у частках від перевезення */
  var FLOOR_RATE = 0.06;
  var FLOOR_CAP  = 0.36;

  /* що входить у кожен тариф */
  var TARIFF = {
    econom:   { packing: false, assembly: false, insurance: false },
    standard: { packing: true,  assembly: true,  insurance: false },
    full:     { packing: true,  assembly: true,  insurance: true  }
  };

  var S = {
    ptype: 'flat', rooms: 2, vol: 20,
    floorFrom: 3, liftFrom: true,
    floorTo: 5, liftTo: false,
    km: 15,
    svc: [], value: 150000, extra: 0,
    tariff: 'standard',
    volTouched: false                     // чи рухав користувач повзунок обʼєму сам
  };

  function money(n) {
    var m = MONEY[lang()];
    var v = Math.round(n);
    var s = v.toLocaleString(m.locale).replace(/[\s  ]/g, ' ');
    return m.before ? m.cur + s : s + ' ' + m.cur;
  }
  /* ставка за одиницю: до 10 показуємо з десятими, далі округлюємо */
  function rate(n) {
    var m = MONEY[lang()];
    if (n >= 10) return money(n);
    var s = (Math.round(n * 10) / 10).toLocaleString(m.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return m.before ? m.cur + s : s + ' ' + m.cur;
  }

  function plural(n, k1, k2, k5) {
    if (lang() === 'en') return n + ' ' + u(n === 1 ? k1 : k5);
    var m100 = n % 100, m10 = n % 10;
    if (m100 >= 11 && m100 <= 14) return n + ' ' + u(k5);
    if (m10 === 1) return n + ' ' + u(k1);
    if (m10 >= 2 && m10 <= 4) return n + ' ' + u(k2);
    return n + ' ' + u(k5);
  }

  /* ==========================================================
     1. Меню
     ========================================================== */
  var nav = $('#nav'), navToggle = $('#navToggle');
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ==========================================================
     2. Розрахунок
     ========================================================== */

  /* поверхи без ліфта: перший поверх надбавки не дає */
  function floorPenalty(floor, hasLift) {
    if (hasLift) return 0;
    return Math.min(Math.max(floor - 1, 0) * FLOOR_RATE, FLOOR_CAP);
  }

  function calc(tariffKey) {
    var m = MONEY[lang()];
    var t = TARIFF[tariffKey || S.tariff];

    var move = Math.max(m.min, S.vol * m.perM3 * TYPE_MULT[S.ptype]);
    var floorPct = floorPenalty(S.floorFrom, S.liftFrom) + floorPenalty(S.floorTo, S.liftTo);
    var floors = move * floorPct;
    var km = Math.max(0, S.km - FREE_KM) * m.perKm;

    /* послуги: галочки в калькуляторі або те, що входить у тариф */
    var wantPacking   = t.packing   || S.svc.indexOf('packing') > -1;
    var wantAssembly  = t.assembly  || S.svc.indexOf('assembly') > -1;
    var wantInsurance = t.insurance || S.svc.indexOf('insurance') > -1;

    var svc = 0;
    if (wantPacking)  svc += S.vol * m.packing;
    if (wantAssembly) svc += S.vol * m.assembly;
    svc += S.extra * m.loader;

    var ins = wantInsurance ? S.value * INS_RATE : 0;

    var crew = 2 + Math.ceil(S.vol / 15) + S.extra;
    var hours = 2 + S.vol / 7 + floorPct * 6 + (wantPacking ? S.vol / 12 : 0);

    return {
      move: move, floors: floors, km: km, svc: svc, ins: ins,
      total: move + floors + km + svc + ins,
      crew: crew,
      hours: Math.max(2, Math.round(hours)),
      truck: S.vol <= 12 ? u('truckVan') : S.vol <= 22 ? u('truckMid') : S.vol <= 40 ? u('truckBig') : u('truckTwo'),
      packing: wantPacking, assembly: wantAssembly, insurance: wantInsurance
    };
  }

  /* ==========================================================
     Читання форми
     ========================================================== */
  var form = $('#calcForm');

  function readForm() {
    if (!form) return;
    var pt = $('input[name="ptype"]:checked');
    var rm = $('input[name="rooms"]:checked');
    S.ptype = pt ? pt.value : 'flat';
    S.rooms = rm ? Number(rm.value) : 2;
    S.vol   = Number($('#vol').value);
    S.km    = Number($('#km').value);
    S.value = Number($('#val').value);
    S.svc   = $$('input[name="svc"]:checked').map(function (i) { return i.value; });
    S.liftFrom = $('#liftFrom').checked;
    S.liftTo   = $('#liftTo').checked;
  }

  /* зміна кількості кімнат підставляє типовий обʼєм,
     доки користувач не почав рухати повзунок сам */
  $$('input[name="rooms"]').forEach(function (r) {
    r.addEventListener('change', function () {
      S.rooms = Number(r.value);
      if (!S.volTouched) {
        S.vol = ROOM_VOL[S.rooms];
        $('#vol').value = S.vol;
      }
      renderAll();
    });
  });
  var volInput = $('#vol');
  if (volInput) volInput.addEventListener('input', function () { S.volTouched = true; });

  /* лічильники: поверхи та додаткові вантажники */
  $$('.stepper button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.dataset.target, delta = Number(btn.dataset.step);
      var map = { floorFrom: [1, 30], floorTo: [1, 30], extra: [0, 6] };
      var range = map[target]; if (!range) return;
      var key = target === 'extra' ? 'extra' : target;
      var next = Math.min(range[1], Math.max(range[0], S[key] + delta));
      S[key] = next;
      renderAll();
    });
  });

  if (form) {
    form.addEventListener('input',  function () { readForm(); renderAll(); });
    form.addEventListener('change', function () { readForm(); renderAll(); });
  }

  /* ==========================================================
     3. Тарифи
     ========================================================== */
  $$('.tar').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.tar').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      S.tariff = btn.dataset.tar;
      renderAll();
    });
  });

  function tariffName(k) {
    return { econom: u('tarEconom'), standard: u('tarStandard'), full: u('tarFull') }[k];
  }

  /* ==========================================================
     Відмальовка
     ========================================================== */
  function renderCalc() {
    if (!form) return;
    var m = MONEY[lang()];

    /* Межі повзунка оцінки залежать від валюти. Це має відбутись
       ДО розрахунку: інакше після зміни мови страховка порахується
       за старою сумою і підсумок розійдеться з тарифами. */
    var val = $('#val');
    if (Number(val.min) !== m.valMin) {
      val.min = m.valMin; val.max = m.valMax; val.step = m.valStep;
      if (S.value < m.valMin || S.value > m.valMax) { S.value = m.valDefault; val.value = S.value; }
      $('#valMin').textContent = money(m.valMin);
      $('#valMax').textContent = money(m.valMax);
    }

    var r = calc();

    $('#volOut').textContent = S.vol + ' ' + u('m3');
    $('#kmOut').textContent  = S.km + ' ' + u('km');
    $('#valOut').textContent = money(S.value);
    $('#floorFrom').textContent = S.floorFrom;
    $('#floorTo').textContent   = S.floorTo;
    $('#extra').textContent     = S.extra;
    $('#insField').hidden = !r.insurance;

    /* ціни послуг у підписах: дрібні ставки показуємо з копійками,
       інакше $1.6 перетворюється на «$2» і не збігається з розрахунком */
    $('#pPacking').textContent  = '+' + rate(m.packing) + '/' + u('m3');
    $('#pAssembly').textContent = '+' + rate(m.assembly) + '/' + u('m3');
    $('#svcPacking').textContent  = u('fromWord') + ' ' + rate(m.packing) + '/' + u('m3');
    $('#svcAssembly').textContent = u('fromWord') + ' ' + rate(m.assembly) + '/' + u('m3');
    $('#svcLoader').textContent   = '+' + money(m.loader);

    /* підсумок */
    $('#sum').textContent = money(r.total);
    $('#sumHint').textContent = fill(u('sumHint'), { tar: tariffName(S.tariff), vol: S.vol, km: S.km });
    $('#rigTruck').textContent = r.truck;
    $('#rigCrew').textContent  = r.crew;
    $('#rigTime').textContent  = r.hours;

    $('#rowMove').textContent  = money(r.move);
    $('#rowFloor').textContent = r.floors > 0 ? '+' + money(r.floors) : u('none');
    $('#rowKm').textContent    = r.km > 0 ? '+' + money(r.km) : u('freeKm');
    $('#rowSvc').textContent   = r.svc > 0 ? '+' + money(r.svc) : u('none');
    $('#rowIns').textContent   = r.ins > 0 ? '+' + money(r.ins) : u('none');

    /* тарифи рахуються з тими самими параметрами */
    $('#tarEconom').textContent   = money(calc('econom').total);
    $('#tarStandard').textContent = money(calc('standard').total);
    $('#tarFull').textContent     = money(calc('full').total);

    /* чек у блоці заявки */
    $('#oType').textContent  = { flat: u('typeFlat'), house: u('typeHouse'), office: u('typeOffice') }[S.ptype];
    $('#oVol').textContent   = S.vol + ' ' + u('m3');
    $('#oTar').textContent   = tariffName(S.tariff);
    $('#oRig').textContent   = plural(r.crew, 'person1', 'person2', 'person5') + ' · ' + plural(r.hours, 'hour1', 'hour2', 'hour5');
    $('#oKm').textContent    = S.km + ' ' + u('km');
    $('#oTotal').textContent = money(r.total);
  }

  /* ==========================================================
     4. Заявка
     ========================================================== */
  var orderForm = $('#orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#oName'), phone = $('#oPhone'), date = $('#oDate');
      var bad = null;
      if (!name.value.trim())  bad = { el: name,  msg: u('errName') };
      else if (phone.value.replace(/\D/g, '').length < 9) bad = { el: phone, msg: u('errPhone') };
      else if (!date.value)    bad = { el: date,  msg: u('errDate') };

      if (bad) { toast(bad.msg); bad.el.focus(); return; }
      toast(u('okSent'));
      orderForm.reset();
    });
  }

  /* ==========================================================
     Сповіщення
     ========================================================== */
  var toastTimer;
  function toast(msg) {
    var el = $('#toast'); if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 3600);
  }

  /* ==========================================================
     Старт
     ========================================================== */
  function renderAll() { renderCalc(); }

  function boot() {
    readForm();
    var pressed = $('.tar[aria-pressed="true"]');
    if (pressed) S.tariff = pressed.dataset.tar;
    renderAll();
  }

  document.addEventListener('langchange', boot);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
