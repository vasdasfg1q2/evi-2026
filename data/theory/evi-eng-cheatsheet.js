/* theory/evi-eng-cheatsheet.js — компактна шпаргалка для ЄВІ Англійська.
   Картки за 3 секціями blueprint. */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.cheatsheet = window.EVI_DATA.cheatsheet || {};
  window.EVI_DATA.cheatsheet['evi-eng'] = {
    title: 'Шпаргалка ЄВІ Англійська',
    subtitle: 'Часи, conditionals, modals, prepositions. 30 балів за ~45 хв.',
    sectionLabels: {
      'matching':       'Matching (заголовки)',
      'reading':        'Reading MC',
      'use-of-english': 'Use of English (Cloze)'
    },
    cards: [

      // ---------- MATCHING ----------
      { section: 'matching', kind: 'list', title: 'Стратегія "anchor word"',
        items: ['Знайди в кожному параграфі КЛЮЧОВЕ слово/фразу — 1-3 терміна', 'У заголовках шукай SYNONYM або PARAPHRASE цього слова', 'Не шукай тих самих слів — це pasthka, шукай переформулювання'],
        note: 'Лексичний матчінг: heading rarely repeats words from text.' },

      { section: 'matching', kind: 'kvp', title: 'Типи зв\'язку параграф ↔ заголовок',
        pairs: [
          ['Тематичний', 'про що цей параграф (main idea)'],
          ['Контрастний', 'parграф каже "X, but actually Y" — заголовок про Y'],
          ['Описовий', 'опис явища, ситуації, людини'],
          ['Причинно-наслідковий', '"чому виникло X" або "наслідки Y"']
        ] },

      { section: 'matching', kind: 'list', title: 'Антипастки',
        items: ['Не обирай headign просто за наявністю слова з тексту', 'Перевір: чи покриває заголовок ВЕСЬ параграф (не лише одне речення)', '1 заголовок зайвий (distractor) — не панікуй, якщо щось не "лізе"'],
        note: 'Залишай складні матчі на кінець, заповни легкі.' },

      // ---------- READING MC ----------
      { section: 'reading', kind: 'kvp', title: '5 типів запитань MC',
        pairs: [
          ['Main idea', 'про що ВЕСЬ текст'],
          ['Detail', 'конкретний факт у тексті'],
          ['Inference', 'що мається на увазі (НЕ сказано прямо)'],
          ['Vocabulary in context', 'що означає слово/фраза тут'],
          ['Reference', 'до чого "this", "they", "it"']
        ] },

      { section: 'reading', kind: 'list', title: 'Стратегія читання',
        items: ['Читай питання ПЕРЕД повним текстом', 'Skim → знайди приблизне місце', 'Scan → читай детально лише там', 'Не довіряй пам\'яті — повертайся в текст'] },

      { section: 'reading', kind: 'list', title: 'Дистрактори MC — типові',
        items: ['Дослівна цитата зі зміненим змістом', 'Правда у житті, але не в тексті', 'Часткова правда (тільки 1 з 2 умов)', 'Категорична правда ("завжди", "ніколи")'],
        note: 'Правильна відповідь — частіше ПАРАФРАЗ.' },

      // ---------- USE OF ENGLISH (CLOZE) ----------
      { section: 'use-of-english', kind: 'kvp', title: 'Часи — швидкий маркер',
        pairs: [
          ['Present Simple', 'usually, always, every day, facts'],
          ['Present Continuous', 'now, at the moment, this week'],
          ['Present Perfect', 'since, for, just, already, ever, never, yet'],
          ['Past Simple', 'yesterday, ago, in 1990, last week'],
          ['Past Continuous', 'while, when (тло)'],
          ['Past Perfect', 'by then, before [Past Simple]'],
          ['Future Simple', 'tomorrow, next, in [time]']
        ] },

      { section: 'use-of-english', kind: 'kvp', title: '4 форми майбутнього',
        pairs: [
          ['will + V', 'спонтанне рішення / прогноз без доказів'],
          ['be going to + V', 'план / прогноз з доказами ("look at clouds")'],
          ['Present Continuous', 'фіксована домовленість ("meeting John at 7")'],
          ['Present Simple', 'розклад (поїзди, кіно, "train leaves at 6")']
        ],
        note: 'Топ помилка: "will" для всього майбутнього.' },

      { section: 'use-of-english', kind: 'kvp', title: 'Conditionals (4 типи)',
        pairs: [
          ['Type 0 (universal)', 'if + Present, Present (water boils at 100°C)'],
          ['Type 1 (real future)', 'if + Present, will + V'],
          ['Type 2 (unreal present)', 'if + Past (were для всіх), would + V'],
          ['Type 3 (unreal past)', 'if + Past Perfect, would have + V3']
        ],
        note: 'НІКОЛИ "will" в if-clause Type 1!' },

      { section: 'use-of-english', kind: 'kvp', title: 'Modal verbs',
        pairs: [
          ['can / could', 'здатність / дозвіл'],
          ['must', 'обов\'язок (закон, правило)'],
          ['have to', 'зовнішній обов\'язок'],
          ['mustn\'t', 'заборона'],
          ['don\'t have to', 'не потрібно (нема обов\'язку)'],
          ['should / ought to', 'порада'],
          ['may / might', 'припущення / дозвіл (формально)']
        ],
        note: 'Після всіх — INFINITIVE без to: "must do", "should be".' },

      { section: 'use-of-english', kind: 'list', title: 'Modal + Perfect (про минуле)',
        items: ['must have + V3 — впевнене припущення ("він мабуть пішов")', 'might/may have + V3 — можливо ("міг піти")', 'should have + V3 — мав би (але не зробив, докір)', 'could have + V3 — міг би (але не зробив)', 'can\'t have + V3 — не міг (впевнено)'] },

      { section: 'use-of-english', kind: 'kvp', title: 'Used to / Be used to / Get used to',
        pairs: [
          ['used to + V', 'минула звичка/стан, вже нема (I used to smoke)'],
          ['be used to + Ving', 'стан звиклості (I am used to driving)'],
          ['get used to + Ving', 'процес звикання (I am getting used to it)']
        ] },

      { section: 'use-of-english', kind: 'list', title: 'Used to vs Would (минулі звички)',
        items: ['used to — універсал (ДІЯ або СТАН)', 'would — ТІЛЬКИ повторювана дія, не з be/have/know/like', 'OK: "Every summer we would go fishing"', 'WRONG: "I would live in Paris" (live — стан, тільки used to)'] },

      { section: 'use-of-english', kind: 'kvp', title: 'Verb patterns',
        pairs: [
          ['+ V-ing (gerund)', 'enjoy, finish, avoid, mind, suggest, recommend, deny'],
          ['+ to V (infinitive)', 'want, decide, hope, plan, agree, refuse, learn'],
          ['+ V (без to)', 'modals (can/must/etc.), let, make'],
          ['обидва (зі зміною сенсу)', 'remember, forget, stop, try, regret']
        ] },

      { section: 'use-of-english', kind: 'kvp', title: 'Articles a/an/the/∅',
        pairs: [
          ['a/an', 'перша згадка / невизначений (a book)'],
          ['the', 'визначений / відомий (the book)'],
          ['∅', 'uncountable, plurals general (I love music)'],
          ['a + приголосний звук', 'a university (бо "ю-")'],
          ['an + голосний звук', 'an hour (бо "ауер")']
        ] },

      { section: 'use-of-english', kind: 'kvp', title: 'Топ-prepositions колокації',
        pairs: [
          ['depend ON', 'good AT'],
          ['interested IN', 'married TO'],
          ['afraid OF', 'different FROM'],
          ['responsible FOR', 'suffer FROM'],
          ['proud OF', 'similar TO'],
          ['agree WITH (person)', 'agree TO (proposal)']
        ] },

      { section: 'use-of-english', kind: 'kvp', title: 'Linkers (зв\'язки)',
        pairs: [
          ['Контраст', 'however, although, but, yet, despite (+ noun/Ving)'],
          ['Причина', 'because (+ clause), because of (+ noun), since, as'],
          ['Наслідок', 'so, therefore, consequently, as a result'],
          ['Додавання', 'moreover, in addition, furthermore'],
          ['Приклад', 'for example, for instance, such as']
        ] },

      { section: 'use-of-english', kind: 'list', title: 'Inversion (формально)',
        items: ['Never have I seen...', 'Hardly had I arrived when...', 'Only after finishing did I realise...', 'Not only did he..., but he also...', 'No sooner had... than...'],
        note: 'Допоміжне ПЕРЕД підметом, як у питанні.' },

      { section: 'use-of-english', kind: 'kvp', title: 'Quantifiers',
        pairs: [
          ['much', 'uncountable, питання/заперечення (How much money?)'],
          ['many', 'countable plural (How many books?)'],
          ['(a) little', 'uncountable, мало (a little = трохи)'],
          ['(a) few', 'countable, кілька (a few = кілька)'],
          ['some', 'позитив + ввічливі питання'],
          ['any', 'заперечення / питання']
        ],
        note: '"a few" — позитивно (кілька), "few" — негативно (мало).' },

      { section: 'use-of-english', kind: 'list', title: 'Топ-10 помилок',
        items: ['"I have done it yesterday" → I DID it yesterday', '"If it WILL rain..." → If it RAINS...', '"I am agree" → I agree', '"I enjoy to read" → I enjoy reading', '"The news ARE" → The news IS (uncountable)', '"He don\'t" → He doesn\'t', '"On the morning" → IN the morning', '"I have 25 years" → I AM 25', '"A informations" → Information / a piece of information', '"Used to was" → Used to be'] },

      { section: 'use-of-english', kind: 'list', title: 'Reported speech (час назад)',
        items: ['Present → Past (says → said; is → was)', 'Past → Past Perfect (was → had been)', 'Will → Would', 'Can → Could', 'Must → Had to', 'Today → That day; tomorrow → the next day; here → there'] },

      { section: 'use-of-english', kind: 'kvp', title: 'Wish + різні часи',
        pairs: [
          ['wish + Past Simple', 'жаль про теперішнє (I wish I had time)'],
          ['wish + Past Perfect', 'жаль про минуле (I wish I had studied)'],
          ['wish + would', 'невдоволення поведінкою (I wish you would stop)']
        ] },

      { section: 'use-of-english', kind: 'list', title: 'Causative have/get',
        items: ['have + obj + V3 = хтось зробив для мене (I had my car repaired)', 'get + obj + V3 = те саме, розмовніше (I got my hair cut)', 'НЕ "I painted my house" (я сам) vs "I had my house painted" (хтось)'] },

      { section: 'use-of-english', kind: 'note', title: 'Стратегія cloze',
        text: '~30-40 сек на пропуск. Алгоритм: 1) визнач ТИП пропуску (verb/noun/preposition/linker); 2) перевір сусідні слова (collocation, керування); 3) виключи 2 явно хибних; 4) обери з 2 решти; 5) звучання — фінальний фільтр.' }

    ]
  };
})();
