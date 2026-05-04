/* course/evi-eng/02-reading-mc.js — Reading: choice 1/4 (5 балів) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['evi-eng'] = window.EVI_DATA.course['evi-eng'] || {};
  window.EVI_DATA.course['evi-eng']['reading-mc'] = {
    key: 'reading-mc',
    title: 'Reading: Choice 1/4',
    subtitle: '5 балів — 5 окремих коротких текстів, до кожного 1 запитання з 4 варіантами',
    estimatedMinutes: 40,
    sections: [
      { type: 'intro', title: '1. Що це', lead: '5 окремих текстів (70-150 слів кожен), до кожного — 1 запитання типу single-choice з 4 варіантами.', body: [{ type: 'p', text: '<strong>Час:</strong> 8-10 хв на 5 текстів. ~2 хв на текст.' }, { type: 'p', text: '<strong>Що перевіряють:</strong> розуміння тексту на різних рівнях — деталі, висновки, тон, мета, vocabulary in context.' }, { type: 'p', text: '<strong>Стратегія:</strong> 1) спочатку запитання (зрозуміти ТИП), 2) сканування тексту, 3) eliminate неправильні варіанти.' }], exam_relevance: '5 балів. Точне читання + критичне мислення.' },
      { type: 'map', title: '2. 5 типів питань', items: [
        { name: 'Detail (factual)', short: 'Прямий факт у тексті' },
        { name: 'Inference', short: 'Висновок (не цитата)' },
        { name: 'Vocabulary in context', short: 'Значення слова у реченні' },
        { name: 'Reference', short: 'До чого "this/it/they"?' },
        { name: 'Author\'s tone/purpose', short: 'Ставлення автора' }
      ]},
      { type: 'concepts', title: '3. Концепції', concepts: [
        { name: 'Detail (factual) питання', def: 'Шукай прямий факт у тексті. Маркер: "According to the text...", "What does the author say about X?".', example: 'Текст: "Tesla was born in 1856." Q: "When was Tesla born?" A: 1856.', note: 'Відповідь зазвичай — парафраз тексту, не дослівна цитата.' },
        { name: 'Inference питання', def: 'Висновок, що випливає з тексту, але не озвучений прямо. Маркер: "implies", "suggests", "we can infer".', example: 'Текст: "Despite poor health, she finished the marathon." Inference: вона фізично сильна, мотивована, не здається.', note: 'НЕ просто "не сказано" — а логічно випливає.' },
        { name: 'Vocabulary in context', def: 'Значення слова в конкретному контексті. Маркер: "The word X (line N) most nearly means...". Підстав варіанти у речення.', example: '"The river was bright after rain." Bright: A) світлий, B) розумний, C) повноводний. Контекст → C.' },
        { name: 'Reference питання', def: 'До чого відноситься займенник (this, it, they, such)? Шукай антецедент у попередньому реченні.', example: '"Newton developed calculus. <strong>This</strong> revolutionized math." This = calculus.' },
        { name: 'Author\'s tone', def: 'Емоційне забарвлення. 5 типів: reassuring (заспокійливий), alarming (тривожний), neutral (нейтральний), critical (критичний), ironic (іронічний).', example: 'Маркери: "fortunately" → reassuring. "disaster" → alarming. "however" → critical/balanced.' },
        { name: 'Author\'s purpose', def: 'Ціль написання. To inform, to persuade, to entertain, to warn, to compare, to correct (myth-busting).', example: '"It is a myth that... In reality..." → to correct misconception.' },
        { name: 'Eliminate strategy', def: 'Знайди 2 явно хибні варіанти і виключи. З 4 → 2 — легше зробити правильний вибір.', note: 'Категоричні слова "always", "never", "all" — підозрілі. Реальні тексти рідко такі.' },
        { name: 'Distractor traps', def: '4 типи пасток: 1) точні слова з тексту, але змінений сенс. 2) категоричні (always/never). 3) додавання інформації, якої немає. 4) "не сказано" видається за "сказано що ні".' }
      ]},
      { type: 'examples', title: '4. Приклад', examples: [
        { title: 'Inference question', prompt: 'Text: "Many language learners overestimate how much they need to know to start speaking. Mistakes are not setbacks; they are diagnostic information." Q: The author\'s main point is that: A) silent practice is best, B) mistakes are useful, C) only advanced learners should speak, D) teachers should not correct.', steps: ['Це не factual. Шукаємо main idea.', '"Mistakes are diagnostic information" + "early communication is more valuable" → помилки корисні.', 'B — best paraphrase.'], answer: '<strong>B) mistakes are useful</strong>', lesson: 'Main idea = тезу, повторювана через текст. Не цитата.' }
      ]},
      { type: 'models', title: '5. Моделі', models: [
        { name: 'Read question first', description: 'Спочатку питання, потім сканування. Знаючи що шукати — швидше знайдеш.', when_to_use: 'Завжди' },
        { name: 'Eliminate перш ніж вибрати', description: '2 явно хибні → виключи. 2 залишилось → легше обрати.', when_to_use: 'Завжди' },
        { name: 'Парафраз > точна цитата', description: 'Правильна відповідь — частіше парафраз. Точні слова з тексту — підозріло.', when_to_use: 'Detail / inference' },
        { name: 'Author\'s ставлення = слова-маркери', description: '"Fortunately" → reassuring. "Alarming" → alarming. "However/yet" → critical.', when_to_use: 'Tone questions' }
      ]},
      { type: 'mistakes', title: '6. Помилки', mistakes: [
        { wrong: 'Шукати точні слова з тексту у відповідях', why: 'Дистрактори часто містять точні слова, але змінений сенс. Правильна — парафраз.', correct: 'Шукай тезу, не дослівне співпадіння.' },
        { wrong: 'Категоричні відповіді (always, never, all)', why: 'Реальні тексти рідко категоричні. Дистрактор-маркер.', correct: 'Шукай помірні: "often", "many", "some".' },
        { wrong: 'Додумувати з ерудиції', why: 'Тебе перевіряють на роботу з ТЕКСТОМ, не на знання теми.', correct: 'Якщо твердження вірне, але немає в тексті — це не правильна відповідь.' },
        { wrong: '"Не сказано" = "сказано що ні"', why: 'Відсутність інформації ≠ заперечення. Якщо текст не каже про X — не означає, що X не вірне.', correct: 'Шукай прямі або immediate inferences.' }
      ]},
      { type: 'reference', title: '7. Шпаргалка', formulas: [
        { name: 'Час на текст', eq: '~2 хв', notes: '5 текстів за 10 хв' },
        { name: '5 типів питань', eq: 'Detail / Inference / Vocab / Reference / Tone-Purpose', notes: 'визначити перш ніж читати' },
        { name: 'Стратегія', eq: 'Question → Scan → Eliminate → Choose', notes: 'у такому порядку' }
      ], tables: [
        { title: 'Tone words', headers: ['Tone', 'Маркери'], rows: [['Reassuring', 'fortunately, contrary to fear, in most cases'], ['Alarming', 'disaster, imminent, threat, urgent'], ['Neutral', 'research, data, according to, suggests'], ['Critical', 'however, yet, questionable, problematic'], ['Ironic', 'лапки на нелогічних місцях, гіперболи']] }
      ]},
      { type: 'practice', title: '8. Тренування (8)', questions: [
        { difficulty: 'легко', prompt: 'Скільки текстів у Reading MC секції?', answer: '<strong>5</strong>', explanation: 'По 1 запитанню до кожного. Усього 5 балів.' },
        { difficulty: 'легко', prompt: 'Що читати першим?', answer: '<strong>Питання</strong>', explanation: 'Знаючи що шукати — швидше скануєш.' },
        { difficulty: 'легко', prompt: 'Tone "fortunately, contrary to fear" — це?', answer: '<strong>Reassuring (заспокійливий)</strong>', explanation: 'Автор знижує тривогу.' },
        { difficulty: 'середньо', prompt: 'Inference question — шукати?', answer: '<strong>Висновок, що випливає з тексту, але не сказаний прямо</strong>', explanation: 'Маркер: "implies", "suggests".' },
        { difficulty: 'середньо', prompt: 'Категоричний дистрактор "always" — підозрілий?', answer: '<strong>Так, дуже</strong>', explanation: 'Реальні тексти рідко категоричні. Зазвичай "often", "many".' },
        { difficulty: 'середньо', prompt: 'Vocabulary in context — як визначити?', answer: '<strong>Підставити варіанти у речення з тексту, обрати найприродніший</strong>', explanation: 'Слова можуть мати кілька значень. Контекст вирішує.' },
        { difficulty: 'середньо', prompt: '"This/it/they" — питання якого типу?', answer: '<strong>Reference</strong>', explanation: 'Шукай антецедент у попередньому реченні.' },
        { difficulty: 'складно', prompt: 'Текст: "It is a myth that... In reality..." — purpose автора?', answer: '<strong>To correct misconception (виправити помилкове переконання)</strong>', explanation: 'Структура "myth → reality" — типовий myth-busting.' }
      ]},

      /* ===== 9. WORKED EXAMPLES — ПО ОДНОМУ НА КОЖЕН ТИП ПИТАННЯ ===== */
      {
        type: 'examples',
        title: '9. 5 worked examples — по 1 на кожен тип питання',
        lead: 'У ЄВІ Reading MC — 5 текстів, тестують 5 РІЗНИХ типів питань. Розбираємо кожен тип з повним ходом думки.',
        examples: [
          {
            title: 'Тип 1: DETAIL (factual) — "What did the author state?"',
            prompt:
              '<em>Text:</em> "The Eiffel Tower, completed in 1889, was originally built as a temporary entrance arch for the World\'s Fair. It was meant to be dismantled after twenty years, but its enormous radio antenna proved invaluable to the French military, and the structure was permitted to remain."<br><br>' +
              '<em>Q:</em> According to the text, why was the Eiffel Tower NOT dismantled?<br>' +
              'A) It was too expensive to take apart.<br>' +
              'B) Citizens of Paris protested.<br>' +
              'C) Its radio antenna was useful to the military.<br>' +
              'D) It became a popular tourist attraction.',
            steps: [
              'Тип: Detail. Маркер: "According to the text".',
              'Шукаю у тексті причину збереження. Текст: "its enormous radio antenna proved invaluable to the French military".',
              'C: "radio antenna was useful to the military" — прямий парафраз.',
              'A: про вартість демонтажу — НЕ сказано в тексті.',
              'B: про протести — НЕ сказано.',
              'D: про туристичну привабливість — НЕ згадано (хоча правда у житті, але не в тексті).'
            ],
            answer: '<strong>C</strong>',
            lesson: 'Detail — лише те, що БУКВАЛЬНО сказано в тексті. "Правда у житті" ≠ правильна відповідь.'
          },
          {
            title: 'Тип 2: INFERENCE — "What can be inferred?"',
            prompt:
              '<em>Text:</em> "Marie Curie often worked in her laboratory until well past midnight, ate sparingly, and rarely accepted social invitations. Her single-minded focus made remarkable discoveries possible, but her health deteriorated steadily throughout her life."<br><br>' +
              '<em>Q:</em> What can be inferred about Marie Curie\'s lifestyle?<br>' +
              'A) She enjoyed many social events.<br>' +
              'B) Her dedication came at a personal cost.<br>' +
              'C) She always slept eight hours a night.<br>' +
              'D) Her family disapproved of her work.',
            steps: [
              'Тип: Inference. Маркер: "What can be inferred?".',
              'Текст вказує: пізні години, мало їжі, ігнорування соціуму, погіршення здоров\'я.',
              'B: "dedication came at a personal cost" — це САМЕ те, що випливає з суми фактів.',
              'A: суперечить тексту ("rarely accepted social invitations").',
              'C: суперечить тексту ("until well past midnight").',
              'D: текст НЕ говорить про родину — це не inference, а добавлення.'
            ],
            answer: '<strong>B</strong>',
            lesson: 'Inference = логічний висновок з СУКУПНОСТІ фактів у тексті. Не "не сказано як ні", а "випливає".'
          },
          {
            title: 'Тип 3: VOCABULARY IN CONTEXT — "The word X most nearly means..."',
            prompt:
              '<em>Text:</em> "Despite the storm warnings, the captain remained <u>resolute</u> in his decision to sail at dawn. His crew, knowing his determination, prepared the ship without protest."<br><br>' +
              '<em>Q:</em> The word "resolute" most nearly means:<br>' +
              'A) confused<br>' +
              'B) afraid<br>' +
              'C) firm<br>' +
              'D) angry',
            steps: [
              'Тип: Vocabulary in context.',
              'Контекст: "remained resolute in his decision" + "his determination" — друге речення прямо підказує.',
              '"Determination" → resolute = firm у рішенні.',
              'A confused — суперечить (рішучість).',
              'B afraid — суперечить ("decision to sail despite warnings").',
              'D angry — нема маркерів.'
            ],
            answer: '<strong>C — firm</strong>',
            lesson: 'Слова навколо незнайомого слова — головна підказка. "Determination" в наступному реченні — синонім.'
          },
          {
            title: 'Тип 4: REFERENCE — "What does \'this\' refer to?"',
            prompt:
              '<em>Text:</em> "Honeybees perform a complex dance to communicate the location of food sources to other bees. <u>This</u> behavior, first decoded by Karl von Frisch in the 1940s, earned him a Nobel Prize."<br><br>' +
              '<em>Q:</em> The word "This" in line 2 refers to:<br>' +
              'A) the location of food sources<br>' +
              'B) the complex dance performed by bees<br>' +
              'C) Karl von Frisch\'s decoding<br>' +
              'D) the Nobel Prize',
            steps: [
              'Тип: Reference.',
              '"This" посилається на щось у попередньому реченні.',
              'Попереднє: "Honeybees perform a complex dance to communicate location of food".',
              '"This behavior" = the complex dance (не location, не decoding, не Nobel).',
              'B — поведінка це сам танок, не локація.'
            ],
            answer: '<strong>B — the complex dance</strong>',
            lesson: 'Reference: "this/it/they" → найближчий логічно відповідний антецедент у попередньому реченні. Часто це NOUN, не COMPLEX OBJECT.'
          },
          {
            title: 'Тип 5: AUTHOR\'S TONE / PURPOSE',
            prompt:
              '<em>Text:</em> "The bestselling diet book promises that you can lose ten kilograms in two weeks by eating only pineapple. Nutritionists, however, point out that such drastic restrictions cause muscle loss, not lasting fat reduction. The only thing certain to shrink is the buyer\'s wallet."<br><br>' +
              '<em>Q:</em> The author\'s tone in this passage is best described as:<br>' +
              'A) reassuring<br>' +
              'B) neutral<br>' +
              'C) skeptical<br>' +
              'D) admiring',
            steps: [
              'Тип: Tone.',
              'Маркери у тексті: "however", "drastic restrictions", іронія "only thing certain to shrink is the buyer\'s wallet".',
              'C: skeptical (sceptical, критичний).',
              'A reassuring — навпаки, попереджає.',
              'B neutral — іронія + критика виключають нейтральність.',
              'D admiring — автор НЕ хвалить дієту.'
            ],
            answer: '<strong>C — skeptical</strong>',
            lesson: 'Іронія "wallet shrinks" — сильний маркер skeptical/critical tone. "However" + критика від експертів — теж.'
          }
        ]
      },

      /* ===== 10. РОЗШИРЕНИЙ TONE-ГЛОСАРІЙ ===== */
      {
        type: 'concepts',
        title: '10. Розширений tone-словник: 12 типів',
        lead: 'У ЄВІ ЯДНК Tone — 1-2 питання щороку. 5 базових типів — у попередній секції; додаємо ще 7 для повноти.',
        concepts: [
          {
            name: '12 типів author\'s tone з прикладами',
            def: 'Кожен тон має характерні слова-маркери. Запам\'ятай — і впізнаєш миттєво.',
            asciiInline:
              'Tone               Опис                       Маркери у тексті\n' +
              '──────────────  ─────────────────────────  ──────────────────────────────\n' +
              'reassuring       заспокійливий              fortunately, in most cases,\n' +
              '                                              contrary to fears, no need to worry\n' +
              '\n' +
              'alarming         тривожний/попереджуваль-   disaster, threat, imminent,\n' +
              '                  ний                         urgent, catastrophic\n' +
              '\n' +
              'neutral          об\'єктивний, нейтр.         research suggests, studies show,\n' +
              '                                              data indicates\n' +
              '\n' +
              'critical          критичний (но не іронія)   however, yet, problematic,\n' +
              '                                              questionable, lacking\n' +
              '\n' +
              'skeptical         сумнівається                supposedly, allegedly, claims,\n' +
              '                                              but the evidence is weak\n' +
              '\n' +
              'ironic            іронія/sarcasm              лапки на нелогічних місцях,\n' +
              '                                              гіпербола, "only certainty is..."\n' +
              '\n' +
              'didactic          повчальний/настав.          one must, it is important to,\n' +
              '                                              the lesson is, this teaches us\n' +
              '\n' +
              'nostalgic         ностальгічний                in the old days, used to,\n' +
              '                                              once, gone forever\n' +
              '\n' +
              'enthusiastic      захоплений, оптимістичн.   remarkable, breakthrough,\n' +
              '                                              revolutionary, exciting\n' +
              '\n' +
              'cautious          обережний у припущеннях     may, might, possibly,\n' +
              '                                              tentatively suggests\n' +
              '\n' +
              'persuasive         переконує/просуває          you should, the answer is\n' +
              '                                              clear, undeniably\n' +
              '\n' +
              'dismissive        зневажливий, відкидає        merely, just, nothing more\n' +
              '                                              than, hardly worth'
          },
          {
            name: '6 типів author\'s purpose',
            def: 'Чому автор написав цей текст?',
            asciiInline:
              'Purpose           Структура тексту              Приклад фрази-сигналу\n' +
              '──────────────  ──────────────────────────  ────────────────────────\n' +
              'TO INFORM         Опис фактів, нейтрально     "research has shown",\n' +
              '                                                "the report describes"\n' +
              '\n' +
              'TO PERSUADE       Аргументи + заклик до дії   "you should consider",\n' +
              '                                                "the evidence is clear"\n' +
              '\n' +
              'TO ENTERTAIN       Розповідь, гумор             "imagine that...", анекдоти\n' +
              '\n' +
              'TO WARN            Опис небезпеки + рекоменд.  "without urgent action,",\n' +
              '                                                "the consequences would be"\n' +
              '\n' +
              'TO COMPARE         X vs Y, переваги/недоліки    "while X..., Y...",\n' +
              '                                                "in contrast"\n' +
              '\n' +
              'TO CORRECT         Спростувати міф/помилку     "it is a myth that...",\n' +
              '(MYTH-BUST)                                     "in reality", "the truth is"'
          }
        ]
      }
    ]
  };
})();
