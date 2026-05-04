/* blueprint.js — структура іспитів за офіційними програмами МОН
   ЄВІ ТЗНК — наказ МОН №158 від 11.02.2022
   ЄВІ Іноземна (англійська) — наказ МОН №411 від 28.03.2019
   ЄФВВ Інформаційні технології — наказ МОН №552 від 19.04.2024
   ЄФВВ Управління та адміністрування — наказ МОН №157 від 11.02.2022
*/
(function () {
  window.EVI_DATA = window.EVI_DATA || {};

  window.EVI_DATA.blueprint = {
    'evi': {
      title: 'ЄВІ',
      subtitle: 'Єдиний вступний іспит для магістратури',
      timeMinutes: 120,
      blocks: [
        {
          key: 'tznk',
          title: 'ТЗНК (Тест загальної навчальної компетентності)',
          source: 'evi-tznk',
          minRaw: 5,
          maxRaw: 33,
          scaleKey: 'tznk',
          recommendedMinutes: 75,
          sections: [
            { key: 'verbal-cloze', title: 'Заповнення пропусків у мікротекстах', count: 4, raw: 10 },
            { key: 'comparison',   title: 'Порівняння двох текстів',             count: 8, raw: 8 },
            { key: 'logic',        title: 'Логічне мислення',                     count: 6, raw: 6 },
            { key: 'analytic',     title: 'Аналітичне мислення (3 кейси × 3)',    count: 3, raw: 9 }
          ]
        },
        {
          key: 'eng',
          title: 'Англійська мова',
          source: 'evi-eng',
          minRaw: 5,
          maxRaw: 30,
          scaleKey: 'engEvi',
          recommendedMinutes: 45,
          sections: [
            { key: 'reading-headings', title: 'Reading: matching headings',       count: 6,  raw: 6 },
            { key: 'reading-mc',       title: 'Reading: вибір однієї з 4',        count: 5,  raw: 5 },
            { key: 'use-of-english',   title: 'Use of English: cloze (граматика)', count: 19, raw: 19 }
          ]
        }
      ]
    },

    'efvv-it': {
      title: 'ЄФВВ Інформаційні технології',
      subtitle: 'Єдине фахове вступне випробування (галузь F)',
      timeMinutes: 180,
      minRaw: 35,
      maxRaw: 140,
      scaleKey: 'efvv',
      sections: [
        { key: 'algorithms',     title: 'Алгоритми та обчислювальна складність', count: 14 },
        { key: 'architecture',   title: 'Архітектура комп\'ютера',                count: 12 },
        { key: 'databases',      title: 'Бази та сховища даних',                   count: 17 },
        { key: 'software-eng',   title: 'Інженерія систем і програмного забезпечення', count: 17 },
        { key: 'cybersecurity',  title: 'Кібербезпека та захист інформації',       count: 12 },
        { key: 'math',           title: 'Прикладна математика',                    count: 24 },
        { key: 'networks',       title: 'Комп\'ютерні мережі та обмін даними',     count: 8  },
        { key: 'os',             title: 'Операційні системи',                       count: 12 },
        { key: 'programming',    title: 'Основи мов програмування (псевдокод)',    count: 14 },
        { key: 'ai',             title: 'Штучний інтелект',                         count: 10 }
      ]
    },

    'efvv-mgmt': {
      title: 'ЄФВВ Управління та адміністрування',
      subtitle: 'Єдине фахове вступне випробування (галузь D)',
      timeMinutes: 180,
      minRaw: 35,
      maxRaw: 140,
      scaleKey: 'efvv',
      sections: [
        { key: 'management',   title: 'Менеджмент',     count: 47 },
        { key: 'marketing',    title: 'Маркетинг',      count: 47 },
        { key: 'entrepreneur', title: 'Підприємництво', count: 46 }
      ]
    }
  };
})();
