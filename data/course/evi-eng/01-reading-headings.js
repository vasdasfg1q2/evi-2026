/* course/evi-eng/01-reading-headings.js — Reading: matching headings (6 балів) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['evi-eng'] = window.EVI_DATA.course['evi-eng'] || {};
  window.EVI_DATA.course['evi-eng']['reading-headings'] = {
    key: 'reading-headings',
    title: 'Reading: Matching Headings',
    subtitle: '6 балів — 1 завдання, 6 пар "заголовок ↔ параграф" + 1 зайвий',
    estimatedMinutes: 45,
    sections: [
      { type: 'intro', title: '1. Що це', lead: 'Дають короткий текст із 6 пронумерованих параграфів і 7 заголовків (A-G). Ваша задача: до кожного параграфа підібрати один заголовок. ОДИН заголовок завжди ЗАЙВИЙ.', body: [{ type: 'p', text: '<strong>Час на іспиті:</strong> 8-10 хв на 6 пар. Це 1.5 хв на пару.' }, { type: 'p', text: '<strong>Навичка, що перевіряється:</strong> вловлювання main idea параграфа. Не деталі — головна думка.' }, { type: 'p', text: '<strong>Стратегія для нуля:</strong> 1) спершу читай ЗАГОЛОВКИ, 2) для кожного параграфа читай тільки 1-е і останнє речення, 3) шукай СИНОНІМИ key words заголовка в тексті.' }], exam_relevance: '6 балів. Це 20% балу за англ. секцію.' },
      { type: 'map', title: '2. Алгоритм', items: [
        { name: 'Крок 1', short: 'Прочитай усі 7 заголовків, підкресли key words' },
        { name: 'Крок 2', short: 'До кожного параграфа: 1-е і останнє речення' },
        { name: 'Крок 3', short: 'Шукай синоніми key words у тексті' },
        { name: 'Крок 4', short: 'Викреслюй використані заголовки' },
        { name: 'Крок 5', short: 'Зайвий — відкидай останнім (надто загальний)' }
      ]},
      { type: 'concepts', title: '3. Концепції', concepts: [
        { name: 'Main idea параграфа', def: 'Головна думка, до якої зводиться весь параграф. Зазвичай у 1-му або останньому реченні.', example: 'Параграф про "Tesla won the Nobel Prize for radio". Main idea: визнання Тесли, не "що таке радіо".' },
        { name: 'Key words заголовка', def: 'Опорні слова заголовка, що несуть основний зміст. Зазвичай іменники й прикметники.', example: '"A surprising hobby of an inventor" — key words: surprising, hobby, inventor.' },
        { name: 'Synonyms — найважливіше', def: 'Тест НЕ використовує точні слова. У тексті — синоніми. "Childhood marked by hardship" → "modest means", "money was tight".', note: 'Якщо точні слова з заголовка є в кількох параграфах — це distractor.' },
        { name: 'Topic vs Main idea', def: 'Topic — про ЩО (subject). Main idea — ЩО САМЕ автор каже про topic. Заголовок описує main idea, не лише topic.', example: 'Topic: Tesla. Main idea: Tesla is recognized today, despite being forgotten in his lifetime.' },
        { name: 'Зайвий заголовок (extra)', def: 'Один заголовок не пасує до жодного параграфа. Зазвичай: 1) надто загальний, 2) звучить переконливо, але прямо не описаний.', note: 'Відкидай ЗАЙВИЙ ОСТАННІМ. Спочатку розв\'яжи усі однозначні пари.' }
      ]},
      { type: 'examples', title: '4. Приклад', examples: [
        { title: 'Параграф про Marie Curie', prompt: 'Параграф: "Born in 1867 in Warsaw, Maria Skłodowska grew up under Russian occupation. Polish-language education was officially restricted, and her family had limited income. Despite these hardships, her father secretly tutored her in science." Заголовки: A. A childhood under foreign rule. B. A passion for physics. C. The discovery of radium.', steps: ['Key words заголовків: A — childhood, foreign rule. B — passion, physics. C — discovery, radium.', 'У параграфі: "Russian occupation" = foreign rule. "Restricted" = пригноблення.', 'Це A.'], answer: '<strong>A</strong>', lesson: 'Шукай СИНОНІМИ. "Russian occupation" → "foreign rule". Не точні слова.' }
      ]},
      { type: 'models', title: '5. Моделі', models: [
        { name: 'Спочатку заголовки, потім параграфи', description: 'Якщо читати параграф з ходу — мозок шукає МОЖЛИВО все. Зі знанням заголовків — фокусуєшся на key words.', when_to_use: 'Завжди' },
        { name: '1-е і останнє речення = 80% main idea', description: 'У академічному стилі (з якого беруть тексти) — topic sentence в 1-му реченні, висновок в останньому.', when_to_use: 'Швидке читання' },
        { name: 'Викреслюй використані', description: 'Кожне зматчення зменшує вибір для наступних. Зайвий — рідіше пасує до конкретного параграфа.', when_to_use: 'Економія часу' }
      ]},
      { type: 'mistakes', title: '6. Помилки', mistakes: [
        { wrong: 'Шукати точні слова заголовка в тексті', why: 'Тест навмисно НЕ дублює слова. Використовує синоніми. Точні слова — distractor.', correct: 'Шукай парафраз і синоніми. "Hardship" → "limited income", "modest means".' },
        { wrong: 'Перший заголовок, що "пасує"', why: 'Може пасувати до 2-3 параграфів. Перевір ВСІ — обери найбільш точний.', correct: 'Прочитай усі параграфи, потім візьми найкращий мaтч.' },
        { wrong: 'Читати весь параграф', why: 'Витрачаєш час на деталі. У 90% випадків достатньо 1-го + останнього речення.', correct: 'Topic sentence + closing. Деталі — лише при сумнівах.' },
        { wrong: 'Залишати зайвий заголовок без перевірки', why: 'Якщо інші парадокси — ти переплутав.', correct: 'Зайвий має бути ОЧЕВИДНО зайвим. Якщо ні — перепровірь решту.' }
      ]},
      { type: 'reference', title: '7. Шпаргалка', formulas: [
        { name: 'Час на пару', eq: '~1.5 хв', notes: '6 пар за 8-10 хв' },
        { name: 'Що читати', eq: '1-е + останнє речення', notes: '+ деталі при сумнівах' },
        { name: 'Шукати', eq: 'Синоніми key words', notes: 'НЕ точні слова' },
        { name: 'Зайвий', eq: 'Відкидай останнім', notes: 'надто загальний / не описаний' }
      ], tables: [
        { title: 'Стратегія за хвилинами', headers: ['Хвилина', 'Дія'], rows: [['0-2', 'Читай усі 7 заголовків, підкресли key words'], ['2-8', 'По параграфам: 1-е+останнє речення → match'], ['8-10', 'Перевір сумнівні + зайвий']] }
      ]},
      { type: 'practice', title: '8. Тренування (8)', questions: [
        { difficulty: 'легко', prompt: 'Скільки заголовків зайвих у matching headings ЄВІ?', answer: '<strong>1</strong>', explanation: '7 заголовків на 6 параграфів = 1 extra.' },
        { difficulty: 'легко', prompt: 'Що читати ПЕРШИМ?', answer: '<strong>Заголовки</strong>', explanation: 'Знаючи key words, фокусуєшся на пошуку.' },
        { difficulty: 'легко', prompt: 'Topic sentence — де в параграфі?', answer: '<strong>Перше речення (зазвичай)</strong>', explanation: 'У академічному стилі — стандарт.' },
        { difficulty: 'легко', prompt: 'Час на 1 пару?', answer: '<strong>~1.5 хв</strong>', explanation: '6 пар за 8-10 хв.' },
        { difficulty: 'середньо', prompt: 'Якщо точне слово з заголовка є в тексті — це?', answer: '<strong>Підозріло (часто distractor)</strong>', explanation: 'Тест використовує синоніми. Точні слова — пастка.' },
        { difficulty: 'середньо', prompt: 'Зайвий заголовок (extra) — як впізнати?', answer: '<strong>Звучить переконливо, але прямо не описаний у жодному параграфі</strong>', explanation: 'Часто надто загальний.' },
        { difficulty: 'середньо', prompt: 'У параграфі "money was always tight" → який заголовок?', answer: '<strong>Childhood marked by hardship (синонім)</strong>', explanation: 'Hardship = tight money. Шукай парафраз.' },
        { difficulty: 'складно', prompt: 'Параграф про подорож з місця A в B з кількома містами по дорозі. Який заголовок краще: "A long journey" чи "Visiting major cities"?', answer: '<strong>"A long journey" — main idea</strong>', explanation: '"Visiting cities" — деталь. Main idea — це сама подорож.' }
      ]},

      /* ===== 9. ГЛОСАРІЙ — 50 ТИПОВИХ СИНОНІМІВ ===== */
      {
        type: 'concepts',
        title: '9. Глосарій — 50 пар синонімів академічних текстів',
        lead: 'Тест свідомо НЕ дублює слова заголовка. Запам\'ятай ці пари — і впізнаєш парафрази миттєво.',
        concepts: [
          {
            name: 'Дієслова — академічні синоніми',
            def: 'Найчастіші заміни дієслів у academic English.',
            asciiInline:
              'Загальне (B1)        →    Академічне (B2+)\n' +
              '─────────────────────────────────────────────\n' +
              'start                →    commence, initiate, embark on\n' +
              'finish               →    complete, conclude, terminate\n' +
              'build                →    construct, establish, develop\n' +
              'use                   →    utilise, employ, exploit, apply\n' +
              'make                  →    produce, manufacture, generate\n' +
              'help                  →    assist, facilitate, aid, support\n' +
              'show                  →    demonstrate, illustrate, indicate, reveal\n' +
              'tell                  →    inform, notify, communicate, convey\n' +
              'find                  →    discover, identify, locate, detect\n' +
              'get                   →    obtain, acquire, receive, attain\n' +
              'change                →    alter, modify, transform, adjust\n' +
              'try                   →    attempt, endeavour, strive, seek\n' +
              'study                 →    examine, investigate, analyse, explore\n' +
              'think                 →    consider, contemplate, reflect, ponder\n' +
              'increase              →    rise, grow, expand, escalate\n' +
              'decrease              →    decline, drop, diminish, fall\n' +
              'happen                →    occur, take place, arise, transpire\n' +
              'need                   →    require, necessitate, demand'
          },
          {
            name: 'Іменники — академічні синоніми',
            def: 'Заміни базових іменників у текстах ЄВІ.',
            asciiInline:
              'Загальне             →    Академічне\n' +
              '─────────────────────────────────────────────\n' +
              'idea                 →    concept, notion, principle, theory\n' +
              'job                  →    occupation, profession, position\n' +
              'problem              →    issue, challenge, difficulty, obstacle\n' +
              'answer               →    response, solution, reply\n' +
              'house                →    residence, dwelling, accommodation\n' +
              'money                →    funds, capital, resources, finance\n' +
              'people               →    individuals, participants, citizens\n' +
              'place                →    location, site, venue, region\n' +
              'time                 →    period, era, epoch, duration\n' +
              'study                →    research, investigation, examination\n' +
              'book                 →    publication, volume, work\n' +
              'paper                →    document, manuscript, article\n' +
              'help                  →    support, assistance, aid\n' +
              'change                →    transformation, alteration, shift\n' +
              'rise                  →    increase, growth, surge, upturn'
          },
          {
            name: 'Прикметники — академічні синоніми',
            def: 'Підвищення регістру прикметників.',
            asciiInline:
              'Загальне             →    Академічне\n' +
              '─────────────────────────────────────────────\n' +
              'big                  →    significant, substantial, considerable\n' +
              'small                →    minor, modest, slight, marginal\n' +
              'good                 →    beneficial, favourable, positive\n' +
              'bad                   →    adverse, detrimental, harmful\n' +
              'important             →    crucial, vital, essential, paramount\n' +
              'difficult             →    challenging, complex, demanding\n' +
              'easy                   →    straightforward, simple, manageable\n' +
              'old                    →    ancient, historic, vintage, dated\n' +
              'new                    →    novel, recent, modern, contemporary\n' +
              'rich                   →    wealthy, affluent, prosperous\n' +
              'poor                   →    impoverished, deprived, modest means\n' +
              'famous                 →    renowned, prominent, distinguished\n' +
              'true                   →    accurate, valid, authentic\n' +
              'fast                   →    rapid, swift, prompt'
          },
          {
            name: 'Маркерні фрази для типів параграфів',
            def: 'Кожен тип академічного параграфа має свою лексичну "сигнатуру". Розпізнаючи її, миттєво визначаєш main idea.',
            asciiInline:
              'Тип параграфа        Сигнатурні фрази                     Можливий заголовок\n' +
              '──────────────────  ──────────────────────────────────  ────────────────────────\n' +
              'PROBLEM/SOLUTION     "however, the issue was solved by"  "An innovative solution"\n' +
              '                     "to address this, ..."\n' +
              '\n' +
              'CAUSE/EFFECT          "as a result", "consequently",      "The consequences of X"\n' +
              '                     "this led to..."\n' +
              '\n' +
              'COMPARISON            "by contrast", "on the other hand",  "Comparing two...",\n' +
              '                     "similarly", "whereas"               "A different approach"\n' +
              '\n' +
              'CHRONOLOGY/HISTORY    "in 1898", "two years later",        "A timeline of...",\n' +
              '                     "subsequently"                        "Early years"\n' +
              '\n' +
              'EXAMPLE/ILLUSTRATION  "for instance", "such as",           "A typical case",\n' +
              '                     "consider the following"              "An illustrative example"\n' +
              '\n' +
              'DEFINITION             "X is defined as", "X refers to"     "What is X?",\n' +
              '                                                            "Defining X"\n' +
              '\n' +
              'RECOMMENDATION        "should", "must", "it is advisable"   "Practical guidelines"',
            note: 'У тренуванні підкреслюй такі фрази олівцем. Через 5-6 текстів автоматично впізнаватимеш типи.'
          }
        ]
      },

      /* ===== 10. MINI-EXAM — 2 ПОВНИХ ТЕКСТИ З 6 ПАРАГРАФАМИ ===== */
      {
        type: 'examples',
        title: '10. Mini-exam — повний формат з ЄВІ',
        lead: 'Два мікротексти у форматі реального ЄВІ Англ — 6 параграфів + 7 заголовків. Розв\'язуй ПОКРОКОВО разом з нами.',
        examples: [
          {
            title: 'Mini-exam 1: The History of Coffee',
            prompt:
              '<strong>Текст</strong> (6 параграфів):<br><br>' +
              '<em>Para 1.</em> Although coffee is now consumed in nearly every country, its origins lie in the highlands of Ethiopia. According to legend, a goat-herder named Kaldi noticed his goats becoming unusually energetic after eating berries from a particular shrub. Curious, he tried the berries himself and experienced the same effect.<br><br>' +
              '<em>Para 2.</em> By the fifteenth century, the cultivation of coffee had spread to Yemen, where Sufi monks brewed it into a hot drink to stay awake during long evening prayers. From there, merchants carried beans across the Arabian Peninsula, establishing coffee as a fixture of religious and social life.<br><br>' +
              '<em>Para 3.</em> The arrival of coffee in Europe in the seventeenth century triggered the rise of a new institution: the coffeehouse. In London, Paris, and Vienna, these establishments became gathering places where merchants exchanged news, philosophers debated ideas, and politicians plotted reforms. Some historians argue that the modern public sphere of intellectual exchange was born around small wooden tables and pots of dark coffee.<br><br>' +
              '<em>Para 4.</em> Industrial-scale coffee production began in the colonial era, with European powers establishing vast plantations in Brazil, Indonesia, and the Caribbean. This shift dramatically lowered the price of coffee but introduced devastating practices, including forced labour. The legacy of these practices still affects coffee-producing regions today.<br><br>' +
              '<em>Para 5.</em> The twentieth century saw the emergence of multinational corporations such as Nestlé and Maxwell House, which introduced instant coffee. Convenience triumphed over tradition: by 1970, instant coffee accounted for nearly half of all coffee consumed in the United States, profoundly changing how the average person experienced the drink.<br><br>' +
              '<em>Para 6.</em> Today, the so-called "third wave" coffee movement emphasises the artisanal: single-origin beans, careful brewing methods, and direct relationships between roasters and farmers. Specialty coffee shops, where baristas treat each cup as a craft, have flourished worldwide, particularly in cities with growing creative economies.<br><br>' +
              '<strong>Заголовки</strong> (A-G):<br>' +
              'A. The birth of intellectual coffee culture<br>' +
              'B. A return to craft and origin<br>' +
              'C. From religious ritual to merchant trade<br>' +
              'D. The legendary discovery<br>' +
              'E. Industrial expansion and its costs<br>' +
              'F. The convenience revolution<br>' +
              'G. The decline of independent producers',
            steps: [
              '<strong>Крок 1.</strong> Читаю усі 7 заголовків, підкреслюю key words: A — intellectual, coffee culture; B — craft, origin; C — religious, merchant trade; D — legendary discovery; E — industrial, costs; F — convenience; G — decline, independent producers.',
              '<strong>Крок 2.</strong> Para 1: legend, goat-herder Kaldi, discovery → "The legendary discovery" → <strong>D</strong>.',
              '<strong>Крок 3.</strong> Para 2: 15-th century, Yemen, monks for prayers, merchants — від релігії до торгівлі → <strong>C</strong>.',
              '<strong>Крок 4.</strong> Para 3: 17-th century Europe, coffeehouses, philosophers debated, public sphere → <strong>A</strong>.',
              '<strong>Крок 5.</strong> Para 4: industrial-scale, plantations, forced labour, devastating — індустріальне і його ціна → <strong>E</strong>.',
              '<strong>Крок 6.</strong> Para 5: instant coffee, Nestlé, convenience triumphed → <strong>F</strong>.',
              '<strong>Крок 7.</strong> Para 6: third wave, artisanal, craft, single-origin → <strong>B</strong>.',
              '<strong>Крок 8.</strong> Зайвий — G ("decline of independent producers"). Жоден параграф про це не йде, хоча тема звучить переконливо.'
            ],
            answer: '<strong>1=D, 2=C, 3=A, 4=E, 5=F, 6=B; G — extra</strong>',
            lesson: 'Класична воронка: 1) усі заголовки → key words; 2) кожен параграф → 1+останнє речення; 3) шукай синоніми; 4) зайвий — той, що звучить переконливо, але не покритий.'
          },
          {
            title: 'Mini-exam 2: The Rise of Renewable Energy',
            prompt:
              '<strong>Текст</strong>:<br><br>' +
              '<em>Para 1.</em> For most of the twentieth century, energy production was dominated by a small group of fossil fuels — coal, oil, and natural gas. These sources powered the industrial revolution and underpinned the prosperity of advanced economies. By the 1970s, however, scientists were sounding the alarm about both their environmental impact and the finite nature of supplies.<br><br>' +
              '<em>Para 2.</em> The first response came not from environmentalists but from oil-importing nations facing sudden price shocks. The 1973 oil crisis prompted countries such as Denmark and Japan to invest heavily in alternative sources, originally less for green reasons than for energy security and economic resilience.<br><br>' +
              '<em>Para 3.</em> Solar photovoltaic panels, once a niche technology used mainly in spacecraft, became commercially viable in the early 2000s. Improvements in silicon manufacturing combined with massive Chinese investment caused the price per watt to fall by more than ninety per cent in a single decade — a rate of decline previously unseen in the energy sector.<br><br>' +
              '<em>Para 4.</em> Wind power followed a similar trajectory. Modern offshore turbines, sometimes towering more than two hundred metres above the sea, can generate enough electricity to power thousands of households. Coastal nations from the United Kingdom to Taiwan now derive a significant share of their grid from wind farms in their territorial waters.<br><br>' +
              '<em>Para 5.</em> Despite these advances, renewable energy faces a fundamental obstacle: intermittency. The sun does not always shine and the wind does not always blow. Storing surplus electricity at scale remains technically demanding and expensive, and most existing power grids were designed for steady output, not fluctuating supply.<br><br>' +
              '<em>Para 6.</em> The next decade is expected to be defined by a race in battery technology. Whichever nation or company manages to deliver cheap, durable, large-scale energy storage will reshape not only the energy sector but the geopolitics of the twenty-first century.<br><br>' +
              '<strong>Заголовки</strong>:<br>' +
              'A. The dominance of dirty fuels<br>' +
              'B. Solar power\'s remarkable price collapse<br>' +
              'C. The strategic origins of the green shift<br>' +
              'D. Storage as the missing piece<br>' +
              'E. Massive turbines at sea<br>' +
              'F. The geopolitical race for batteries<br>' +
              'G. Nuclear energy returns to favour',
            steps: [
              '<strong>Крок 1.</strong> Key words заголовків: A — dominance, dirty fuels; B — solar, price collapse; C — strategic origins, green shift; D — storage, missing piece; E — turbines, sea; F — race, batteries; G — nuclear.',
              '<strong>Крок 2.</strong> Para 1: 20-th century, fossil fuels (coal/oil/gas), dominated → "The dominance of dirty fuels" → <strong>A</strong>.',
              '<strong>Крок 3.</strong> Para 2: 1973 oil crisis, energy security — НЕ через екологію, а через стратегію → <strong>C</strong>.',
              '<strong>Крок 4.</strong> Para 3: solar PV, ціна впала на 90%, "previously unseen rate of decline" → <strong>B</strong>.',
              '<strong>Крок 5.</strong> Para 4: offshore turbines, 200 м, sea, coastal nations → <strong>E</strong>.',
              '<strong>Крок 6.</strong> Para 5: intermittency, storing surplus, "fundamental obstacle" → <strong>D</strong>.',
              '<strong>Крок 7.</strong> Para 6: next decade, race in battery technology, geopolitics → <strong>F</strong>.',
              '<strong>Крок 8.</strong> Зайвий — G (nuclear). Текст про сонце/вітер, не атом — хоча звучить релевантно.'
            ],
            answer: '<strong>1=A, 2=C, 3=B, 4=E, 5=D, 6=F; G — extra</strong>',
            lesson: 'Зверни увагу: G ("Nuclear energy returns") — звучить як логічне продовження теми energy, але У ТЕКСТІ про nuclear не сказано НІЧОГО. Це класичний "зайвий, що відволікає".'
          }
        ]
      }
    ]
  };
})();
