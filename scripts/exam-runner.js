/* exam-runner.js — управління іспитом і тренуванням.
   Стейн зберігає: відповіді по qid, поточний індекс, час старту, прапор finished. */
(function () {
  var App = window.App;
  var u = App.util;

  var state = null;
  var examData = null;
  var blockIdx = 0;       // поточний блок (для ЄВІ — 0=ТЗНК, 1=Англ)
  var qIdx = 0;           // поточне завдання у блоці
  var mode = 'training';
  var timerHandle = null;
  var autosaveHandle = null;
  var beforeUnloadHandler = null;

  function init() {
    var q = u.getQuery();
    var type = q.type || 'evi';
    var variant = parseInt(q.variant || '1', 10) || 1;
    mode = (q.mode === 'exam') ? 'exam' : 'training';
    var startBlock = q.block ? parseInt(q.block, 10) : 0;

    examData = App.store.getExamData(type, variant);
    if (!examData) {
      u.qs('#exam-root').innerHTML =
        '<div class="banner danger">Варіант не знайдено: <strong>' + u.escapeHtml(type) +
        ' v' + variant + '</strong>. <a href="index.html">Повернутися на головну</a></div>';
      return;
    }

    blockIdx = u.clamp(startBlock, 0, examData.blocks.length - 1);

    if (mode === 'exam') {
      var saved = App.store.loadState(type, variant);
      if (saved && saved.started && !saved.finished) {
        showResumeModal(saved);
      } else {
        showStartModal();
      }
    } else {
      // тренування — починаємо одразу, без таймера, стан зберігаємо щоб не втратити
      var savedT = App.store.loadState(type, variant);
      state = savedT && savedT.mode === 'training' ? savedT : freshState('training');
      qIdx = state.lastIdx && state.lastIdx[blockIdx] != null ? state.lastIdx[blockIdx] : 0;
      render();
    }
  }

  function freshState(modeArg) {
    return {
      type: examData.type,
      variant: examData.variant,
      mode: modeArg,
      timeMinutes: examData.timeMinutes,
      startedAt: null,
      started: false,
      finished: false,
      answers: {},        // qid → answer obj
      marked: {},         // qid → true
      lastIdx: {}         // blockIdx → qIdx
    };
  }

  function showStartModal() {
    var html =
      '<div class="modal-overlay" data-role="start-modal">' +
      '<div class="modal">' +
      '<h2>Розпочати іспит?</h2>' +
      '<p><strong>' + u.escapeHtml(examData.title) + '</strong>, варіант ' + examData.variant + '</p>' +
      '<p>Загальний час: <strong>' + examData.timeMinutes + ' хвилин</strong>. ' +
      'Таймер не зупиняється. Після початку перерви не передбачено.</p>';
    if (examData.blocks.length > 1) {
      html += '<p>Іспит складається з ' + examData.blocks.length + ' блоків. ' +
              'Розподіл часу між блоками — на твій розсуд.</p>';
    }
    html +=
      '<div class="actions">' +
      '<a href="index.html" class="btn">Скасувати</a>' +
      '<button class="btn primary" data-role="start-btn">Почати</button>' +
      '</div></div></div>';
    u.qs('#exam-root').innerHTML = html;
    u.on(u.qs('[data-role="start-btn"]'), 'click', startExam);
  }

  function showResumeModal(saved) {
    var elapsed = Date.now() - saved.startedAt;
    var remain = saved.timeMinutes * 60 * 1000 - elapsed;
    var text = remain > 0
      ? 'Залишилось часу: <strong>' + u.fmtTime(remain) + '</strong>'
      : 'Час вичерпано — будуть зараховані лише дані відповіді.';
    var html =
      '<div class="modal-overlay" data-role="resume-modal">' +
      '<div class="modal">' +
      '<h2>Знайдено незавершений іспит</h2>' +
      '<p>' + u.escapeHtml(examData.title) + ', варіант ' + examData.variant + '</p>' +
      '<p>' + text + '</p>' +
      '<div class="actions">' +
      '<button class="btn" data-role="restart-btn">Почати спочатку</button>' +
      '<button class="btn primary" data-role="resume-btn">Продовжити</button>' +
      '</div></div></div>';
    u.qs('#exam-root').innerHTML = html;
    u.on(u.qs('[data-role="resume-btn"]'), 'click', function () {
      state = saved;
      blockIdx = state.lastBlockIdx || 0;
      qIdx = (state.lastIdx && state.lastIdx[blockIdx]) || 0;
      startTickers();
      render();
    });
    u.on(u.qs('[data-role="restart-btn"]'), 'click', function () {
      App.store.clearState(examData.type, examData.variant);
      showStartModal();
    });
  }

  function startExam() {
    state = freshState('exam');
    state.startedAt = Date.now();
    state.started = true;
    state.lastBlockIdx = 0;
    blockIdx = 0;
    qIdx = 0;
    App.store.saveState(examData.type, examData.variant, state);
    startTickers();
    render();
  }

  function startTickers() {
    if (mode !== 'exam') return;
    if (timerHandle) clearInterval(timerHandle);
    timerHandle = setInterval(updateTimer, App.config.TIMER_TICK_MS);

    if (autosaveHandle) clearInterval(autosaveHandle);
    autosaveHandle = setInterval(function () {
      saveProgress();
    }, App.config.AUTOSAVE_MS);

    beforeUnloadHandler = function (e) {
      if (state && state.started && !state.finished) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', beforeUnloadHandler);
  }

  function stopTickers() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    if (autosaveHandle) { clearInterval(autosaveHandle); autosaveHandle = null; }
    if (beforeUnloadHandler) {
      window.removeEventListener('beforeunload', beforeUnloadHandler);
      beforeUnloadHandler = null;
    }
  }

  function saveProgress() {
    if (!state) return;
    state.lastBlockIdx = blockIdx;
    state.lastIdx = state.lastIdx || {};
    state.lastIdx[blockIdx] = qIdx;
    App.store.saveState(examData.type, examData.variant, state);
  }

  function updateTimer() {
    if (!state || !state.startedAt) return;
    var elapsed = Date.now() - state.startedAt;
    var remain = state.timeMinutes * 60 * 1000 - elapsed;
    var el = u.qs('[data-role="timer"]');
    if (!el) return;
    el.textContent = '⏱ ' + u.fmtTime(Math.max(0, remain));
    el.classList.remove('warning', 'danger');
    if (remain <= App.config.DANGER_MIN * 60 * 1000) el.classList.add('danger');
    else if (remain <= App.config.WARNING_MIN * 60 * 1000) el.classList.add('warning');

    if (remain <= 0) finalize(true);
  }

  // ---------- Рендер ----------
  function currentBlock() { return examData.blocks[blockIdx]; }
  function currentQuestion() { return currentBlock().questions[qIdx]; }

  function render() {
    var root = u.qs('#exam-root');
    var html = '';

    html += renderTopbar();

    html += '<div class="exam-layout">';
    html += '<div class="exam-main">';
    html += '<div class="question-shell" data-role="question-shell">';
    html += renderQuestionMeta();
    var q = currentQuestion();
    html += App.renderers.renderQuestion(q, mode, state.answers[q.id]);
    html += renderActionsBar();
    html += '</div>';
    html += '</div>';

    html += '<aside class="exam-side">';
    html += renderNavigator();
    html += '</aside>';
    html += '</div>';

    root.innerHTML = html;
    bindHandlers();
    if (mode === 'exam') updateTimer();
  }

  function renderTopbar() {
    var t = examData.title + (examData.variant ? ' — варіант ' + examData.variant : '');
    var subInfo = currentBlock().title;
    var html = '<div class="exam-topbar">';
    html += '<div class="info"><div class="title">' + u.escapeHtml(t) + '</div>' +
            '<div class="sub">' + u.escapeHtml(subInfo) + ' · ' +
            u.escapeHtml(mode === 'exam' ? 'Режим: іспит' : 'Режим: тренування') + '</div></div>';

    if (examData.blocks.length > 1) {
      html += '<div class="block-switcher" data-role="block-switcher">';
      for (var i = 0; i < examData.blocks.length; i++) {
        var b = examData.blocks[i];
        html += '<button data-block="' + i + '"' + (i === blockIdx ? ' class="active"' : '') + '>' +
                u.escapeHtml(b.key === 'tznk' ? 'ТЗНК' : (b.key === 'eng' ? 'Англ.' : b.title)) +
                '</button>';
      }
      html += '</div>';
    }

    if (mode === 'exam') {
      html += '<div class="timer" data-role="timer">⏱ --:--</div>';
    } else {
      html += '<a href="index.html" class="btn ghost sm">← На головну</a>';
    }

    html += '</div>';
    return html;
  }

  function renderQuestionMeta() {
    var q = currentQuestion();
    var section = '';
    var bs = currentBlock().sections || [];
    for (var i = 0; i < bs.length; i++) {
      if (bs[i].key === q.section) { section = bs[i].title; break; }
    }
    var marked = state.marked[q.id];
    var html = '<div class="q-meta">';
    html += '<span class="badge primary">Завдання ' + (qIdx + 1) + ' з ' + currentBlock().questions.length + '</span>';
    if (section) html += '<span class="badge">' + u.escapeHtml(section) + '</span>';
    if (marked) html += '<span class="badge warning">• Позначено</span>';
    html += '</div>';
    return html;
  }

  function renderActionsBar() {
    var html = '<div class="exam-actions">';
    html += '<button class="btn" data-role="prev"' + (qIdx === 0 ? ' disabled' : '') + '>← Попереднє</button>';
    html += '<button class="btn" data-role="mark">• Позначити</button>';

    if (mode === 'training') {
      var ans = state.answers[currentQuestion().id];
      if (!ans || !ans.checked) {
        if (!ans || !ans.hintUsed) {
          html += '<button class="btn ghost" data-role="hint" title="Показати лайфхак для цього завдання, не розкриваючи відповідь"> Підказка</button>';
        }
        html += '<button class="btn primary" data-role="check">Перевірити</button>';
      }
    }

    var isLast = qIdx === currentBlock().questions.length - 1;
    if (mode === 'exam') {
      var isLastBlock = blockIdx === examData.blocks.length - 1;
      if (isLast && isLastBlock) {
        html += '<button class="btn success" data-role="finish">Завершити іспит</button>';
      } else {
        html += '<button class="btn primary" data-role="next">Наступне →</button>';
      }
    } else {
      if (!isLast) html += '<button class="btn primary" data-role="next">Наступне →</button>';
      else html += '<a href="index.html" class="btn primary">Завершити тренування</a>';
    }
    html += '</div>';
    return html;
  }

  function renderNavigator() {
    var b = currentBlock();
    var html = '<div class="navigator card"><h4>Завдання — ' + u.escapeHtml(b.title) + '</h4>';
    html += '<div class="nav-grid" data-role="nav-grid">';
    for (var i = 0; i < b.questions.length; i++) {
      var q = b.questions[i];
      var ans = state.answers[q.id];
      var s = App.renderers.answerStatus(q, ans);
      var cls = 'nav-cell ' + s;
      if (i === qIdx) cls += ' current';
      html += '<button class="' + cls + '" data-jump="' + i + '">' + (i + 1) + '</button>';
    }
    html += '</div>';
    html += '<div class="nav-legend">' +
      '<span><span class="swatch" style="background: var(--c-success-soft); border:1px solid var(--c-success);"></span>відповідь</span>' +
      '<span><span class="swatch" style="background: var(--c-marked-soft); border:1px solid var(--c-marked);"></span>часткова</span>' +
      '<span><span class="swatch" style="background: var(--c-surface-2); border:1px solid var(--c-border);"></span>порожньо</span>' +
      '</div>';
    if (mode === 'exam') {
      html += '<div style="margin-top:12px;"><button class="btn danger sm" style="width:100%;" data-role="finish">Завершити іспит</button></div>';
    }
    html += '</div>';
    return html;
  }

  // ---------- Зв'язування подій ----------
  function bindHandlers() {
    // вибір варіанту single
    u.qsa('[data-role="choices"] .choice-row').forEach(function (li) {
      u.on(li, 'click', function () {
        if (li.classList.contains('disabled')) return;
        var qid = li.parentNode.getAttribute('data-qid');
        var choice = li.getAttribute('data-choice');
        recordAnswer(qid, { choice: choice });
        // підкреслити
        u.qsa('.choice-row', li.parentNode).forEach(function (x) { x.classList.remove('selected'); });
        li.classList.add('selected');
      });
    });

    // gap-fill / cloze
    u.qsa('[data-role="gap-choices"] .choice-row').forEach(function (li) {
      u.on(li, 'click', function () {
        if (li.classList.contains('disabled')) return;
        var ul = li.parentNode;
        var qid = ul.getAttribute('data-qid');
        var gapKey = ul.getAttribute('data-gap');
        var choice = li.getAttribute('data-choice');
        var prev = state.answers[qid] || {};
        prev.fills = prev.fills || {};
        prev.fills[gapKey] = choice;
        recordAnswer(qid, prev);
        u.qsa('.choice-row', ul).forEach(function (x) { x.classList.remove('selected'); });
        li.classList.add('selected');
        // також оновимо мікротекст вгорі
        renderInPlace();
      });
    });

    // matching
    u.qsa('[data-role="match-pick"]').forEach(function (sel) {
      u.on(sel, 'change', function () {
        var qid = sel.getAttribute('data-qid');
        var rid = sel.getAttribute('data-right');
        var prev = state.answers[qid] || {};
        prev.pairs = prev.pairs || {};
        if (sel.value) prev.pairs[rid] = sel.value;
        else delete prev.pairs[rid];
        recordAnswer(qid, prev);
      });
    });

    // case sub-questions
    u.qsa('[data-role="case-choices"] .choice-row').forEach(function (li) {
      u.on(li, 'click', function () {
        if (li.classList.contains('disabled')) return;
        var ul = li.parentNode;
        var qid = ul.getAttribute('data-qid');
        var sub = ul.getAttribute('data-sub');
        var choice = li.getAttribute('data-choice');
        var prev = state.answers[qid] || {};
        prev.subAnswers = prev.subAnswers || {};
        prev.subAnswers[sub] = { choice: choice };
        recordAnswer(qid, prev);
        u.qsa('.choice-row', ul).forEach(function (x) { x.classList.remove('selected'); });
        li.classList.add('selected');
      });
    });

    // навігація
    u.on(u.qs('[data-role="prev"]'), 'click', function () { jumpDelta(-1); });
    u.on(u.qs('[data-role="next"]'), 'click', function () { jumpDelta(1); });
    u.on(u.qs('[data-role="mark"]'), 'click', function () { toggleMark(); });
    u.on(u.qs('[data-role="check"]'), 'click', function () { checkTraining(); });
    u.on(u.qs('[data-role="hint"]'), 'click', function () { useHint(); });
    u.qsa('[data-role="finish"]').forEach(function (btn) { u.on(btn, 'click', function () { finalize(false); }); });

    u.qsa('[data-jump]').forEach(function (btn) {
      u.on(btn, 'click', function () { jumpTo(parseInt(btn.getAttribute('data-jump'), 10)); });
    });

    // блок-перемикач
    u.qsa('[data-role="block-switcher"] button').forEach(function (btn) {
      u.on(btn, 'click', function () {
        var bi = parseInt(btn.getAttribute('data-block'), 10);
        if (bi === blockIdx) return;
        blockIdx = bi;
        qIdx = (state.lastIdx && state.lastIdx[bi]) || 0;
        saveProgress();
        render();
      });
    });

    // клавіатура
    document.onkeydown = onKey;
  }

  function onKey(e) {
    if (e.target && (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT')) return;
    if (e.key === 'ArrowLeft')  jumpDelta(-1);
    else if (e.key === 'ArrowRight') jumpDelta(1);
    else if (e.key === 'm' || e.key === 'M') toggleMark();
    else if (['1','2','3','4'].indexOf(e.key) >= 0) keyPickChoice(e.key);
  }

  function keyPickChoice(num) {
    var choiceId = ['A','B','C','D'][parseInt(num, 10) - 1];
    var firstList = u.qs('[data-role="choices"], [data-role="case-choices"]');
    if (!firstList) return;
    var li = u.qs('[data-choice="' + choiceId + '"]', firstList);
    if (li && !li.classList.contains('disabled')) li.click();
  }

  function recordAnswer(qid, partial) {
    state.answers[qid] = partial;
    saveProgress();
    // оновити navigator
    refreshNavigator();
  }

  function refreshNavigator() {
    var b = currentBlock();
    var grid = u.qs('[data-role="nav-grid"]');
    if (!grid) return;
    var cells = u.qsa('.nav-cell', grid);
    for (var i = 0; i < b.questions.length; i++) {
      var q = b.questions[i];
      var s = App.renderers.answerStatus(q, state.answers[q.id]);
      var cls = 'nav-cell ' + s;
      if (i === qIdx) cls += ' current';
      if (cells[i]) cells[i].className = cls;
    }
  }

  function renderInPlace() {
    // перерендер тільки тіла question-shell (для оновлення мікротексту)
    var shell = u.qs('[data-role="question-shell"]');
    if (!shell) return;
    var q = currentQuestion();
    shell.innerHTML = renderQuestionMeta() +
                      App.renderers.renderQuestion(q, mode, state.answers[q.id]) +
                      renderActionsBar();
    bindHandlers();
  }

  function jumpDelta(d) {
    var n = currentBlock().questions.length;
    var newIdx = qIdx + d;
    if (newIdx < 0) newIdx = 0;
    if (newIdx >= n) newIdx = n - 1;
    if (newIdx === qIdx) return;
    qIdx = newIdx;
    saveProgress();
    render();
  }

  function jumpTo(idx) {
    if (idx < 0 || idx >= currentBlock().questions.length) return;
    qIdx = idx;
    saveProgress();
    render();
  }

  function toggleMark() {
    var qid = currentQuestion().id;
    state.marked[qid] = !state.marked[qid];
    saveProgress();
    render();
  }

  function checkTraining() {
    var qid = currentQuestion().id;
    var ans = state.answers[qid] || {};
    ans.checked = true;
    state.answers[qid] = ans;
    render();
  }

  function useHint() {
    var qid = currentQuestion().id;
    var ans = state.answers[qid] || {};
    ans.hintUsed = true;
    state.answers[qid] = ans;
    saveProgress();
    render();
  }

  function finalize(byTimeout) {
    if (state.finished) return;
    if (mode === 'exam' && !byTimeout) {
      var unanswered = countUnanswered();
      if (unanswered > 0) {
        if (!window.confirm('Без відповіді залишилось ' + unanswered +
                            ' завдань. Завершити іспит?')) return;
      }
    }
    state.finished = true;
    state.finishedAt = Date.now();
    stopTickers();

    // оцінити і зберегти результат
    var graded = App.scoring.gradeExam(examData, state.answers);
    var result = {
      examType: examData.type,
      variant: examData.variant,
      title: examData.title,
      timeMinutes: examData.timeMinutes,
      startedAt: state.startedAt,
      finishedAt: state.finishedAt,
      graded: graded,
      answers: state.answers,
      marked: state.marked,
      mode: mode
    };
    App.store.saveResult(examData.type, examData.variant, result);
    App.store.clearState(examData.type, examData.variant);

    document.onkeydown = null;
    window.location.replace('result.html?type=' + encodeURIComponent(examData.type) +
                            '&variant=' + examData.variant);
  }

  function countUnanswered() {
    var n = 0;
    for (var b = 0; b < examData.blocks.length; b++) {
      var qs = examData.blocks[b].questions;
      for (var i = 0; i < qs.length; i++) {
        var s = App.renderers.answerStatus(qs[i], state.answers[qs[i].id]);
        if (s === 'empty') n++;
      }
    }
    return n;
  }

  App.runner = { init: init };
})();
