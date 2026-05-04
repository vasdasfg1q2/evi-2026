/* course-renderer.js — рендерить 7 типів секцій уроку extra-курсу */
(function () {
  var App = window.App;
  var u = App.util;
  var DATA = window.EVI_DATA;

  function getAscii(key) {
    if (!key) return '';
    var content = (DATA.ascii || {})[key];
    if (!content) return '';
    return '<pre class="ascii-block">' + u.escapeHtml(content) + '</pre>';
  }

  // Маркер блоків: { type: 'p'|'h'|'ul'|'ol'|'ascii'|'note'|'code'|'formula'|'callout', ... }
  function renderBlocks(blocks) {
    if (!blocks) return '';
    if (typeof blocks === 'string') return '<p>' + blocks + '</p>';
    if (!Array.isArray(blocks)) return '';
    var parts = [];
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.type === 'p') parts.push('<p>' + b.text + '</p>');
      else if (b.type === 'h') parts.push('<h4>' + u.escapeHtml(b.text) + '</h4>');
      else if (b.type === 'ul') parts.push('<ul>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul>');
      else if (b.type === 'ol') parts.push('<ol>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ol>');
      else if (b.type === 'ascii') parts.push(getAscii(b.key));
      else if (b.type === 'asciiInline') parts.push('<pre class="ascii-block">' + u.escapeHtml(b.text) + '</pre>');
      else if (b.type === 'note') parts.push('<div class="callout note"> ' + b.text + '</div>');
      else if (b.type === 'warn') parts.push('<div class="callout warn">! ' + b.text + '</div>');
      else if (b.type === 'tip')  parts.push('<div class="callout tip"> ' + b.text + '</div>');
      else if (b.type === 'formula') parts.push('<div class="formula-box">' + b.text + '</div>');
      else if (b.type === 'code')  parts.push('<pre class="code-block">' + u.escapeHtml(b.text) + '</pre>');
    }
    return parts.join('');
  }

  function renderIntro(s) {
    var html = '<section class="course-section course-intro">';
    if (s.lead) html += '<p class="lead">' + s.lead + '</p>';
    html += renderBlocks(s.body);
    if (s.exam_relevance) {
      html += '<div class="exam-relevance"><strong> На іспиті:</strong> ' + s.exam_relevance + '</div>';
    }
    html += '</section>';
    return html;
  }

  function renderMap(s) {
    var html = '<section class="course-section course-map">';
    if (s.lead) html += '<p>' + s.lead + '</p>';
    if (s.ascii) html += getAscii(s.ascii);
    if (s.asciiInline) html += '<pre class="ascii-block">' + u.escapeHtml(s.asciiInline) + '</pre>';
    if (s.items && s.items.length) {
      html += '<div class="concept-grid">';
      for (var i = 0; i < s.items.length; i++) {
        var it = s.items[i];
        html += '<div class="concept-tile"><h5>' + u.escapeHtml(it.name) + '</h5>' +
                '<div class="muted small">' + (it.short || '') + '</div></div>';
      }
      html += '</div>';
    }
    return html + '</section>';
  }

  function renderConcepts(s) {
    var html = '<section class="course-section course-concepts">';
    if (s.lead) html += '<p>' + s.lead + '</p>';
    for (var i = 0; i < s.concepts.length; i++) {
      var c = s.concepts[i];
      html += '<div class="concept-card">' +
              '<div class="concept-head"><h4>' + u.escapeHtml(c.name) + '</h4></div>' +
              '<div class="concept-def">' + c.def + '</div>';
      if (c.analogy) {
        html += '<div class="concept-analogy"><strong> Аналогія:</strong> ' + c.analogy + '</div>';
      }
      if (c.example) {
        html += '<div class="concept-example"><strong>Приклад:</strong> ' + c.example + '</div>';
      }
      if (c.ascii) html += getAscii(c.ascii);
      if (c.asciiInline) html += '<pre class="ascii-block">' + u.escapeHtml(c.asciiInline) + '</pre>';
      if (c.code) html += '<pre class="code-block">' + u.escapeHtml(c.code) + '</pre>';
      if (c.note) html += '<div class="callout note"> ' + c.note + '</div>';
      html += '</div>';
    }
    return html + '</section>';
  }

  function renderExamples(s) {
    var html = '<section class="course-section course-examples">';
    if (s.lead) html += '<p>' + s.lead + '</p>';
    for (var i = 0; i < s.examples.length; i++) {
      var ex = s.examples[i];
      html += '<div class="worked-example">';
      html += '<h4> Приклад ' + (i + 1) + (ex.title ? ': ' + u.escapeHtml(ex.title) : '') + '</h4>';
      html += '<div class="example-prompt"><strong>Задача:</strong> ' + ex.prompt + '</div>';
      if (ex.steps && ex.steps.length) {
        html += '<div class="example-steps"><strong>Розв\'язок:</strong><ol>';
        for (var j = 0; j < ex.steps.length; j++) html += '<li>' + ex.steps[j] + '</li>';
        html += '</ol></div>';
      }
      if (ex.answer) {
        html += '<div class="example-answer"><strong>+ Відповідь:</strong> ' + ex.answer + '</div>';
      }
      if (ex.lesson) {
        html += '<div class="example-lesson"><strong> Урок:</strong> ' + ex.lesson + '</div>';
      }
      if (ex.ascii) html += getAscii(ex.ascii);
      if (ex.asciiInline) html += '<pre class="ascii-block">' + u.escapeHtml(ex.asciiInline) + '</pre>';
      html += '</div>';
    }
    return html + '</section>';
  }

  function renderModels(s) {
    var html = '<section class="course-section course-models">';
    if (s.lead) html += '<p>' + s.lead + '</p>';
    for (var i = 0; i < s.models.length; i++) {
      var m = s.models[i];
      html += '<div class="mental-model">' +
              '<h4> ' + u.escapeHtml(m.name) + '</h4>' +
              '<div class="model-desc">' + m.description + '</div>';
      if (m.when_to_use) html += '<div class="model-when"><strong>Коли використовувати:</strong> ' + m.when_to_use + '</div>';
      if (m.example) html += '<div class="model-example"><strong>Приклад:</strong> ' + m.example + '</div>';
      html += '</div>';
    }
    return html + '</section>';
  }

  function renderMistakes(s) {
    var html = '<section class="course-section course-mistakes">';
    if (s.lead) html += '<p>' + s.lead + '</p>';
    html += '<table class="mistakes-table"><thead><tr><th>#</th><th>Поширена помилка</th><th>Чому хибно</th><th>Як правильно</th></tr></thead><tbody>';
    for (var i = 0; i < s.mistakes.length; i++) {
      var m = s.mistakes[i];
      html += '<tr><td>' + (i + 1) + '</td><td class="wrong">' + m.wrong + '</td>' +
              '<td>' + m.why + '</td><td class="correct">' + m.correct + '</td></tr>';
    }
    html += '</tbody></table>';
    return html + '</section>';
  }

  function renderReference(s) {
    var html = '<section class="course-section course-reference">';
    if (s.lead) html += '<p>' + s.lead + '</p>';
    if (s.formulas && s.formulas.length) {
      html += '<h4> Формули</h4><div class="formulas-grid">';
      for (var i = 0; i < s.formulas.length; i++) {
        html += '<div class="formula-box"><div class="formula-name">' + u.escapeHtml(s.formulas[i].name) + '</div>' +
                '<div class="formula-eq">' + s.formulas[i].eq + '</div>' +
                (s.formulas[i].notes ? '<div class="muted small">' + s.formulas[i].notes + '</div>' : '') +
                '</div>';
      }
      html += '</div>';
    }
    if (s.tables && s.tables.length) {
      for (var t = 0; t < s.tables.length; t++) {
        var tab = s.tables[t];
        html += '<h4> ' + u.escapeHtml(tab.title) + '</h4>';
        html += '<table class="ref-table"><thead><tr>';
        for (var c = 0; c < tab.headers.length; c++) html += '<th>' + u.escapeHtml(tab.headers[c]) + '</th>';
        html += '</tr></thead><tbody>';
        for (var r = 0; r < tab.rows.length; r++) {
          html += '<tr>';
          for (var k = 0; k < tab.rows[r].length; k++) html += '<td>' + tab.rows[r][k] + '</td>';
          html += '</tr>';
        }
        html += '</tbody></table>';
      }
    }
    if (s.cheatsheet) html += '<h4>• Шпаргалка</h4>' + renderBlocks(s.cheatsheet);
    return html + '</section>';
  }

  function renderPractice(s) {
    var html = '<section class="course-section course-practice">';
    if (s.lead) html += '<p>' + s.lead + '</p>';
    for (var i = 0; i < s.questions.length; i++) {
      var q = s.questions[i];
      html += '<div class="practice-q" data-role="practice-q">';
      html += '<div class="practice-num">Запитання ' + (i + 1) + (q.difficulty ? ' · <span class="badge">' + q.difficulty + '</span>' : '') + '</div>';
      html += '<div class="practice-prompt">' + q.prompt + '</div>';
      if (q.choices && q.choices.length) {
        html += '<ul class="practice-choices">';
        for (var c = 0; c < q.choices.length; c++) {
          html += '<li>' + String.fromCharCode(65 + c) + ') ' + q.choices[c] + '</li>';
        }
        html += '</ul>';
      }
      if (q.hint) html += '<details class="practice-hint"><summary> Підказка</summary><div>' + q.hint + '</div></details>';
      html += '<details class="practice-answer"><summary>+ Показати відповідь</summary>';
      html += '<div><strong>Відповідь:</strong> ' + q.answer + '</div>';
      if (q.explanation) html += '<div class="practice-explanation">' + q.explanation + '</div>';
      html += '</details>';
      html += '</div>';
    }
    return html + '</section>';
  }

  // головний диспетчер
  function renderLessonSection(section) {
    var html = '<div class="lesson-section-wrap">';
    html += '<h3 class="lesson-section-title">' + u.escapeHtml(section.title) + '</h3>';
    switch (section.type) {
      case 'intro':     html += renderIntro(section); break;
      case 'map':       html += renderMap(section); break;
      case 'concepts':  html += renderConcepts(section); break;
      case 'examples':  html += renderExamples(section); break;
      case 'models':    html += renderModels(section); break;
      case 'mistakes':  html += renderMistakes(section); break;
      case 'reference': html += renderReference(section); break;
      case 'practice':  html += renderPractice(section); break;
      default:          html += '<div class="banner warning">Невідомий тип секції: ' + u.escapeHtml(section.type) + '</div>';
    }
    return html + '</div>';
  }

  function renderLesson(lesson) {
    if (!lesson || !lesson.sections) return '<div class="banner warning">Урок поки не доступний.</div>';
    var html = '<div class="lesson-wrapper">';
    html += '<h2 class="lesson-title">' + u.escapeHtml(lesson.title) + '</h2>';
    if (lesson.subtitle) html += '<div class="lesson-subtitle">' + u.escapeHtml(lesson.subtitle) + '</div>';
    if (lesson.estimatedMinutes) html += '<div class="lesson-meta">⏱ ~' + lesson.estimatedMinutes + ' хв на проходження</div>';
    html += '<nav class="lesson-toc"><strong>У цьому уроці:</strong><ul>';
    for (var i = 0; i < lesson.sections.length; i++) {
      html += '<li><a href="#sec-' + i + '">' + u.escapeHtml(lesson.sections[i].title) + '</a></li>';
    }
    html += '</ul></nav>';
    for (var j = 0; j < lesson.sections.length; j++) {
      html += '<a id="sec-' + j + '"></a>';
      html += renderLessonSection(lesson.sections[j]);
    }
    html += '</div>';
    return html;
  }

  App.courseRenderer = {
    renderLesson: renderLesson,
    renderLessonSection: renderLessonSection
  };
})();
