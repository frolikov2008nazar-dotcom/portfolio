/* ============================================================
   i18n.js — двомовність (UA / EN) + поява при скролі.
   Використання на сторінці:
     1) <script>window.I18N = { ua: {...}, en: {...} };</script>
     2) <script src="../../assets/js/i18n.js" defer></script>
     3) У розмітці: <h1 data-i18n="hero.title">Текст за замовчуванням</h1>
        Для атрибутів: <input data-i18n-attr="placeholder:form.email">
   ============================================================ */
(function () {
  'use strict';

  var STORE = 'portfolio-lang';
  var DEFAULT = 'ua';
  var dict = window.I18N || {};

  function available() {
    return Object.keys(dict);
  }

  function resolve(lang, key) {
    var table = dict[lang];
    if (!table) return null;
    // підтримка як пласких ключів ("hero.title"), так і вкладених обʼєктів
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    return key.split('.').reduce(function (acc, part) {
      return acc && typeof acc === 'object' ? acc[part] : undefined;
    }, table);
  }

  function apply(lang) {
    if (!dict[lang]) lang = DEFAULT;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = resolve(lang, el.getAttribute('data-i18n'));
      if (value === undefined || value === null) return;
      // дозволяємо простий інлайн-HTML (<br>, <strong>) у перекладах
      if (/<[a-z][\s\S]*>/i.test(value)) el.innerHTML = value;
      else el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var bits = pair.split(':');
        if (bits.length < 2) return;
        var value = resolve(lang, bits[1].trim());
        if (value !== undefined && value !== null) el.setAttribute(bits[0].trim(), value);
      });
    });

    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
    document.querySelectorAll('.lang button[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    try { localStorage.setItem(STORE, lang); } catch (e) { /* приватний режим */ }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  function initial() {
    var saved;
    try { saved = localStorage.getItem(STORE); } catch (e) { saved = null; }
    if (saved && dict[saved]) return saved;
    var nav = (navigator.language || '').toLowerCase();
    if (nav.indexOf('uk') === 0 || nav.indexOf('ru') === 0) return dict.ua ? 'ua' : DEFAULT;
    return dict.en ? 'en' : DEFAULT;
  }

  function mountSwitcher() {
    document.querySelectorAll('.lang').forEach(function (box) {
      if (box.children.length) return; // розмітка вже прописана вручну
      available().forEach(function (code) {
        var b = document.createElement('button');
        b.type = 'button';
        b.dataset.lang = code;
        b.textContent = code.toUpperCase();
        b.setAttribute('aria-label', code === 'ua' ? 'Українська' : 'English');
        box.appendChild(b);
      });
    });
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.lang button[data-lang]');
      if (btn) apply(btn.dataset.lang);
    });
  }

  function reveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    function show(el) { el.classList.add('is-visible'); }

    // Без IntersectionObserver показуємо все одразу.
    if (!('IntersectionObserver' in window)) { items.forEach(show); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var delay = entry.target.dataset.reveal;
        entry.target.style.transitionDelay = delay ? delay + 'ms' : '0ms';
        show(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });

    // Запобіжник: контент не має лишитися невидимим, якщо спостерігач
    // не спрацював (фонова вкладка, prerender, вимкнена композиція).
    setTimeout(function () {
      items.forEach(function (el) {
        if (!el.classList.contains('is-visible')) { el.style.transitionDelay = '0ms'; show(el); }
      });
    }, 2500);
  }

  function start() {
    if (available().length) { mountSwitcher(); apply(initial()); }
    reveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  window.setLang = apply;
})();
