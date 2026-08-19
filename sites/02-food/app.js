/* ============================================================
   RATION — логіка сайту
   1. Меню
   2. Підбір за метою
   3. Конструктор раціону (ціна, БЖУ, приклад дня)
   4. Календар доставки
   5. Підписка та оплата
   6. Особистий кабінет і бонуси (localStorage)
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

  /* --- Тарифи. Гривні й долари задані окремо, щоб числа були охайні --- */
  var MONEY = {
    ua: { cur: '₴', before: false, locale: 'uk-UA', base: { 3: 380, 4: 460, 5: 540 }, ex: 15 },
    en: { cur: '$', before: true,  locale: 'en-US', base: { 3: 28,  4: 34,  5: 40  }, ex: 1.5 }
  };
  var DAY_OFF  = { 5: 0, 10: 0.05, 20: 0.10 };
  var PLAN_OFF = { once: 0, month: 0.08, quarter: 0.15 };
  var PLAN_BONUS = { once: 0.05, month: 0.07, quarter: 0.10 };
  var MACRO = {
    slim:    { p: .35, f: .30, c: .35 },
    balance: { p: .30, f: .30, c: .40 },
    mass:    { p: .30, f: .25, c: .45 },
    vegan:   { p: .25, f: .30, c: .45 }
  };
  /* частки калорійності за прийомами їжі: сніданок, перекус, обід, полуденок, вечеря */
  var SHARES = {
    3: [.30, 0, .40, 0, .30],
    4: [.25, .12, .35, 0, .28],
    5: [.22, .10, .30, .12, .26]
  };
  /* --- Каталог страв. Назви й склад — у словнику, тут лише дані, --- */
  /* --- однакові для всіх мов: фото, прийом їжі, тип, алергени.   --- */
  var CATALOG = [
    { id: 'oats',         img: 'dish-1',     slot: 'breakfast', diet: 'plant',   alg: ['gluten', 'nuts'],     kcal: 420 },
    { id: 'pancakes',     img: 'd-pancakes', slot: 'breakfast', diet: 'veg',     alg: ['gluten', 'lactose'],  kcal: 480 },
    { id: 'omelette',     img: 'd-omelette', slot: 'breakfast', diet: 'veg',     alg: ['lactose'],            kcal: 390 },
    { id: 'avotoast',     img: 'dish-4',     slot: 'breakfast', diet: 'veg',     alg: ['gluten'],             kcal: 440 },

    { id: 'rainbow',      img: 'dish-2',     slot: 'lunch',     diet: 'plant',   alg: [],                     kcal: 360 },
    { id: 'quinoaBowl',   img: 'd-salmon',   slot: 'lunch',     diet: 'plant',   alg: [],                     kcal: 520 },
    { id: 'salmonSteak',  img: 'd-beef',     slot: 'lunch',     diet: 'fish',    alg: ['fish'],               kcal: 610 },
    { id: 'salmonSalad',  img: 'd-turkey',   slot: 'lunch',     diet: 'fish',    alg: ['fish'],               kcal: 480 },
    { id: 'asianRice',    img: 'dish-6',     slot: 'lunch',     diet: 'plant',   alg: [],                     kcal: 540 },
    { id: 'chickenRice',  img: 'd-chicken2', slot: 'lunch',     diet: 'chicken', alg: [],                     kcal: 620 },
    { id: 'beefRice',     img: 'goal-mass',  slot: 'lunch',     diet: 'meat',    alg: [],                     kcal: 680 },
    { id: 'turkeyCous',   img: 'd-pasta',    slot: 'lunch',     diet: 'meat',    alg: ['gluten'],             kcal: 600 },

    { id: 'turkeyCutlet', img: 'd-quinoa',   slot: 'dinner',    diet: 'meat',    alg: ['gluten'],             kcal: 520 },
    { id: 'risotto',      img: 'd-tofu',     slot: 'dinner',    diet: 'veg',     alg: ['lactose'],            kcal: 490 },
    { id: 'chickpea',     img: 'dish-5',     slot: 'dinner',    diet: 'plant',   alg: [],                     kcal: 470 },
    { id: 'salmonEgg',    img: 'd-fish',     slot: 'dinner',    diet: 'fish',    alg: ['fish'],               kcal: 550 },

    { id: 'mushroom',     img: 'd-hummus',   slot: 'snack',     diet: 'plant',   alg: [],                     kcal: 260 },
    { id: 'cousPom',      img: 'd-chicken',  slot: 'snack',     diet: 'plant',   alg: ['gluten'],             kcal: 280 },
    { id: 'cornChick',    img: 'd-fruit',    slot: 'snack',     diet: 'plant',   alg: [],                     kcal: 240 }
  ];

  /* слоти дня по порядку; полуденок і перекус беруть страви з категорії snack */
  var SLOTS = ['breakfast', 'snack', 'lunch', 'afternoon', 'dinner'];
  var SLOT_CAT = { breakfast: 'breakfast', snack: 'snack', lunch: 'lunch', afternoon: 'snack', dinner: 'dinner' };
  var MEAL_SLOTS = {
    3: ['breakfast', 'lunch', 'dinner'],
    4: ['breakfast', 'snack', 'lunch', 'dinner'],
    5: ['breakfast', 'snack', 'lunch', 'afternoon', 'dinner']
  };
  /* що пропонувати першим для кожної мети */
  var GOAL_PREF = {
    slim:    ['fish', 'plant', 'chicken'],
    balance: ['chicken', 'fish', 'plant'],
    mass:    ['meat', 'chicken', 'fish'],
    vegan:   ['plant']
  };

  function dishById(id) {
    for (var i = 0; i < CATALOG.length; i++) if (CATALOG[i].id === id) return CATALOG[i];
    return null;
  }
  function dishName(id) {
    var t = (u('dishNames') || {})[id];
    return t || { n: id, m: '' };
  }
  /* страва доступна, якщо не містить жодного з виключених алергенів */
  function allowed(d) {
    for (var i = 0; i < d.alg.length; i++) if (S.ex.indexOf(d.alg[i]) > -1) return false;
    return true;
  }
  function activeSlots() { return MEAL_SLOTS[S.meals] || MEAL_SLOTS[4]; }

  function money(n) {
    var m = MONEY[lang()];
    var v = m.before ? (Math.round(n * 100) / 100) : Math.round(n);
    var s = v.toLocaleString(m.locale, m.before ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {});
    s = s.replace(/[\s  ]/g, ' ');
    return m.before ? m.cur + s : s + ' ' + m.cur;
  }

  /* українські відмінки: 1 день / 2 дні / 5 днів */
  function plural(n, k1, k2, k5) {
    if (lang() === 'en') return n + ' ' + u(n === 1 ? k1 : k5);
    var m100 = n % 100, m10 = n % 10;
    if (m100 >= 11 && m100 <= 14) return n + ' ' + u(k5);
    if (m10 === 1) return n + ' ' + u(k1);
    if (m10 >= 2 && m10 <= 4) return n + ' ' + u(k2);
    return n + ' ' + u(k5);
  }

  /* ==========================================================
     Стан
     ========================================================== */
  var STORE = 'ration-demo';
  var S = {
    goal: 'balance', meals: 4, kcal: 2000, days: 5, ex: [], start: null, slot: 'morning', plan: 'once',
    picks: {},                                   // слот дня -> id страви
    filter: { slot: 'all', diet: 'all' },
    swapTarget: null                             // слот, який зараз замінюють
  };
  var DB = { orders: [] };
  var viewMonth;

  function loadDB() {
    try { var raw = localStorage.getItem(STORE); if (raw) DB = JSON.parse(raw); } catch (e) { /* приватний режим */ }
    if (!DB || !DB.orders) DB = { orders: [] };
  }
  function saveDB() {
    try { localStorage.setItem(STORE, JSON.stringify(DB)); } catch (e) { /* квота або приватний режим */ }
  }

  /* ==========================================================
     Дати
     ========================================================== */
  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseISO(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function isSunday(d) { return d.getDay() === 0; }
  function fmtDate(d) { return d.getDate() + ' ' + u('months')[d.getMonth()]; }

  /* дати доставки: щодня, крім неділі, поки не набереться потрібна кількість */
  function deliveryDates(startISO, count) {
    if (!startISO) return [];
    var out = [], d = parseISO(startISO), guard = 0;
    while (out.length < count && guard++ < 200) {
      if (!isSunday(d)) out.push(iso(d));
      d = addDays(d, 1);
    }
    return out;
  }

  /* ==========================================================
     Розрахунок
     ========================================================== */
  function calc() {
    var m = MONEY[lang()];
    var kcalFactor = 0.8 + (S.kcal - 1200) / 1800 * 0.5;      // 1200 -> 0.80, 3000 -> 1.30
    var perDay = m.base[S.meals] * kcalFactor + S.ex.length * m.ex;
    var subtotal = perDay * S.days;
    var afterDays = subtotal * (1 - DAY_OFF[S.days]);
    var total = afterDays * (1 - PLAN_OFF[S.plan]);
    var pct = Math.max(PLAN_BONUS[S.plan], tierPct());
    return {
      perDay: total / S.days,
      subtotal: subtotal,
      lengthSave: subtotal - afterDays,
      afterDays: afterDays,
      total: total,
      bonus: total * pct,
      bonusPct: pct
    };
  }

  function macros() {
    var mx = MACRO[S.goal] || MACRO.balance;
    return {
      kcal: S.kcal,
      p: Math.round(S.kcal * mx.p / 4),
      f: Math.round(S.kcal * mx.f / 9),
      c: Math.round(S.kcal * mx.c / 4)
    };
  }

  function tier() { var n = DB.orders.length; return n >= 6 ? 3 : n >= 3 ? 2 : 1; }
  function tierPct() { return [0.05, 0.07, 0.10][tier() - 1]; }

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
     2. Підбір за метою
     ========================================================== */
  $$('.goal').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.goal').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      S.goal = btn.dataset.goal;
      S.kcal = Number(btn.dataset.kcal);
      var slider = $('#kcal');
      if (slider) slider.value = S.kcal;
      renderAll();
    });
  });

  /* ==========================================================
     3. Конструктор
     ========================================================== */
  var form = $('#builderForm');
  function readForm() {
    if (!form) return;
    var meals = $('input[name="meals"]:checked');
    var days  = $('input[name="days"]:checked');
    S.meals = meals ? Number(meals.value) : 4;
    S.days  = days ? Number(days.value) : 5;
    S.kcal  = Number($('#kcal').value);
    S.ex    = $$('input[name="ex"]:checked').map(function (i) { return i.value; });
  }
  if (form) {
    form.addEventListener('input',  function () { readForm(); renderAll(); });
    form.addEventListener('change', function () { readForm(); renderAll(); });
  }

  /* ==========================================================
     3b. Вибір страв: приклад дня + каталог
     ========================================================== */

  /* заповнити порожні слоти й прибрати страви, що суперечать обмеженням */
  function ensurePicks() {
    var slots = activeSlots();
    // прибрати страви зі слотів, яких більше немає
    Object.keys(S.picks).forEach(function (sl) {
      if (slots.indexOf(sl) === -1) delete S.picks[sl];
    });
    slots.forEach(function (sl) {
      var cur = S.picks[sl] ? dishById(S.picks[sl]) : null;
      if (cur && allowed(cur)) return;
      var pool = CATALOG.filter(function (d) { return d.slot === SLOT_CAT[sl] && allowed(d); });
      // не повторювати страву, вже обрану в іншому слоті
      var used = Object.keys(S.picks).map(function (k) { return S.picks[k]; });
      var free = pool.filter(function (d) { return used.indexOf(d.id) === -1; });
      var chosen = (free[0] || pool[0]);
      if (chosen) S.picks[sl] = chosen.id; else delete S.picks[sl];
    });
  }

  function autoPick() {
    S.picks = {};
    var prefs = GOAL_PREF[S.goal] || [];
    activeSlots().forEach(function (sl) {
      var pool = CATALOG.filter(function (d) { return d.slot === SLOT_CAT[sl] && allowed(d); });
      var used = Object.keys(S.picks).map(function (k) { return S.picks[k]; });
      pool = pool.filter(function (d) { return used.indexOf(d.id) === -1; });
      var best = null;
      for (var i = 0; i < prefs.length && !best; i++) {
        best = pool.filter(function (d) { return d.diet === prefs[i]; })[0];
      }
      if (!best) best = pool[0];
      if (best) S.picks[sl] = best.id;
    });
    ensurePicks();
  }

  function renderSample() {
    var box = $('#daySample'); if (!box) return;
    var slotNames = u('slotNames') || {};
    var shares = SHARES[S.meals];
    box.innerHTML = '';

    activeSlots().forEach(function (sl) {
      var share = shares[SLOTS.indexOf(sl)];
      var id = S.picks[sl]; if (!id) return;
      var d = dishById(id); if (!d) return;
      var txt = dishName(id);

      var el = document.createElement('div');
      el.className = 'dish';
      el.innerHTML =
        '<img src="img/' + d.img + '.jpg" alt="" loading="lazy">' +
        '<span class="dish__b">' +
          '<span class="dish__slot"></span>' +
          '<span class="dish__n"></span>' +
          '<span class="dish__m"></span>' +
        '</span>' +
        '<span class="dish__kcal"></span>' +
        '<button class="dish__swap" type="button"></button>';
      $('.dish__slot', el).textContent = slotNames[sl] || sl;
      $('.dish__n', el).textContent = txt.n;
      $('.dish__m', el).textContent = txt.m;
      $('.dish__kcal', el).textContent = Math.round(S.kcal * share) + ' ' + u('kcal');

      var swap = $('.dish__swap', el);
      swap.textContent = u('swap');
      swap.addEventListener('click', function () {
        S.swapTarget = sl;
        S.filter.slot = SLOT_CAT[sl];
        var r = $('#fSlot input[value="' + SLOT_CAT[sl] + '"]');
        if (r) r.checked = true;
        renderCatalog();
        var m = $('#menu'); if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      box.appendChild(el);
    });
  }

  function renderCatalog() {
    var grid = $('#menuGrid'); if (!grid) return;
    var names = u('dishNames') || {}, dietNames = u('dietNames') || {}, algNames = u('algNames') || {};
    var slotNames = u('slotNames') || {};
    var picked = Object.keys(S.picks).map(function (k) { return S.picks[k]; });

    var visible = CATALOG.filter(function (d) {
      if (!allowed(d)) return false;
      if (S.filter.slot !== 'all' && d.slot !== S.filter.slot) return false;
      if (S.filter.diet !== 'all') {
        // «без мʼяса» охоплює і веганські, і вегетаріанські страви
        if (S.filter.diet === 'plant') { if (d.diet !== 'plant' && d.diet !== 'veg') return false; }
        else if (d.diet !== S.filter.diet) return false;
      }
      return true;
    });
    var hidden = CATALOG.filter(function (d) { return !allowed(d); }).length;

    grid.innerHTML = '';
    visible.forEach(function (d) {
      var txt = names[d.id] || { n: d.id, m: '' };
      var isPicked = picked.indexOf(d.id) > -1;

      var card = document.createElement('article');
      card.className = 'dcard';
      card.setAttribute('data-picked', String(isPicked));
      card.innerHTML =
        '<div class="dcard__img"><img loading="lazy" alt=""><span class="dcard__slot"></span></div>' +
        '<div class="dcard__body">' +
          '<h3 class="dcard__n"></h3>' +
          '<p class="dcard__m"></p>' +
          '<div class="dcard__tags"></div>' +
          '<div class="dcard__kcal"></div>' +
        '</div>' +
        '<button class="dcard__btn" type="button"></button>';

      var img = $('img', card);
      img.src = 'img/' + d.img + '.jpg';
      img.alt = txt.n;
      $('.dcard__slot', card).textContent = slotNames[d.slot] || d.slot;
      $('.dcard__n', card).textContent = txt.n;
      $('.dcard__m', card).textContent = txt.m;

      var tags = $('.dcard__tags', card);
      var dietTag = document.createElement('span');
      dietTag.className = 'tag tag--diet';
      dietTag.style.setProperty('--c', {
        meat: 'var(--orange)', chicken: 'var(--orange)', fish: 'var(--blue)',
        plant: 'var(--lime-dk)', veg: 'var(--lime-dk)'
      }[d.diet] || 'var(--orange)');
      dietTag.textContent = dietNames[d.diet] || d.diet;
      tags.appendChild(dietTag);
      d.alg.forEach(function (a) {
        var t = document.createElement('span');
        t.className = 'tag tag--alg';
        t.textContent = algNames[a] || a;
        tags.appendChild(t);
      });

      // прийом їжі вже написаний на фото — тут лише калорійність порції
      var kc = $('.dcard__kcal', card);
      kc.innerHTML = '';
      kc.appendChild(document.createTextNode(d.kcal + ' ' + u('kcal') + ' '));
      var per = document.createElement('span');
      per.textContent = '· ' + u('basePortion');
      kc.appendChild(per);

      var btn = $('.dcard__btn', card);
      btn.textContent = isPicked ? u('btnPicked') : u('btnAdd');
      btn.addEventListener('click', function () { addDish(d.id); });

      grid.appendChild(card);
    });

    $('#menuEmpty').hidden = visible.length > 0;

    var note = $('#menuNote');
    if (note) {
      note.textContent = fill(u('menuShown'), { n: visible.length, t: CATALOG.length })
        + (hidden ? fill(u('menuHidden'), { n: hidden }) : '');
    }
  }

  function addDish(id) {
    var d = dishById(id); if (!d) return;
    var target = S.swapTarget;
    if (!target || SLOT_CAT[target] !== d.slot) {
      // перший активний слот цієї категорії
      target = activeSlots().filter(function (sl) { return SLOT_CAT[sl] === d.slot; })[0];
    }
    if (!target) return;
    S.picks[target] = id;
    S.swapTarget = null;
    renderAll();
    toast(fill(u('toastAdded'), { n: dishName(id).n }));
  }

  $$('#fSlot input').forEach(function (r) {
    r.addEventListener('change', function () { S.filter.slot = r.value; S.swapTarget = null; renderCatalog(); });
  });
  $$('#fDiet input').forEach(function (r) {
    r.addEventListener('change', function () { S.filter.diet = r.value; renderCatalog(); });
  });
  var autoBtn = $('#autoPick');
  if (autoBtn) {
    autoBtn.addEventListener('click', function () {
      autoPick(); renderAll(); toast(u('toastAuto'));
    });
  }

  function renderBuilder() {
    if (!form) return;
    var c = calc(), mac = macros();

    $('#kcalOut').textContent = S.kcal + ' ' + u('kcal');
    $('#sumTotal').textContent = money(c.total);
    $('#sumPer').textContent = money(c.perDay) + ' ' + u('perDay') + ' · ' + plural(S.days, 'day1', 'day2', 'day5');

    $('#mKcal').textContent = mac.kcal;
    $('#mProt').textContent = mac.p;
    $('#mFat').textContent  = mac.f;
    $('#mCarb').textContent = mac.c;

    $('#rMeals').textContent = S.meals;
    $('#rEx').textContent = S.ex.length
      ? S.ex.map(function (e) { return u('ex' + e.charAt(0).toUpperCase() + e.slice(1)); }).join(', ')
      : u('noneEx');
    $('#rSave').textContent = c.lengthSave > 0 ? '−' + money(c.lengthSave) : money(0);

    renderSample();
  }

  /* ==========================================================
     4. Календар
     ========================================================== */
  function renderCalendar() {
    var grid = $('#calGrid'); if (!grid) return;
    var t = today(), min = addDays(t, 1);
    var delivered = deliveryDates(S.start, S.days);

    $('#calMonth').textContent = u('monthsNom')[viewMonth.getMonth()] + ' ' + viewMonth.getFullYear();
    $('#calPrev').disabled = viewMonth.getFullYear() === t.getFullYear() && viewMonth.getMonth() === t.getMonth();

    grid.innerHTML = '';
    u('dow').forEach(function (d) {
      var c = document.createElement('div'); c.className = 'cal__dow'; c.textContent = d; grid.appendChild(c);
    });

    var first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
    var lead = (first.getDay() + 6) % 7;                       // тиждень починається з понеділка
    var total = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate();

    for (var i = 0; i < lead; i++) grid.appendChild(document.createElement('span'));

    for (var day = 1; day <= total; day++) {
      var date = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day);
      var key = iso(date);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cal__day';
      b.textContent = day;
      b.dataset.date = key;

      if (date < min) { b.disabled = true; }
      else if (isSunday(date)) { b.disabled = true; b.classList.add('is-off'); }

      if (S.start === key) b.classList.add('is-start');
      else if (delivered.indexOf(key) > -1) b.classList.add('is-delivery');

      b.setAttribute('aria-label', fmtDate(date));
      grid.appendChild(b);
    }

    // підпис під календарем
    if (S.start) {
      var slotTxt = S.slot === 'morning' ? u('slotMorning') : u('slotEvening');
      $('#calStart').textContent = fmtDate(parseISO(S.start));
      $('#calInfo').textContent = fill(u('calInfo'), {
        n: plural(delivered.length, 'deliv1', 'deliv2', 'deliv5'),
        slot: slotTxt
      });
    } else {
      $('#calStart').textContent = '—';
      $('#calInfo').textContent = (window.I18N[lang()].cal || {}).none || '';
    }
  }

  var grid = $('#calGrid');
  if (grid) {
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.cal__day');
      if (!b || b.disabled) return;
      S.start = b.dataset.date;
      renderAll();
    });
    $('#calPrev').addEventListener('click', function () {
      viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1); renderCalendar();
    });
    $('#calNext').addEventListener('click', function () {
      viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1); renderCalendar();
    });
  }

  $$('input[name="slot"]').forEach(function (r) {
    r.addEventListener('change', function () { S.slot = r.value; renderAll(); });
  });

  /* ==========================================================
     5. Підписка та оплата
     ========================================================== */
  $$('.plan').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.plan').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      S.plan = btn.dataset.plan;
      renderAll();
    });
  });

  function renderPlans() {
    if (!$('#pOnce')) return;
    var base = calc();
    var raw = base.afterDays;                                   // ціна до знижки за підписку
    $('#pOnce').textContent    = money(raw * (1 - PLAN_OFF.once));
    $('#pMonth').textContent   = money(raw * (1 - PLAN_OFF.month));
    $('#pQuarter').textContent = money(raw * (1 - PLAN_OFF.quarter));
  }

  function planName() {
    return { once: u('planOnce'), month: u('planMonth'), quarter: u('planQuarter') }[S.plan];
  }
  function goalName() {
    return { slim: u('goalSlim'), balance: u('goalBalance'), mass: u('goalMass'), vegan: u('goalVegan') }[S.goal];
  }

  function renderPayment() {
    if (!$('#payTotal')) return;
    var c = calc();
    var slotTxt = S.slot === 'morning' ? u('slotMorning') : u('slotEvening');
    $('#payPlanName').textContent = goalName() + ' · ' + S.meals + '×';
    $('#payStart').textContent = S.start ? fmtDate(parseISO(S.start)) : '—';
    $('#paySlot').textContent  = slotTxt;
    $('#payPlan').textContent  = planName();
    $('#payBonus').textContent = money(c.bonus) + ' (' + Math.round(c.bonusPct * 100) + '%)';
    $('#payTotal').textContent = money(c.total);
  }

  var payBtn = $('#payBtn');
  if (payBtn) {
    payBtn.addEventListener('click', function () {
      if (!S.start) {
        toast(u('toastNoDate'));
        var cal = $('#calendar'); if (cal) cal.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      var c = calc();
      DB.orders.unshift({
        id: Date.now(),
        placed: iso(today()),
        goal: S.goal, meals: S.meals, kcal: S.kcal, days: S.days,
        ex: S.ex.slice(), start: S.start, slot: S.slot, plan: S.plan,
        total: c.total, bonus: c.bonus,
        deliveries: deliveryDates(S.start, S.days)
      });
      saveDB();
      renderAll();
      toast(u('toastPaid'));
      var acc = $('#account'); if (acc) setTimeout(function () { acc.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 500);
    });
  }

  /* ==========================================================
     6. Кабінет і бонуси
     ========================================================== */
  function renderAccount() {
    var empty = $('#accEmpty'), full = $('#accFull');
    if (!empty || !full) return;

    if (!DB.orders.length) { empty.hidden = false; full.hidden = true; renderBonus(); return; }
    empty.hidden = true; full.hidden = false;

    var last = DB.orders[0];
    var savedLang = lang();
    var pn = { once: u('planOnce'), month: u('planMonth'), quarter: u('planQuarter') }[last.plan];
    var gn = { slim: u('goalSlim'), balance: u('goalBalance'), mass: u('goalMass'), vegan: u('goalVegan') }[last.goal];

    $('#accPlan').textContent = gn;
    $('#accPlanSub').textContent = fill(u('accPlanSub'), {
      meals: plural(last.meals, 'meal1', 'meal2', 'meal5'), kcal: last.kcal, days: plural(last.days, 'day1', 'day2', 'day5')
    }) + ' · ' + pn;

    // найближча доставка серед усіх замовлень
    var t = iso(today()), next = null;
    DB.orders.forEach(function (o) {
      (o.deliveries || []).forEach(function (d) { if (d >= t && (!next || d < next)) next = d; });
    });
    $('#accNext').textContent = next ? fmtDate(parseISO(next)) : '—';
    $('#accNextSub').textContent = fill(u('accNextSub'), {
      slot: last.slot === 'morning' ? u('slotMorning') : u('slotEvening')
    });

    var bonusSum = DB.orders.reduce(function (a, o) { return a + (o.bonus || 0); }, 0);
    $('#accBonus').textContent = money(bonusSum);

    var list = $('#accOrders');
    list.innerHTML = '';
    DB.orders.forEach(function (o) {
      var row = document.createElement('div');
      row.className = 'order';
      row.innerHTML = '<span class="order__d"></span><span class="order__t"></span><span class="order__b"></span>';
      $('.order__d', row).textContent = fmtDate(parseISO(o.placed));
      $('.order__t', row).textContent = fill(u('orderTitle'), {
        days: plural(o.days, 'day1', 'day2', 'day5'), meals: plural(o.meals, 'meal1', 'meal2', 'meal5')
      }) + ' · ' + money(o.total);
      $('.order__b', row).textContent = '+' + money(o.bonus);
      list.appendChild(row);
    });

    renderBonus();
    void savedLang;
  }

  function renderBonus() {
    var n = DB.orders.length, tr = tier();
    $$('.tier').forEach(function (el) {
      el.setAttribute('data-on', String(Number(el.dataset.tier) <= tr));
    });

    var bar = $('#bonProg'), txt = $('#bonProgTxt'), hint = $('#bonHint');
    if (!bar) return;

    var pct, label, hintTxt;
    if (n >= 6)      { pct = 100; label = n + ' / 6'; hintTxt = u('bonusHintMax'); }
    else if (n >= 3) { pct = (n - 3) / 3 * 100; label = n + ' / 6'; hintTxt = fill(u('bonusHint3'), { n: plural(6 - n, 'order1', 'order2', 'order5') }); }
    else if (n >= 1) { pct = n / 3 * 100; label = n + ' / 3'; hintTxt = fill(u('bonusHint2'), { n: plural(3 - n, 'order1', 'order2', 'order5') }); }
    else             { pct = 0; label = '0 / 3'; hintTxt = u('bonusHint1'); }

    bar.style.width = pct + '%';
    txt.textContent = label;
    hint.textContent = hintTxt;
  }

  var reset = $('#accReset');
  if (reset) {
    reset.addEventListener('click', function () {
      DB = { orders: [] }; saveDB(); renderAll(); toast(u('toastReset'));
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
  function renderAll() {
    ensurePicks();
    renderBuilder();
    renderCatalog();
    renderCalendar();
    renderPlans();
    renderPayment();
    renderAccount();
  }

  function boot() {
    loadDB();
    if (!viewMonth) { var t = today(); viewMonth = new Date(t.getFullYear(), t.getMonth(), 1); }
    readForm();
    renderAll();
  }

  document.addEventListener('langchange', boot);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
