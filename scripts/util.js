/* util.js — DOM-хелпери, форматування, namespace для localStorage */
(function () {
  window.App = window.App || {};

  var App = window.App;

  App.config = {
    LS_PREFIX: 'evi.app.',
    TIMER_TICK_MS: 1000,
    AUTOSAVE_MS: 5000,
    WARNING_MIN: 5,
    DANGER_MIN: 1
  };

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, handler) { if (el) { el.addEventListener(ev, handler); } }
  function off(el, ev, handler) { if (el) { el.removeEventListener(ev, handler); } }

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtTime(ms) {
    if (ms < 0) ms = 0;
    var totalSec = Math.floor(ms / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    if (h > 0) return pad(h) + ':' + pad(m) + ':' + pad(s);
    return pad(m) + ':' + pad(s);
  }

  function getQuery() {
    var q = {};
    var search = window.location.search;
    if (!search || search.length < 2) return q;
    var pairs = search.substring(1).split('&');
    for (var i = 0; i < pairs.length; i++) {
      var kv = pairs[i].split('=');
      if (kv[0]) q[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
    }
    return q;
  }

  function setQuery(obj) {
    var parts = [];
    for (var k in obj) {
      if (obj.hasOwnProperty(k) && obj[k] != null) {
        parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]));
      }
    }
    return '?' + parts.join('&');
  }

  // Storage namespace ('evi.app.' префікс автоматично)
  var storage = {
    set: function (key, value) {
      try {
        window.localStorage.setItem(App.config.LS_PREFIX + key, JSON.stringify(value));
        return true;
      } catch (e) { return false; }
    },
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(App.config.LS_PREFIX + key);
        if (raw == null) return fallback;
        return JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    remove: function (key) {
      try { window.localStorage.removeItem(App.config.LS_PREFIX + key); return true; }
      catch (e) { return false; }
    },
    keys: function () {
      var out = [];
      try {
        for (var i = 0; i < window.localStorage.length; i++) {
          var k = window.localStorage.key(i);
          if (k && k.indexOf(App.config.LS_PREFIX) === 0) {
            out.push(k.substring(App.config.LS_PREFIX.length));
          }
        }
      } catch (e) {}
      return out;
    }
  };

  // shuffle (deterministic, на seed) — поки не використовуємо, але хай буде
  function shuffle(arr, seed) {
    var a = arr.slice();
    var s = seed || 1;
    for (var i = a.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      var j = Math.floor((s / 233280) * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function clamp(v, lo, hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
  }

  // переводимо microtext із {{N}} у HTML з .gap-slot, заповнення підставимо потім
  function renderMicrotext(microtext, gaps, getFill) {
    var html = escapeHtml(microtext);
    for (var i = 0; i < gaps.length; i++) {
      var g = gaps[i];
      var fill = getFill ? getFill(g.key) : null;
      var content = fill && fill.text != null ? escapeHtml(fill.text) : '____';
      var cls = 'gap-slot';
      if (fill && fill.text != null) cls += ' filled';
      if (fill && fill.state === 'correct') cls += ' correct';
      if (fill && fill.state === 'incorrect') cls += ' incorrect';
      var token = '\\{\\{' + g.key + '\\}\\}';
      var re = new RegExp(token, 'g');
      html = html.replace(re, '<span class="' + cls + '" data-gap-key="' + escapeHtml(g.key) + '">' + content + '</span>');
    }
    return html;
  }

  App.util = {
    qs: qs, qsa: qsa, on: on, off: off,
    escapeHtml: escapeHtml,
    fmtTime: fmtTime,
    getQuery: getQuery, setQuery: setQuery,
    storage: storage,
    shuffle: shuffle,
    clamp: clamp,
    renderMicrotext: renderMicrotext
  };
})();
