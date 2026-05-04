/* scoring.js — оцінювання сирих балів і перерахунок у шкалу 100-200.
   Підтримує: single, gap-fill (по підзавданнях), matching (по парах),
   case (по subQuestions), cloze (по підзавданнях). */
(function () {
  var App = window.App;
  var DATA = window.EVI_DATA || {};

  function rawToScaled(raw, scaleKey) {
    var sc = (DATA.scales || {})[scaleKey];
    if (!sc) return { scaled: 0, status: 'failed', minRequired: 0 };
    if (raw < sc.minRaw) return { scaled: 0, status: 'failed', minRequired: sc.minRaw, isApproximation: !!sc.isApproximation };

    if (sc.table) {
      var v = sc.table[raw];
      if (v == null) {
        // не повинно статись, але про всяк випадок
        var keys = Object.keys(sc.table).map(Number).sort(function(a,b){return a-b;});
        v = sc.table[keys[keys.length-1]];
      }
      return { scaled: v, status: 'passed', isApproximation: false };
    }

    if (sc.anchors) {
      var a = sc.anchors;
      if (raw >= a[a.length - 1].raw) return { scaled: a[a.length - 1].scaled, status: 'passed', isApproximation: true };
      for (var i = 0; i < a.length - 1; i++) {
        if (raw >= a[i].raw && raw <= a[i + 1].raw) {
          var t = (raw - a[i].raw) / (a[i + 1].raw - a[i].raw);
          return {
            scaled: Math.round(a[i].scaled + t * (a[i + 1].scaled - a[i].scaled)),
            status: 'passed',
            isApproximation: true
          };
        }
      }
    }
    return { scaled: 0, status: 'failed', isApproximation: !!sc.isApproximation };
  }

  // оцінює одне завдання → масив атомарних результатів
  // повертає [{ qid, subKey, isCorrect, isAnswered, errorType, expected, given }]
  function gradeQuestion(q, answer) {
    var out = [];

    if (q.type === 'single') {
      var given = answer && answer.choice;
      var ok = given === q.correct;
      out.push({
        qid: q.id, subKey: null,
        isCorrect: ok, isAnswered: !!given,
        errorType: ok ? null : (q.errorType || 'knowledge'),
        expected: q.correct, given: given || null
      });
      return out;
    }

    if (q.type === 'gap-fill' || q.type === 'cloze') {
      var fills = (answer && answer.fills) || {};
      for (var i = 0; i < q.gaps.length; i++) {
        var g = q.gaps[i];
        var u = fills[g.key];
        var ok2 = u === g.correct;
        out.push({
          qid: q.id, subKey: g.key,
          isCorrect: ok2, isAnswered: u != null,
          errorType: ok2 ? null : (g.errorType || q.errorType || 'knowledge'),
          expected: g.correct, given: u || null
        });
      }
      return out;
    }

    if (q.type === 'matching') {
      var picks = (answer && answer.pairs) || {};
      var keys = Object.keys(q.correct);
      for (var j = 0; j < keys.length; j++) {
        var k = keys[j];
        var p = picks[k];
        var ok3 = p === q.correct[k];
        out.push({
          qid: q.id, subKey: k,
          isCorrect: ok3, isAnswered: p != null,
          errorType: ok3 ? null : (q.errorType || 'inattention'),
          expected: q.correct[k], given: p || null
        });
      }
      return out;
    }

    if (q.type === 'case') {
      var subAnswers = (answer && answer.subAnswers) || {};
      for (var s = 0; s < q.subQuestions.length; s++) {
        var sq = q.subQuestions[s];
        var sk = String(s);
        var sa = subAnswers[sk] || {};
        var ok4 = sa.choice === sq.correct;
        out.push({
          qid: q.id, subKey: sk,
          isCorrect: ok4, isAnswered: !!sa.choice,
          errorType: ok4 ? null : (sq.errorType || q.errorType || 'logic'),
          expected: sq.correct, given: sa.choice || null
        });
      }
      return out;
    }

    return out;
  }

  // оцінює один блок (масив завдань + answers map)
  function gradeBlock(block, answersMap) {
    var perQuestion = [];
    var rawTotal = 0;
    var perSection = {};
    var errorCounts = { inattention:0, knowledge:0, logic:0, concept:0, calculation:0 };

    var qList = block.questions || [];

    // сума атомарних балів за секціями
    for (var i = 0; i < qList.length; i++) {
      var q = qList[i];
      var atoms = gradeQuestion(q, answersMap ? answersMap[q.id] : null);
      var qCorrect = 0, qTotal = atoms.length;
      var anyAnswered = false;
      for (var a = 0; a < atoms.length; a++) {
        if (atoms[a].isCorrect) { qCorrect++; rawTotal++; }
        if (atoms[a].isAnswered) anyAnswered = true;
        if (atoms[a].errorType && errorCounts[atoms[a].errorType] != null) {
          errorCounts[atoms[a].errorType]++;
        }
      }
      var sectionKey = q.section || 'main';
      if (!perSection[sectionKey]) perSection[sectionKey] = { correct: 0, total: 0 };
      perSection[sectionKey].correct += qCorrect;
      perSection[sectionKey].total += qTotal;

      perQuestion.push({
        qid: q.id,
        type: q.type,
        section: sectionKey,
        atoms: atoms,
        correctSubs: qCorrect,
        totalSubs: qTotal,
        isFullyCorrect: qCorrect === qTotal && qTotal > 0,
        anyAnswered: anyAnswered
      });
    }

    var sc = rawToScaled(rawTotal, block.scaleKey);

    return {
      blockKey: block.key,
      blockTitle: block.title,
      maxRaw: block.maxRaw,
      rawTotal: rawTotal,
      perSection: perSection,
      perQuestion: perQuestion,
      errorCounts: errorCounts,
      scaled: sc.scaled,
      status: sc.status,
      minRequired: sc.minRequired,
      isApproximation: sc.isApproximation
    };
  }

  function gradeExam(examData, answersMap) {
    var blocks = [];
    for (var i = 0; i < examData.blocks.length; i++) {
      blocks.push(gradeBlock(examData.blocks[i], answersMap));
    }
    return {
      type: examData.type,
      variant: examData.variant,
      title: examData.title,
      blocks: blocks
    };
  }

  App.scoring = {
    rawToScaled: rawToScaled,
    gradeQuestion: gradeQuestion,
    gradeBlock: gradeBlock,
    gradeExam: gradeExam
  };
})();
