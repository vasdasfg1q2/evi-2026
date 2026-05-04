/* renderers.js — рендерять кожен тип завдання у HTML.
   Mode: 'exam' | 'training' | 'review'
   - exam: тільки введення відповіді, без розкриття правильності
   - training: розкриваємо правильність + повний розбір після кнопки "Перевірити"
   - review: повністю розкритий розбір (для result.html)
*/
(function () {
  var App = window.App;
  var DATA = window.EVI_DATA;
  var u = App.util;

  var ERROR_LABELS = {
    inattention:  'неуважність',
    knowledge:    'незнання',
    logic:        'логічна помилка',
    concept:      'концептуальна помилка',
    calculation:  'обчислювальна помилка'
  };

  function getAscii(key) {
    if (!key) return '';
    var content = (DATA.ascii || {})[key];
    if (!content) return '';
    return '<pre class="ascii-block">' + u.escapeHtml(content) + '</pre>';
  }

  function renderErrorTypeLabel(errorType) {
    if (!errorType) return '';
    var label = ERROR_LABELS[errorType] || errorType;
    return '<span class="error-type-label">! Тип: ' + u.escapeHtml(label) + '</span>';
  }

  function renderLifehack(text) {
    if (!text) return '';
    return '<div class="lifehack">' + u.escapeHtml(text) + '</div>';
  }

  function renderHintBlock(text) {
    if (!text) return '<div class="hint-block"><strong>Підказка:</strong> для цього завдання немає окремого лайфхаку. Спробуй виключити явно неправильні варіанти.</div>';
    return '<div class="hint-block"><strong>Підказка:</strong> ' + u.escapeHtml(text) + '</div>';
  }

  function renderDistractors(distractors, choices, given, correct) {
    if (!distractors) return '';
    var rows = '';
    var keys = Object.keys(distractors);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k === correct) continue;
      var d = distractors[k];
      var choiceText = '';
      for (var c = 0; c < (choices || []).length; c++) {
        if (choices[c].id === k) { choiceText = choices[c].text; break; }
      }
      var marker = (k === given) ? '(твоя відповідь) ' : '';
      rows += '<div class="distractor"><span class="letter">' + u.escapeHtml(k) + '</span>' +
              (choiceText ? '<em>' + u.escapeHtml(choiceText) + '</em> — ' : '') +
              u.escapeHtml(marker + d.why_wrong) + '</div>';
    }
    return rows ? '<div class="distractors"><div class="muted small strong">Чому інші варіанти неправильні:</div>' + rows + '</div>' : '';
  }

  // ---------- SINGLE ----------
  function renderSingle(q, mode, answer, isFullyCorrect) {
    var given = answer && answer.choice;
    var revealed = (mode === 'training' && answer && answer.checked) || mode === 'review';

    var html = '';
    if (q.ascii) html += getAscii(q.ascii);
    html += '<div class="q-prompt">' + u.escapeHtml(q.prompt) + '</div>';

    html += '<ul class="choice-list" data-role="choices" data-qid="' + u.escapeHtml(q.id) + '">';
    for (var i = 0; i < q.choices.length; i++) {
      var ch = q.choices[i];
      var cls = 'choice-row';
      if (revealed) {
        cls += ' disabled';
        if (ch.id === q.correct) cls += ' correct';
        else if (ch.id === given) cls += ' incorrect';
      } else if (ch.id === given) {
        cls += ' selected';
      }
      html += '<li class="' + cls + '" data-choice="' + u.escapeHtml(ch.id) + '">' +
              '<span class="choice-letter">' + u.escapeHtml(ch.id) + '</span>' +
              '<span>' + u.escapeHtml(ch.text) + '</span></li>';
    }
    html += '</ul>';

    if (mode === 'training' && answer && answer.hintUsed && !revealed) {
      html += renderHintBlock(q.lifehack);
    }
    if (revealed) html += renderExplanation(q, given);
    return html;
  }

  // ---------- GAP-FILL / CLOZE ----------
  function renderGapBased(q, mode, answer) {
    var fills = (answer && answer.fills) || {};
    var revealed = (mode === 'training' && answer && answer.checked) || mode === 'review';

    var html = '';
    var sourceText = q.type === 'cloze' ? q.passage : q.microtext;

    function makeFill(key) {
      var u2 = fills[key];
      if (u2 == null) return null;
      var label = '';
      for (var g = 0; g < q.gaps.length; g++) {
        if (q.gaps[g].key !== key) continue;
        var gap = q.gaps[g];
        for (var c = 0; c < gap.choices.length; c++) {
          if (gap.choices[c].id === u2) { label = gap.choices[c].text; break; }
        }
        if (revealed) {
          return { text: label || u2, state: u2 === gap.correct ? 'correct' : 'incorrect' };
        }
        return { text: label || u2, state: null };
      }
      return null;
    }

    html += '<div class="q-prompt">' + u.renderMicrotext(sourceText, q.gaps, makeFill) + '</div>';

    // блоки вибору для кожного пропуску
    for (var i = 0; i < q.gaps.length; i++) {
      var g = q.gaps[i];
      var picked = fills[g.key];

      html += '<div class="gap-block">';
      html += '<div class="gap-label">Пропуск ' + u.escapeHtml(g.key) + ':</div>';
      html += '<ul class="choice-list" data-role="gap-choices" data-qid="' + u.escapeHtml(q.id) + '" data-gap="' + u.escapeHtml(g.key) + '">';
      for (var j = 0; j < g.choices.length; j++) {
        var ch = g.choices[j];
        var cls = 'choice-row';
        if (revealed) {
          cls += ' disabled';
          if (ch.id === g.correct) cls += ' correct';
          else if (ch.id === picked) cls += ' incorrect';
        } else if (ch.id === picked) {
          cls += ' selected';
        }
        html += '<li class="' + cls + '" data-choice="' + u.escapeHtml(ch.id) + '">' +
                '<span class="choice-letter">' + u.escapeHtml(ch.id) + '</span>' +
                '<span>' + u.escapeHtml(ch.text) + '</span></li>';
      }
      html += '</ul>';

      if (mode === 'training' && answer && answer.hintUsed && !revealed) {
        html += renderHintBlock(g.lifehack || q.lifehack);
      }
      if (revealed) {
        html += '<div class="explanation"><h4>Пояснення</h4>' +
                '<div>' + u.escapeHtml(g.explanation || '') + '</div>' +
                renderDistractors(g.distractors, g.choices, picked, g.correct) +
                renderErrorTypeLabel(g.errorType) +
                renderLifehack(g.lifehack) +
                '</div>';
      }
      html += '</div>';
    }

    return html;
  }

  // ---------- MATCHING ----------
  function renderMatching(q, mode, answer) {
    var pairs = (answer && answer.pairs) || {};
    var revealed = (mode === 'training' && answer && answer.checked) || mode === 'review';

    var html = '';
    if (q.instruction) html += '<div class="q-prompt"><em>' + u.escapeHtml(q.instruction) + '</em></div>';

    html += '<div class="matching-wrap">';

    // лівий стовпчик — левi items (заголовки)
    html += '<div class="matching-list"><div class="muted small strong">Заголовки (A–' +
            String.fromCharCode(64 + q.leftItems.length) + '):</div>';
    for (var i = 0; i < q.leftItems.length; i++) {
      var li = q.leftItems[i];
      html += '<div class="matching-item"><span class="key">' + u.escapeHtml(li.id) + '.</span>' +
              u.escapeHtml(li.text) + '</div>';
    }
    html += '</div>';

    // правий стовпчик — параграфи + select
    html += '<div class="matching-list"><div class="muted small strong">Параграфи (1–' +
            q.rightItems.length + '):</div>';
    for (var k = 0; k < q.rightItems.length; k++) {
      var ri = q.rightItems[k];
      var picked = pairs[ri.id];
      var stateBadge = '';
      if (revealed) {
        var ok = picked === q.correct[ri.id];
        stateBadge = ok
          ? '<span class="badge success">+ ' + u.escapeHtml(q.correct[ri.id]) + '</span>'
          : '<span class="badge danger">− обрано: ' + u.escapeHtml(picked || '—') +
            ', правильно: ' + u.escapeHtml(q.correct[ri.id]) + '</span>';
      }

      html += '<div class="matching-item"><span class="key">' + u.escapeHtml(ri.id) + '.</span>' +
              u.escapeHtml(ri.text);

      if (!revealed) {
        html += '<select class="matching-select" data-role="match-pick" data-qid="' + u.escapeHtml(q.id) +
                '" data-right="' + u.escapeHtml(ri.id) + '">';
        html += '<option value="">— оберіть заголовок —</option>';
        for (var m = 0; m < q.leftItems.length; m++) {
          var sel = q.leftItems[m].id === picked ? ' selected' : '';
          html += '<option value="' + u.escapeHtml(q.leftItems[m].id) + '"' + sel + '>' +
                  u.escapeHtml(q.leftItems[m].id) + '</option>';
        }
        html += '</select>';
      } else {
        html += '<div style="margin-top:8px;">' + stateBadge + '</div>';
      }
      html += '</div>';
    }
    html += '</div>';

    html += '</div>'; // /matching-wrap

    if (mode === 'training' && answer && answer.hintUsed && !revealed) {
      html += renderHintBlock(q.lifehack);
    }
    if (revealed) {
      var rowsHtml = '';
      var rk = Object.keys(q.correct);
      for (var r = 0; r < rk.length; r++) {
        var rid = rk[r];
        rowsHtml += '<li><strong>' + u.escapeHtml(rid) + ' → ' + u.escapeHtml(q.correct[rid]) + '</strong>: ' +
                    u.escapeHtml((q.explanationPerPair || {})[rid] || '') + '</li>';
      }
      html += '<div class="explanation"><h4>Розбір по парах</h4><ul>' + rowsHtml + '</ul>' +
              renderErrorTypeLabel(q.errorType) +
              renderLifehack(q.lifehack) + '</div>';
    }

    return html;
  }

  // ---------- CASE ----------
  function renderCase(q, mode, answer) {
    var subAnswers = (answer && answer.subAnswers) || {};
    var revealed = (mode === 'training' && answer && answer.checked) || mode === 'review';

    var html = '';
    html += '<div class="case-text">' + u.escapeHtml(q.caseText) + '</div>';
    if (q.caseAscii) html += getAscii(q.caseAscii);

    for (var i = 0; i < q.subQuestions.length; i++) {
      var sq = q.subQuestions[i];
      var sk = String(i);
      var sa = subAnswers[sk] || {};
      var given = sa.choice;

      html += '<div class="subq-block"><div class="subq-label">Підпитання ' + (i + 1) + ' з ' + q.subQuestions.length + '</div>';
      html += '<div class="q-prompt">' + u.escapeHtml(sq.prompt) + '</div>';
      html += '<ul class="choice-list" data-role="case-choices" data-qid="' + u.escapeHtml(q.id) +
              '" data-sub="' + sk + '">';
      for (var j = 0; j < sq.choices.length; j++) {
        var ch = sq.choices[j];
        var cls = 'choice-row';
        if (revealed) {
          cls += ' disabled';
          if (ch.id === sq.correct) cls += ' correct';
          else if (ch.id === given) cls += ' incorrect';
        } else if (ch.id === given) {
          cls += ' selected';
        }
        html += '<li class="' + cls + '" data-choice="' + u.escapeHtml(ch.id) + '">' +
                '<span class="choice-letter">' + u.escapeHtml(ch.id) + '</span>' +
                '<span>' + u.escapeHtml(ch.text) + '</span></li>';
      }
      html += '</ul>';

      if (mode === 'training' && answer && answer.hintUsed && !revealed) {
        html += renderHintBlock(sq.lifehack || q.lifehack);
      }
      if (revealed) {
        html += '<div class="explanation"><h4>Пояснення</h4><div>' + u.escapeHtml(sq.explanation || '') + '</div>' +
                renderDistractors(sq.distractors, sq.choices, given, sq.correct) +
                renderErrorTypeLabel(sq.errorType) +
                renderLifehack(sq.lifehack) + '</div>';
      }
      html += '</div>';
    }
    return html;
  }

  // загальне пояснення для single
  function renderExplanation(q, given) {
    var html = '<div class="explanation"><h4>Пояснення</h4><div>' + u.escapeHtml(q.explanation || '') + '</div>';
    if (q.asciiExplanation) html += getAscii(q.asciiExplanation);
    html += renderDistractors(q.distractors, q.choices, given, q.correct);
    html += renderErrorTypeLabel(q.errorType);
    html += renderLifehack(q.lifehack);
    html += '</div>';
    return html;
  }

  function renderQuestion(q, mode, answer) {
    if (!q) return '<div class="banner danger">Не знайдено завдання.</div>';
    switch (q.type) {
      case 'single':   return renderSingle(q, mode, answer);
      case 'gap-fill': return renderGapBased(q, mode, answer);
      case 'cloze':    return renderGapBased(q, mode, answer);
      case 'matching': return renderMatching(q, mode, answer);
      case 'case':     return renderCase(q, mode, answer);
      default:         return '<div class="banner danger">Невідомий тип завдання: ' + u.escapeHtml(q.type) + '</div>';
    }
  }

  // ----- допоміжне для навігатору -----
  function answerStatus(q, answer) {
    if (!answer) return 'empty';
    if (answer.marked) return 'marked';

    if (q.type === 'single') {
      return answer.choice ? 'answered' : 'empty';
    }
    if (q.type === 'gap-fill' || q.type === 'cloze') {
      var fills = answer.fills || {};
      var any = false, all = true;
      for (var i = 0; i < q.gaps.length; i++) {
        if (fills[q.gaps[i].key]) any = true; else all = false;
      }
      return all ? 'answered' : (any ? 'marked' : 'empty');
    }
    if (q.type === 'matching') {
      var pairs = answer.pairs || {};
      var any2 = false, all2 = true;
      var keys = Object.keys(q.correct);
      for (var k = 0; k < keys.length; k++) {
        if (pairs[keys[k]]) any2 = true; else all2 = false;
      }
      return all2 ? 'answered' : (any2 ? 'marked' : 'empty');
    }
    if (q.type === 'case') {
      var sa = answer.subAnswers || {};
      var any3 = false, all3 = true;
      for (var s = 0; s < q.subQuestions.length; s++) {
        if (sa[s] && sa[s].choice) any3 = true; else all3 = false;
      }
      return all3 ? 'answered' : (any3 ? 'marked' : 'empty');
    }
    return 'empty';
  }

  App.renderers = {
    renderQuestion: renderQuestion,
    renderExplanation: renderExplanation,
    renderHintBlock: renderHintBlock,
    answerStatus: answerStatus,
    getAscii: getAscii,
    ERROR_LABELS: ERROR_LABELS
  };
})();
