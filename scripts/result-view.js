/* result-view.js — детальний розбір результатів іспиту */
(function () {
  var App = window.App;
  var u = App.util;

  var ERROR_COLORS = {
    inattention:  '#e9b400',
    knowledge:    '#c4382e',
    logic:        '#2956c6',
    concept:      '#7b3fb8',
    calculation:  '#1f8a4c'
  };

  var result = null;
  var filterMode = 'all'; // all | wrong | marked

  function init() {
    var q = u.getQuery();
    var type = q.type;
    var variant = parseInt(q.variant || '1', 10) || 1;
    if (!type) {
      u.qs('#result-root').innerHTML = '<div class="banner danger">Немає параметру type. <a href="index.html">На головну</a></div>';
      return;
    }
    result = App.store.loadResult(type, variant);
    if (!result) {
      u.qs('#result-root').innerHTML =
        '<div class="banner warning">Результат не знайдено. Можливо, ви не завершили іспит. ' +
        '<a href="index.html">На головну</a></div>';
      return;
    }
    render();
  }

  function render() {
    var root = u.qs('#result-root');
    var html = '';
    html += renderHeader();
    for (var i = 0; i < result.graded.blocks.length; i++) {
      html += renderBlock(result.graded.blocks[i], i);
    }
    html += renderActions();
    root.innerHTML = html;
    bind();
  }

  function renderHeader() {
    var html = '<div class="result-hero">';
    html += '<div class="muted small">' + u.escapeHtml(result.title) +
            ' — варіант ' + result.variant + ', режим: ' +
            (result.mode === 'exam' ? 'іспит' : 'тренування') + '</div>';
    html += '<h1>Результат</h1>';

    var totalScaled = 0, blocksCount = result.graded.blocks.length;
    for (var i = 0; i < result.graded.blocks.length; i++) {
      totalScaled += result.graded.blocks[i].scaled || 0;
    }
    html += '<div class="muted">Час складання: ' +
            u.fmtTime((result.finishedAt - result.startedAt)) + ' з ' +
            result.timeMinutes + ' хв</div>';

    html += '</div>';
    return html;
  }

  function renderBlock(b, idx) {
    var html = '<section class="card" style="margin-bottom: var(--sp-5);">';
    html += '<h2>' + u.escapeHtml(b.blockTitle) + '</h2>';

    var failed = b.status === 'failed';
    html += '<div class="result-hero ' + (failed ? 'failed' : '') + '" style="margin: var(--sp-3) 0;">';
    html += '<div class="score-big">' +
            '<span class="scaled">' + (failed ? '—' : b.scaled) + '</span>' +
            '<span class="max">/ 200</span>' +
            '<span class="raw">сирий: ' + b.rawTotal + ' / ' + b.maxRaw + '</span>' +
            '</div>';

    if (failed) {
      html += '<div class="banner danger" style="margin-top: var(--sp-3);">! <strong>Тест не складено.</strong> ' +
              'Потрібно мінімум ' + b.minRequired + ' сирих балів, у вас ' + b.rawTotal + '.</div>';
    } else if (b.isApproximation) {
      html += '<div class="muted small" style="margin-top: 4px;">* Шкала ЄФВВ — ' +
              'апроксимація між офіційними опорними точками УЦОЯО.</div>';
    }
    html += '</div>';

    html += '<div class="result-blocks">';
    html += '<div class="card"><h4>Успішність по розділах</h4>' + renderSectionBars(b) + '</div>';
    html += '<div class="card"><h4>Типи помилок</h4>' + renderErrorPie(b) + '</div>';
    html += '</div>';

    html += renderQuestionList(b, idx);

    html += '</section>';
    return html;
  }

  function renderSectionBars(b) {
    var bp = (window.EVI_DATA.blueprint || {})[result.examType];
    var sectionMap = {};
    var sections = [];
    if (bp) {
      if (bp.blocks) {
        for (var k = 0; k < bp.blocks.length; k++) {
          if (bp.blocks[k].key === b.blockKey) sections = bp.blocks[k].sections;
        }
      } else if (bp.sections) {
        sections = bp.sections;
      }
    }
    for (var s = 0; s < sections.length; s++) {
      sectionMap[sections[s].key] = sections[s].title;
    }

    var keys = Object.keys(b.perSection);
    if (!keys.length) return '<div class="muted">Немає даних</div>';

    var html = '<div class="bar-list">';
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var ps = b.perSection[k];
      var pct = ps.total > 0 ? Math.round((ps.correct / ps.total) * 100) : 0;
      var cls = pct >= 70 ? 'success' : pct >= 40 ? 'warning' : 'danger';
      html += '<div class="bar-row">' +
              '<div class="label"><span>' + u.escapeHtml(sectionMap[k] || k) + '</span>' +
              '<span class="value">' + ps.correct + '/' + ps.total + ' (' + pct + '%)</span></div>' +
              '<div class="bar-track"><div class="bar-fill ' + cls + '" style="width: ' + pct + '%;"></div></div>' +
              '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderErrorPie(b) {
    var labels = App.renderers.ERROR_LABELS;
    var counts = b.errorCounts || {};
    var total = 0;
    var entries = [];
    var keys = Object.keys(counts);
    for (var i = 0; i < keys.length; i++) {
      total += counts[keys[i]];
      if (counts[keys[i]] > 0) {
        entries.push({ key: keys[i], label: labels[keys[i]] || keys[i], count: counts[keys[i]] });
      }
    }
    if (total === 0) return '<div class="banner success">Помилок не виявлено!</div>';

    // SVG pie
    var size = 140, R = 60, cx = 70, cy = 70;
    var paths = '';
    var legend = '';
    var startAngle = -Math.PI / 2;
    for (var j = 0; j < entries.length; j++) {
      var e = entries[j];
      var slice = (e.count / total) * Math.PI * 2;
      var endAngle = startAngle + slice;
      var x1 = cx + R * Math.cos(startAngle);
      var y1 = cy + R * Math.sin(startAngle);
      var x2 = cx + R * Math.cos(endAngle);
      var y2 = cy + R * Math.sin(endAngle);
      var large = slice > Math.PI ? 1 : 0;
      var color = ERROR_COLORS[e.key] || '#888';
      paths += '<path d="M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 +
               ' A ' + R + ' ' + R + ' 0 ' + large + ' 1 ' + x2 + ' ' + y2 +
               ' Z" fill="' + color + '" />';
      legend += '<div class="item"><span class="swatch" style="background:' + color +
                '"></span>' + u.escapeHtml(e.label) + ' — ' + e.count + '</div>';
      startAngle = endAngle;
    }

    return '<div class="pie-wrap">' +
           '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
           paths + '</svg>' +
           '<div class="pie-legend">' + legend + '</div>' +
           '</div>' +
           '<div class="muted small" style="margin-top: var(--sp-2);">Усього помилок (атомарних): ' + total + '</div>';
  }

  function renderQuestionList(b, blockIdx) {
    var html = '<h3 style="margin-top: var(--sp-4);">Розбір завдань</h3>';
    html += '<div class="result-filter" data-role="filter">' +
            '<button class="btn sm ' + (filterMode === 'all' ? 'primary' : '') + '" data-filter="all">Усі</button>' +
            '<button class="btn sm ' + (filterMode === 'wrong' ? 'primary' : '') + '" data-filter="wrong">Помилкові</button>' +
            '<button class="btn sm ' + (filterMode === 'marked' ? 'primary' : '') + '" data-filter="marked">Позначені</button>' +
            '</div>';

    html += '<div class="result-list">';
    for (var i = 0; i < b.perQuestion.length; i++) {
      var pq = b.perQuestion[i];
      if (filterMode === 'wrong' && pq.isFullyCorrect) continue;
      if (filterMode === 'marked' && !result.marked[pq.qid]) continue;

      var statusCls = pq.isFullyCorrect ? 'correct' :
                      (pq.anyAnswered ? 'incorrect' : 'skipped');
      var statusText = pq.isFullyCorrect ? '+ Правильно' :
                       (pq.anyAnswered ? '− Помилка' : '— Пропущено');

      html += '<div class="result-row ' + statusCls + '" data-qid="' + u.escapeHtml(pq.qid) +
              '" data-block="' + blockIdx + '">';
      html += '<button class="head" data-role="row-toggle">' +
              '<span><span class="num">№' + (i + 1) + '</span>' +
              '<span class="muted small">' + u.escapeHtml(pq.section) + '</span></span>' +
              '<span class="status">' + statusText + ' (' + pq.correctSubs + '/' + pq.totalSubs + ')</span>' +
              '</button>';

      // тіло — повний розбір через renderers, але режим review
      var qFull = findQuestionFull(blockIdx, pq.qid);
      var ans = result.answers[pq.qid];
      html += '<div class="body">' +
              App.renderers.renderQuestion(qFull, 'review', ans) +
              '</div>';
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  function findQuestionFull(blockIdx, qid) {
    var examData = App.store.getExamData(result.examType, result.variant);
    if (!examData) return null;
    var qs = examData.blocks[blockIdx].questions;
    for (var i = 0; i < qs.length; i++) if (qs[i].id === qid) return qs[i];
    return null;
  }

  function renderActions() {
    return '<div class="row" style="margin-top: var(--sp-5);">' +
           '<a href="exam.html?type=' + encodeURIComponent(result.examType) +
           '&mode=exam&variant=' + result.variant + '" class="btn primary">Пройти іспит ще раз</a>' +
           '<a href="exam.html?type=' + encodeURIComponent(result.examType) +
           '&mode=training&variant=' + result.variant + '" class="btn">Перейти в тренування</a>' +
           '<a href="theory.html?focus=' + encodeURIComponent(result.examType) + '" class="btn">Учбові матеріали</a>' +
           '<a href="index.html" class="btn ghost">На головну</a>' +
           '</div>';
  }

  function bind() {
    u.qsa('[data-role="row-toggle"]').forEach(function (btn) {
      u.on(btn, 'click', function () {
        btn.parentNode.classList.toggle('open');
      });
    });
    u.qsa('[data-role="filter"] button').forEach(function (btn) {
      u.on(btn, 'click', function () {
        filterMode = btn.getAttribute('data-filter');
        render();
      });
    });
  }

  App.result = { init: init };
})();
