/* index-view.js — рендерить головне меню */
(function () {
  var App = window.App;
  var u = App.util;

  var MAX_VARIANTS = 4;

  function init() {
    var root = u.qs('#index-root');
    var html = '';

    html += renderUnfinishedBanner();
    html += renderHero();

    html += renderExamSection('evi', 'ЄВІ', 'ТЗНК + Іноземна (англійська) за 120 хв · 2 рейтинги 100–200');
    html += renderExamSection('efvv-it', 'ЄФВВ — Інформаційні технології', '140 завдань · 180 хв · мінімум 35 для проходження');
    html += renderExamSection('efvv-mgmt', 'ЄФВВ — Управління та адміністрування', '140 завдань · 180 хв · мінімум 35 для проходження');

    html += '<div class="card" style="text-align:center; margin-top: var(--sp-5);">' +
            '<h3>Учбові матеріали</h3>' +
            '<p class="muted">Конспекти, глосарії, шпаргалки-картки і лайфхаки по кожному розділу програми.</p>' +
            '<a href="theory.html" class="btn primary lg"> Перейти до теорії</a>' +
            '</div>';

    root.innerHTML = html;
  }

  function renderHero() {
    return '<div class="hero">' +
           '<h1>Симулятор ЄВІ + ЄФВВ 2026</h1>' +
           '<p>Підготовка до магістерських іспитів за форматом 2024-2026 (МОН України). ' +
           'Реалістичні тренування з повним розбором кожного завдання.</p>' +
           '<div><span class="badge" style="background:rgba(255,255,255,0.18); color:#fff;">' +
           '+ Тільки реальні формати завдань</span> ' +
           '<span class="badge" style="background:rgba(255,255,255,0.18); color:#fff;">' +
           '+ Шкала 100–200 за офіційними таблицями УЦОЯО</span></div>' +
           '</div>';
  }

  function renderUnfinishedBanner() {
    var unfinished = App.store.findUnfinishedExams();
    if (!unfinished.length) return '';
    var html = '<div class="banner warning">• <div>';
    html += '<strong>Незавершені іспити:</strong>';
    for (var i = 0; i < unfinished.length; i++) {
      var u2 = unfinished[i];
      var bp = window.EVI_DATA.blueprint[u2.type];
      var title = (bp && bp.title) || u2.type;
      var d = new Date(u2.state.startedAt);
      var dateStr = d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear();
      html += ' ' + u.escapeHtml(title) + ' (варіант ' + u2.variant + ', розпочато ' + dateStr + ') — ' +
              '<a href="exam.html?type=' + encodeURIComponent(u2.type) +
              '&mode=exam&variant=' + u2.variant + '">продовжити</a>;';
    }
    html += '</div></div>';
    return html;
  }

  function renderExamSection(type, title, subtitle) {
    var html = '<section class="exam-section">';
    html += '<h2>' + u.escapeHtml(title) + ' <span class="meta">' + u.escapeHtml(subtitle) + '</span></h2>';
    html += '<div class="card-grid">';
    for (var v = 1; v <= MAX_VARIANTS; v++) {
      html += renderVariantCard(type, v, title);
    }
    html += '</div></section>';
    return html;
  }

  function renderVariantCard(type, variant, examTitle) {
    var exists = App.store.variantExists(type, variant);
    var html = '<div class="card hoverable variant-card">';
    html += '<div class="head"><h3 style="margin:0;">Варіант ' + variant + '</h3>';
    if (exists) html += '<span class="badge success">Готовий</span>';
    else html += '<span class="badge">Готується</span>';
    html += '</div>';
    if (!exists) {
      html += '<div class="muted small">Контент буде в наступних ітераціях. ' +
              'Структура і шкала вже зафіксовані.</div>';
    } else {
      html += '<div class="muted small">' + u.escapeHtml(examTitle) + ' · повний симулятор формату 2026</div>';
    }
    html += '<div class="actions">';
    if (exists) {
      html += '<a href="exam.html?type=' + encodeURIComponent(type) + '&mode=exam&variant=' + variant +
              '" class="btn primary">⏱ Іспит</a>';
      html += '<a href="exam.html?type=' + encodeURIComponent(type) + '&mode=training&variant=' + variant +
              '" class="btn"> Тренування</a>';
    } else {
      html += '<button class="btn" disabled title="Доступно після наступної ітерації">⏱ Іспит</button>';
      html += '<button class="btn" disabled title="Доступно після наступної ітерації"> Тренування</button>';
    }
    html += '</div>';
    html += '</div>';
    return html;
  }

  App.indexView = { init: init };
})();
