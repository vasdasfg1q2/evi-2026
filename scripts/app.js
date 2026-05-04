/* app.js — bootstrap, маршрутизація по сторінках */
(function () {
  var App = window.App;

  function init() {
    var page = document.body.getAttribute('data-page');
    if (!page) return;

    switch (page) {
      case 'index':      if (App.indexView)  App.indexView.init();  break;
      case 'exam':       if (App.runner)     App.runner.init();     break;
      case 'result':     if (App.result)     App.result.init();     break;
      case 'theory':     if (App.theory)     App.theory.init();     break;
      case 'cheatsheet': if (App.cheatsheet) App.cheatsheet.init(); break;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
