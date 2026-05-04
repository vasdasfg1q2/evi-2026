/* store.js — стан іспиту/тренування + LS, лукапи варіантів */
(function () {
  var App = window.App;
  var s = App.util.storage;

  function stateKey(type, variant) { return 'exam.' + type + '.v' + variant + '.state'; }
  function resultKey(type, variant) { return 'result.' + type + '.v' + variant; }

  function getExamData(blueprintKey, variant) {
    var data = window.EVI_DATA;
    if (!data) return null;

    if (blueprintKey === 'evi') {
      // комбінований: збираємо ТЗНК + Англ
      var bp = data.blueprint['evi'];
      if (!bp) return null;
      var blocks = [];
      for (var i = 0; i < bp.blocks.length; i++) {
        var b = bp.blocks[i];
        var src = (data.exams[b.source] || {})['v' + variant];
        if (!src) return null;
        blocks.push({
          key: b.key,
          title: b.title || b.key,
          source: b.source,
          minRaw: b.minRaw,
          maxRaw: b.maxRaw,
          scaleKey: b.scaleKey,
          sections: b.sections,
          questions: src.questions
        });
      }
      return {
        type: 'evi',
        variant: variant,
        title: bp.title,
        timeMinutes: bp.timeMinutes,
        blocks: blocks
      };
    }

    var bp2 = data.blueprint[blueprintKey];
    if (!bp2) return null;
    var ex = (data.exams[blueprintKey] || {})['v' + variant];
    if (!ex) return null;

    return {
      type: blueprintKey,
      variant: variant,
      title: bp2.title,
      timeMinutes: bp2.timeMinutes,
      blocks: [{
        key: 'main',
        title: bp2.title,
        source: blueprintKey,
        minRaw: bp2.minRaw,
        maxRaw: bp2.maxRaw,
        scaleKey: bp2.scaleKey,
        sections: bp2.sections,
        questions: ex.questions
      }]
    };
  }

  function loadState(type, variant) {
    return s.get(stateKey(type, variant), null);
  }
  function saveState(type, variant, state) {
    state.savedAt = Date.now();
    return s.set(stateKey(type, variant), state);
  }
  function clearState(type, variant) {
    return s.remove(stateKey(type, variant));
  }
  function loadResult(type, variant) {
    return s.get(resultKey(type, variant), null);
  }
  function saveResult(type, variant, result) {
    result.savedAt = Date.now();
    return s.set(resultKey(type, variant), result);
  }

  function findUnfinishedExams() {
    var keys = s.keys();
    var out = [];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      // exam.<type>.v<n>.state
      if (k.indexOf('exam.') !== 0 || k.indexOf('.state') < 0) continue;
      var st = s.get(k);
      if (!st || st.finished) continue;
      // remaining time check
      if (st.startedAt && st.timeMinutes) {
        var elapsed = Date.now() - st.startedAt;
        var deadline = st.timeMinutes * 60 * 1000;
        if (elapsed >= deadline) continue;
      }
      var parts = k.split('.');
      // ['exam', '<type>', 'v<n>', 'state']
      // type may itself contain dots? our types are flat: evi, efvv-it, efvv-mgmt
      var type = parts[1];
      var variantStr = parts[2];
      var variant = variantStr ? parseInt(variantStr.substring(1), 10) : null;
      if (!type || !variant) continue;
      out.push({
        type: type,
        variant: variant,
        state: st
      });
    }
    return out;
  }

  function variantExists(blueprintKey, variant) {
    return getExamData(blueprintKey, variant) !== null;
  }

  App.store = {
    getExamData: getExamData,
    loadState: loadState,
    saveState: saveState,
    clearState: clearState,
    loadResult: loadResult,
    saveResult: saveResult,
    findUnfinishedExams: findUnfinishedExams,
    variantExists: variantExists
  };
})();
