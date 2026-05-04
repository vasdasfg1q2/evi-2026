/* cheatsheet-view.js — рендеринг компактних карток-шпаргалок.
   Дані: window.EVI_DATA.cheatsheet[<exam>].cards
   Перемикання іспитів через ?exam=evi-tznk|evi-eng|efvv-it|efvv-mgmt (default — efvv-mgmt).
   Фільтри (sections) — беруться з data.sectionLabels.
   Друк: оптимізовано @media print у pages.css.
*/
(function () {
  var App = window.App;
  var u = App.util;
  var DATA = window.EVI_DATA;

  var EXAMS = [
    { key: 'evi-tznk',  title: 'ЄВІ ТЗНК' },
    { key: 'evi-eng',   title: 'ЄВІ Англ.' },
    { key: 'efvv-it',   title: 'ЄФВВ ІТ' },
    { key: 'efvv-mgmt', title: 'ЄФВВ Управління' }
  ];

  var currentExam = 'efvv-mgmt';
  var currentFilter = 'all';
  var currentSearch = '';

  function getData() {
    var ch = DATA.cheatsheet || {};
    return ch[currentExam] || { title: '', cards: [] };
  }
  function hasCheatsheet(key) {
    var d = (DATA.cheatsheet || {})[key];
    return !!(d && d.cards && d.cards.length);
  }
  function getSectionLabels() {
    var d = getData();
    return d.sectionLabels || {};
  }

  function renderExamTabs() {
    var html = '<div class="tabs" data-role="cheat-exam-tabs">';
    for (var i = 0; i < EXAMS.length; i++) {
      var e = EXAMS[i];
      var has = hasCheatsheet(e.key);
      var cls = 'tab' + (currentExam === e.key ? ' active' : '');
      var attrs = has ? '' : ' disabled title="Шпаргалка для цього іспиту ще не додана"';
      html += '<button class="' + cls + '" data-exam="' + e.key + '"' + attrs + '>' +
              u.escapeHtml(e.title) + '</button>';
    }
    html += '</div>';
    return html;
  }

  function renderHeader(data) {
    var html = '<div class="cheatsheet-header">';
    html += '<h1>' + u.escapeHtml(data.title || 'Шпаргалка') + '</h1>';
    if (data.subtitle) html += '<p class="muted">' + u.escapeHtml(data.subtitle) + '</p>';
    html += '</div>';
    return html;
  }

  function renderFilters(cards) {
    var labels = getSectionLabels();
    var keys = Object.keys(labels);
    var counts = { all: cards.length };
    for (var i = 0; i < keys.length; i++) counts[keys[i]] = 0;
    for (var j = 0; j < cards.length; j++) {
      var sec = cards[j].section;
      if (counts[sec] != null) counts[sec]++;
      else if (sec) counts[sec] = (counts[sec] || 0) + 1;
    }
    var html = '<div class="filter-bar" data-role="filters">';
    html += '<button data-filter="all"' + (currentFilter === 'all' ? ' class="active"' : '') + '>Усі (' + counts.all + ')</button>';
    for (var k = 0; k < keys.length; k++) {
      var key = keys[k];
      html += '<button data-filter="' + u.escapeHtml(key) + '"' + (currentFilter === key ? ' class="active"' : '') +
              '>' + u.escapeHtml(labels[key]) + ' (' + (counts[key] || 0) + ')</button>';
    }
    html += '<input type="search" placeholder="Швидкий пошук..." data-role="search" value="' +
            u.escapeHtml(currentSearch) + '">';
    html += '</div>';
    return html;
  }

  function getAscii(key) {
    if (!key) return '';
    var content = (DATA.ascii || {})[key];
    if (!content) return '';
    return '<pre class="ascii-block">' + u.escapeHtml(content) + '</pre>';
  }

  function renderCard(card) {
    var labels = getSectionLabels();
    var label = labels[card.section] || card.section || '';
    var html = '<div class="cheat-card" data-section="' + u.escapeHtml(card.section || '') + '">';
    html += '<div class="cheat-card-head">';
    html += '<span class="section-tag section-tag-' + u.escapeHtml(card.section || 'misc') + '">' +
            u.escapeHtml(label) + '</span>';
    html += '<h3>' + u.escapeHtml(card.title) + '</h3>';
    html += '</div>';

    if (card.kind === 'list') {
      html += '<ul class="cheat-list">';
      for (var i = 0; i < (card.items || []).length; i++) {
        html += '<li>' + u.escapeHtml(card.items[i]) + '</li>';
      }
      html += '</ul>';
    } else if (card.kind === 'kvp') {
      html += '<table class="cheat-table">';
      for (var j = 0; j < (card.pairs || []).length; j++) {
        var p = card.pairs[j];
        html += '<tr><td><strong>' + u.escapeHtml(p[0]) + '</strong></td><td>' +
                u.escapeHtml(p[1]) + '</td></tr>';
      }
      html += '</table>';
    } else if (card.kind === 'formula') {
      for (var k = 0; k < (card.formulas || []).length; k++) {
        html += '<div class="formula">' + u.escapeHtml(card.formulas[k]) + '</div>';
      }
    } else if (card.kind === 'ascii') {
      html += getAscii(card.asciiKey);
    } else if (card.kind === 'note') {
      html += '<p class="cheat-note">' + u.escapeHtml(card.text || '') + '</p>';
    }

    if (card.note) {
      html += '<p class="cheat-note muted small"><em>' + u.escapeHtml(card.note) + '</em></p>';
    }

    html += '</div>';
    return html;
  }

  function filterCards(cards) {
    var result = [];
    var s = currentSearch.toLowerCase().trim();
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (currentFilter !== 'all' && c.section !== currentFilter) continue;
      if (s) {
        var hay = (c.title + ' ' + (c.note || '') + ' ' + (c.text || '') +
                   (c.items || []).join(' ') +
                   ((c.pairs || []).map(function (p) { return p.join(' '); }).join(' ')) +
                   (c.formulas || []).join(' ')).toLowerCase();
        if (hay.indexOf(s) === -1) continue;
      }
      result.push(c);
    }
    return result;
  }

  function renderGrid(cards) {
    var filtered = filterCards(cards);
    if (!filtered.length) {
      return '<div class="banner muted">Нічого не знайдено за вашим запитом.</div>';
    }
    var html = '<div class="cheatsheet-grid">';
    for (var i = 0; i < filtered.length; i++) {
      html += renderCard(filtered[i]);
    }
    html += '</div>';
    return html;
  }

  function bindHandlers() {
    u.qsa('[data-role="cheat-exam-tabs"] button').forEach(function (btn) {
      if (btn.disabled) return;
      u.on(btn, 'click', function () {
        currentExam = btn.getAttribute('data-exam');
        currentFilter = 'all';
        currentSearch = '';
        // Оновити URL без перезавантаження
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '?exam=' + currentExam);
        }
        render();
      });
    });
    u.qsa('[data-role="filters"] button').forEach(function (btn) {
      u.on(btn, 'click', function () {
        currentFilter = btn.getAttribute('data-filter');
        render();
      });
    });
    var search = u.qs('[data-role="search"]');
    if (search) {
      u.on(search, 'input', function () {
        currentSearch = search.value;
        renderGridOnly();
      });
    }
  }

  function renderGridOnly() {
    var data = getData();
    var holder = u.qs('[data-role="cheat-grid-holder"]');
    if (!holder) return render();
    holder.innerHTML = renderGrid(data.cards);
  }

  function render() {
    var root = u.qs('#cheatsheet-root');
    if (!root) return;
    var data = getData();
    var cards = data.cards || [];
    var html = '';
    html += renderExamTabs();
    html += renderHeader(data);
    html += renderFilters(cards);
    html += '<div data-role="cheat-grid-holder">' + renderGrid(cards) + '</div>';
    root.innerHTML = html;
    bindHandlers();
  }

  function init() {
    var q = u.getQuery();
    if (q.exam && hasCheatsheet(q.exam)) currentExam = q.exam;
    render();
  }

  App.cheatsheet = { init: init };
})();
