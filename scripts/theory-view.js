/* theory-view.js — таби іспитів → mode (playbook/course) → розділи → контент */
(function () {
  var App = window.App;
  var u = App.util;

  var EXAMS = [
    { key: 'evi-tznk',  title: 'ЄВІ — ТЗНК' },
    { key: 'evi-eng',   title: 'ЄВІ — Англ.' },
    { key: 'efvv-it',   title: 'ЄФВВ ІТ' },
    { key: 'efvv-mgmt', title: 'ЄФВВ Управління та адміністрування' }
  ];

  var currentExam = 'evi-tznk';
  var currentMode = 'playbook';   // 'playbook' | 'course'
  var currentSection = 0;
  var currentLessonKey = null;
  var flashState = { idx: 0, flipped: false };

  function init() {
    var q = u.getQuery();
    if (q.focus && hasAnyContent(q.focus)) currentExam = q.focus;
    if (q.mode === 'course') currentMode = 'course';
    render();
  }

  function hasPlaybook(key) {
    var t = (window.EVI_DATA.theory || {})[key];
    return !!(t && t.sections && t.sections.length > 0);
  }
  function hasCourse(key) {
    var c = (window.EVI_DATA.course || {})[key];
    return !!(c && Object.keys(c).length > 0);
  }
  function hasAnyContent(key) {
    return hasPlaybook(key) || hasCourse(key);
  }

  function render() {
    var root = u.qs('#theory-root');
    var html = '';
    html += '<div class="tabs" data-role="exam-tabs">';
    for (var i = 0; i < EXAMS.length; i++) {
      var ex = EXAMS[i];
      var enabled = hasAnyContent(ex.key);
      var cls = 'tab' + (currentExam === ex.key ? ' active' : '');
      var attrs = enabled ? '' : ' disabled title="Доступно після наступної ітерації"';
      html += '<button class="' + cls + '" data-exam="' + ex.key + '"' + attrs + '>' +
              u.escapeHtml(ex.title) + '</button>';
    }
    html += '</div>';

    if (!hasAnyContent(currentExam)) {
      html += '<div class="banner warning">Учбові матеріали для <strong>' +
              u.escapeHtml(currentExam) + '</strong> ще не додано в цьому варіанті.</div>';
      root.innerHTML = html;
      bindTopTabs();
      return;
    }

    // Mode toggle (playbook ↔ course)
    var hasC = hasCourse(currentExam);
    var hasP = hasPlaybook(currentExam);
    if (hasC && hasP) {
      html += '<div class="mode-toggle" data-role="mode-toggle">';
      html += '<button class="mode-btn ' + (currentMode === 'playbook' ? 'active' : '') + '" data-mode="playbook"> Playbook</button>';
      html += '<button class="mode-btn ' + (currentMode === 'course' ? 'active' : '') + '" data-mode="course"> Глибокий курс</button>';
      html += '</div>';
    } else if (hasC && !hasP) {
      currentMode = 'course';
    } else {
      currentMode = 'playbook';
    }

    if (currentMode === 'course' && hasC) {
      html += renderCourse();
    } else {
      html += renderPlaybook();
    }

    root.innerHTML = html;
    bindTopTabs();
    bindModeToggle();
    bindSectionNav();
    bindAccordion();
    if (currentMode === 'playbook') {
      var ply = window.EVI_DATA.theory[currentExam];
      var sec = ply.sections[currentSection] || ply.sections[0];
      bindFlashcards(sec);
    }
    bindLessonNav();
  }

  // ---------- PLAYBOOK ----------
  function renderPlaybook() {
    var theory = window.EVI_DATA.theory[currentExam];
    if (currentSection >= theory.sections.length) currentSection = 0;
    var section = theory.sections[currentSection];

    var html = '<div class="theory-layout">';
    html += '<aside class="theory-sidebar"><nav data-role="section-nav">';
    for (var s = 0; s < theory.sections.length; s++) {
      var sec = theory.sections[s];
      var acls = currentSection === s ? 'active' : '';
      html += '<a href="javascript:void(0);" class="' + acls + '" data-section="' + s + '">' +
              u.escapeHtml(sec.title) + '</a>';
    }
    html += '</nav></aside>';
    html += '<div class="theory-content">';
    html += '<h2>' + u.escapeHtml(section.title) + '</h2>';
    html += renderSectionAccordion(section);
    html += '</div></div>';
    return html;
  }

  function renderSectionAccordion(section) {
    var html = '<div class="accordion">';
    if (section.summary) html += accItem('Конспект', renderSummary(section.summary), true);
    if (section.glossary && section.glossary.length) html += accItem('Глосарій термінів', renderGlossary(section.glossary), false);
    if (section.cards && section.cards.length) html += accItem('Шпаргалки-картки (' + section.cards.length + ')', renderCards(section.cards), false);
    if (section.lifehacks && section.lifehacks.length) html += accItem('Лайфхаки і пастки', renderLifehacks(section.lifehacks), false);
    return html + '</div>';
  }
  function accItem(title, body, open) {
    return '<div class="acc-item' + (open ? ' open' : '') + '">' +
           '<button class="acc-head" data-role="acc-toggle">' + u.escapeHtml(title) + '<span class="acc-chevron"></span></button>' +
           '<div class="acc-body">' + body + '</div></div>';
  }
  function renderSummary(summary) {
    if (typeof summary === 'string') return '<div>' + summary + '</div>';
    if (Array.isArray(summary)) {
      return summary.map(function (b) {
        if (b.type === 'p') return '<p>' + b.text + '</p>';
        if (b.type === 'h') return '<h4>' + u.escapeHtml(b.text) + '</h4>';
        if (b.type === 'ul') return '<ul>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul>';
        if (b.type === 'ol') return '<ol>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ol>';
        if (b.type === 'ascii') return App.renderers.getAscii(b.key);
        if (b.type === 'note') return '<div class="banner info">' + b.text + '</div>';
        return '';
      }).join('');
    }
    return '';
  }
  function renderGlossary(glossary) {
    var rows = glossary.map(function (g) {
      return '<tr><th>' + u.escapeHtml(g.term) + '</th><td>' + g.def + '</td></tr>';
    }).join('');
    return '<table class="glossary-table"><tbody>' + rows + '</tbody></table>';
  }
  function renderCards(cards) {
    if (!cards.length) return '';
    return '<div data-role="flashcards-holder">' + renderFlashcardsBody(cards) + '</div>';
  }
  function renderFlashcardsBody(cards) {
    flashState.idx = u.clamp(flashState.idx || 0, 0, cards.length - 1);
    var c = cards[flashState.idx];
    var flippedCls = flashState.flipped ? ' flipped' : '';
    return '<div class="flashcard' + flippedCls + '" data-role="flashcard">' +
           '<div class="flashcard-inner">' +
           '<div class="flashcard-side front"><div>' + c.front + '</div></div>' +
           '<div class="flashcard-side back"><div>' + c.back + '</div></div>' +
           '</div></div>' +
           '<div class="flashcard-nav">' +
           '<button class="btn sm" data-role="card-prev">← Попередня</button>' +
           '<span class="muted small">' + (flashState.idx + 1) + ' з ' + cards.length + ' · клік щоб перевернути</span>' +
           '<button class="btn sm" data-role="card-next">Наступна →</button>' +
           '</div>';
  }
  function renderLifehacks(lifehacks) {
    var items = lifehacks.map(function (lh) {
      var h = '<li>';
      if (lh.title) h += '<strong>' + u.escapeHtml(lh.title) + '</strong> — ';
      h += lh.text;
      if (lh.source) h += ' <span class="muted tiny">(джерело: ' + u.escapeHtml(lh.source) + ')</span>';
      h += '</li>';
      return h;
    }).join('');
    return '<ul class="lifehack-list">' + items + '</ul>';
  }

  // ---------- COURSE ----------
  function renderCourse() {
    var courseData = window.EVI_DATA.course[currentExam];
    var lessonKeys = Object.keys(courseData);
    if (!currentLessonKey || !courseData[currentLessonKey]) currentLessonKey = lessonKeys[0];

    var html = '<div class="theory-layout">';
    html += '<aside class="theory-sidebar"><nav data-role="lesson-nav">';
    html += '<div class="muted small" style="padding: 0 12px 8px;"> Уроки курсу</div>';
    for (var i = 0; i < lessonKeys.length; i++) {
      var lk = lessonKeys[i];
      var lesson = courseData[lk];
      var acls = currentLessonKey === lk ? 'active' : '';
      html += '<a href="javascript:void(0);" class="' + acls + '" data-lesson="' + lk + '">' +
              '<span class="muted small">№' + (i + 1) + '</span> ' + u.escapeHtml(lesson.title) + '</a>';
    }
    html += '</nav></aside>';
    html += '<div class="theory-content">';
    html += App.courseRenderer.renderLesson(courseData[currentLessonKey]);
    html += '</div></div>';
    return html;
  }

  // ---------- BIND ----------
  function bindTopTabs() {
    u.qsa('[data-role="exam-tabs"] button').forEach(function (btn) {
      if (btn.disabled) return;
      u.on(btn, 'click', function () {
        currentExam = btn.getAttribute('data-exam');
        currentSection = 0;
        currentLessonKey = null;
        flashState = { idx: 0, flipped: false };
        // не змінюємо currentMode — користувач сам перемикає
        if (currentMode === 'course' && !hasCourse(currentExam)) currentMode = 'playbook';
        render();
      });
    });
  }
  function bindModeToggle() {
    u.qsa('[data-role="mode-toggle"] button').forEach(function (btn) {
      u.on(btn, 'click', function () {
        currentMode = btn.getAttribute('data-mode');
        currentSection = 0;
        currentLessonKey = null;
        render();
      });
    });
  }
  function bindSectionNav() {
    u.qsa('[data-role="section-nav"] a').forEach(function (a) {
      u.on(a, 'click', function () {
        currentSection = parseInt(a.getAttribute('data-section'), 10);
        flashState = { idx: 0, flipped: false };
        render();
      });
    });
  }
  function bindLessonNav() {
    u.qsa('[data-role="lesson-nav"] a').forEach(function (a) {
      u.on(a, 'click', function () {
        currentLessonKey = a.getAttribute('data-lesson');
        render();
        // прокрутка вгору
        var content = u.qs('.theory-content');
        if (content) content.scrollTop = 0;
        window.scrollTo(0, 0);
      });
    });
  }
  function bindAccordion() {
    u.qsa('[data-role="acc-toggle"]').forEach(function (btn) {
      u.on(btn, 'click', function () { btn.parentNode.classList.toggle('open'); });
    });
  }
  function bindFlashcards(section) {
    if (!section || !section.cards || !section.cards.length) return;
    var cards = section.cards;

    function rebind() {
      var cardEl = u.qs('[data-role="flashcard"]');
      if (cardEl) u.on(cardEl, 'click', function () {
        flashState.flipped = !flashState.flipped;
        cardEl.classList.toggle('flipped');
      });
      var prevBtn = u.qs('[data-role="card-prev"]');
      var nextBtn = u.qs('[data-role="card-next"]');
      if (prevBtn) u.on(prevBtn, 'click', function () {
        flashState.idx = (flashState.idx - 1 + cards.length) % cards.length;
        flashState.flipped = false;
        refreshFlashcards();
      });
      if (nextBtn) u.on(nextBtn, 'click', function () {
        flashState.idx = (flashState.idx + 1) % cards.length;
        flashState.flipped = false;
        refreshFlashcards();
      });
    }

    function refreshFlashcards() {
      var holder = u.qs('[data-role="flashcards-holder"]');
      if (!holder) return;
      holder.innerHTML = renderFlashcardsBody(cards);
      rebind();
    }

    rebind();
  }

  App.theory = { init: init };
})();
