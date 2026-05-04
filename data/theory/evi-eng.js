/* theory/evi-eng.js — playbook + коротка теорія для ЄВІ Англ. */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.theory = window.EVI_DATA.theory || {};

  window.EVI_DATA.theory['evi-eng'] = {
    title: 'ЄВІ Англійська — playbook',
    sections: [

      /* ============ 1: Matching headings ============ */
      {
        key: 'reading-headings',
        title: 'Matching headings — стратегії',
        summary: [
          { type: 'p', text:
            '<strong>1 завдання, 6 пар, 6 балів. Час: 8-10 хв.</strong> ' +
            '6 пронумерованих параграфів + 7 заголовків (A–G), один зайвий (extra). ' +
            'Перевіряється здатність вловлювати головну думку (main idea) параграфа.'
          },

          { type: 'h', text: ' Алгоритм за 8 хвилин (методика Cambridge/IELTS)' },
          { type: 'ol', items: [
            'Прочитай <strong>усі 7 заголовків</strong>. Підкресли key words у кожному.',
            'До кожного параграфа: читай <strong>лише перше + останнє речення</strong> — там main idea з ймовірністю 80%.',
            'Шукай у параграфі <strong>СИНОНІМИ</strong> key words заголовка, не точні слова.',
            'Викреслюй використаний заголовок зі списку.',
            '<strong>Зайвий заголовок (extra)</strong> зазвичай надто загальний → відкидай ОСТАННІМ, коли інші вже зматчені.'
          ]},

          { type: 'h', text: ' Коротка теорія: типи параграфів' },
          { type: 'ul', items: [
            '<strong>Topic sentence + supporting</strong>: 1-е речення = головна думка, далі деталі/приклади.',
            '<strong>Funnel structure</strong>: загальна теза → звуження до конкретики наприкінці.',
            '<strong>Reverse funnel</strong>: приклад/деталь → узагальнення в кінці. Тут main idea — в ОСТАННЬОМУ реченні.',
            '<strong>Compare/contrast</strong>: дві ідеї всередині одного параграфа. Заголовок про різницю/спільне.'
          ]},

          { type: 'h', text: '! 4 типові пастки' },
          { type: 'ul', items: [
            '<strong>Точне слово з заголовка є В КІЛЬКОХ параграфах</strong> → це distractor. Парафраз — справжня відповідь.',
            '<strong>Заголовок "виглядає" відповідним до параграфа</strong>, але охоплює тільки одну деталь, не main idea.',
            '<strong>Подібні заголовки (B і D)</strong> часто йдуть у парі — обирай більш специфічний.',
            '<strong>Зайвий заголовок (extra)</strong> часто звучить переконливо — щоб збити з пантелику.'
          ]}
        ],
        glossary: [
          { term: 'Heading', def: 'Заголовок-назва параграфа. У завданні їх 7 (A–G), пронумерованих параграфів — 6.' },
          { term: 'Key words', def: 'Опорні слова заголовка, що несуть основний зміст. Зазвичай іменники й прикметники.' },
          { term: 'Topic sentence', def: 'Перше речення параграфа, що зазвичай містить головну думку. Англомовна академічна традиція дуже строго цього дотримується.' },
          { term: 'Skim reading', def: 'Швидке "поверхневе" читання для розуміння загальної структури. Ідеально для matching.' },
          { term: 'Scan reading', def: 'Цілеспрямований пошук конкретного слова/факту. Для перевірки гіпотези.' },
          { term: 'Paraphrase', def: 'Передача думки іншими словами. У ЄВІ matching правильні відповіді — майже завжди парафраз.' },
          { term: 'Distractor', def: 'Заголовок-обманка, що містить точні слова з тексту, але не описує main idea.' },
          { term: 'Synonyms', def: 'Слова з близьким значенням: hardship — difficulty, modest — humble, fascination — interest.' }
        ],
        cards: [
          { front: 'Що читати першим?', back: '<strong>Заголовки</strong>. Підкресли key words у кожному. Тільки потім переходь до параграфів.' },
          { front: 'Скільки заголовків зайвих?', back: '<strong>Один (extra)</strong>. У тебе 7 заголовків на 6 параграфів.' },
          { front: 'Куди дивитись у параграфі?', back: '<strong>Перше + останнє речення</strong>. У 80% випадків там main idea (topic sentence).' },
          { front: 'Точне слово з заголовка є у тексті — добре чи погано?', back: '<strong>Підозріло.</strong> Часто це distractor. Шукай парафраз / синонім.' },
          { front: 'Як впізнати extra-заголовок?', back: 'Звучить надто загально / стосується теми, але не описує жодного конкретного параграфа.' },
          { front: 'З якого параграфа починати?', back: 'З найпростішого (де є рідкісний термін, що збігається). Складні залиш на кінець.' },
          { front: 'Заголовок-парафраз vs дослівний?', back: 'Правильна відповідь = парафраз. Дистрактор = дослівні слова з тексту.' },
          { front: 'Funnel vs reverse-funnel параграф?', back: 'Funnel — main idea на початку. Reverse-funnel — main idea в кінці. Тому читай і те, і те.' },
          { front: 'Skim vs scan?', back: 'Skim — швидке читання для загального розуміння. Scan — пошук конкретного слова/факту.' },
          { front: 'Parafraza синонімами — що шукати?', back: 'У заголовку "growing market" → у тексті може бути "expanding industry" або "rising demand".' },
          { front: 'Подібні заголовки A і D — як обирати?', back: 'Обирай більш специфічний під параграф. Загальніший залишається extra.' },
          { front: 'Час на 6 пар?', back: '<strong>~8 хвилин</strong>. ≈ 1.3 хв на пару. Якщо 2+ хв на одну — пропусти, повернись.' }
        ],
        lifehacks: [
          { title: 'Заголовки → key words → синоніми', text: 'Підкресли 1-2 key words у кожному заголовку. У тексті шукай їхні СИНОНІМИ, не повтори.', source: 'IELTS Liz' },
          { title: 'Не починай з 1-го параграфа', text: 'Якщо параграф 1 не очевидний, починай з найлегших. Складні залишай на кінець.' },
          { title: 'Викреслюй використане', text: 'Кожен раз, коли матчиш заголовок, викреслюй його. Залишок звужує вибір для наступних.' },
          { title: 'Параграф = головна тема + деталі', text: 'Заголовок описує ГОЛОВНУ. Деталі — це "приманки". Не плутай.' },
          { title: 'Час', text: 'На 6 пар — 8 хвилин. Якщо 2 хв на одне — пропусти, повернись пізніше.' },
          { title: 'Двойник-заголовок', text: 'Якщо A і D звучать подібно — обирай той, що БІЛЬШ СПЕЦИФІЧНИЙ під параграф. Загальніший залишається extra.' }
        ]
      },

      /* ============ 2: Reading MC ============ */
      {
        key: 'reading-mc',
        title: 'Reading: choice 1/4 — playbook',
        summary: [
          { type: 'p', text:
            '<strong>5 окремих коротких текстів × 1 запитання = 5 балів. Час: ~10 хв.</strong> ' +
            'Тексти 70-150 слів, питання різного типу.'
          },

          { type: 'h', text: ' Алгоритм на 1 текст' },
          { type: 'ol', items: [
            '<strong>Read the question first</strong> — зрозумій тип (detail / inference / tone / vocabulary).',
            'Skim текст за 30 сек.',
            'Scan за ключовими словами питання.',
            '<strong>Eliminate</strong> неправильні (метод виключення) ДО вибору правильного.',
            'Перевір: відповідь спирається на ТЕКСТ, а не на ерудицію.'
          ]},

          { type: 'h', text: ' Коротка теорія: 5 типів питань' },
          { type: 'ul', items: [
            '<strong>Detail (factual)</strong>: пряма деталь у тексті. Маркер: "According to the text…", "What does the author say about X?". Відповідь — парафраз.',
            '<strong>Inference</strong>: висновок, що не озвучується. Маркер: "implies", "suggests", "we can infer". Не цитата, а logic step.',
            '<strong>Vocabulary in context</strong>: значення слова в контексті. Маркер: "The word X (line N) most nearly means…". Підстав варіанти у речення.',
            '<strong>Reference</strong>: до чого відноситься "this/they/it/such". Знайди антецедент у попередньому реченні.',
            '<strong>Tone / opinion / purpose</strong>: ставлення автора. Маркер: "The author\'s tone is…", "The purpose of this passage is…".'
          ]},

          { type: 'h', text: ' Tone words (треба знати)' },
          { type: 'ul', items: [
            '<strong>Reassuring</strong> (заспокійливий): "contrary to fear", "fortunately", "in most cases" → автор знижує тривогу.',
            '<strong>Alarming</strong> (тривожний): "disaster", "imminent threat", "we cannot afford" → нагнітання.',
            '<strong>Neutral / objective</strong>: "research suggests", "data shows", "according to" → нейтральне викладення.',
            '<strong>Critical / skeptical</strong>: "however", "yet", "questionable" → автор сумнівається або критикує.',
            '<strong>Ironic</strong>: лапки на нелогічних місцях, протиставлення норми очікуванням.'
          ]},

          { type: 'h', text: '! 4 типові пастки' },
          { type: 'ul', items: [
            '<strong>"Майже правильна" відповідь</strong>: точні слова з тексту, але змінено квантор/час/суб\'єкт.',
            '<strong>Категоричний дистрактор</strong>: "always", "never", "all", "only" — у живих текстах рідкість.',
            '<strong>Додумування з ерудиції</strong>: відповідь "звучить розумно", але немає в тексті.',
            '<strong>Заперечення підстави</strong>: автор сказав "more X", дистрактор каже "less Y" — не та сама річ.'
          ]}
        ],
        glossary: [
          { term: 'Inference', def: 'Висновок, що випливає з тексту, але не озвучується прямо. Шукай logic chain: A→B→C.' },
          { term: 'Tone', def: 'Емоційне забарвлення: reassuring, alarming, neutral, critical, ironic. Шукай слова-маркери.' },
          { term: 'Purpose', def: 'Ціль автора: to inform / to persuade / to entertain / to warn / to compare.' },
          { term: 'Implies / suggests', def: 'Натякає, припускає (на відміну від states / claims — стверджує прямо).' },
          { term: 'Antecedent', def: 'Іменник, до якого відноситься займенник (this/it/they). Знаходиться у попередньому реченні.' },
          { term: 'Quantifier', def: 'Слово кількості: all/most/many/some/few/none. Підміна квантора в дистракторі — найчастіша пастка.' },
          { term: 'Hedging', def: 'Маркери непевності: "may", "tends to", "is likely to". Авторам властиве hedging — категоричні відповіді підозрілі.' }
        ],
        cards: [
          { front: 'Question word "implies" → шукати?', back: '<strong>Inference</strong>: висновок, що випливає з тексту. НЕ пряма цитата.' },
          { front: 'Question "What does the author say about X?" → шукати?', back: '<strong>Detail</strong>: пряма деталь у тексті, але відповідь буде парафразом.' },
          { front: 'Question "The tone is best described as…" → шукати?', back: 'Слова-маркери в тексті: "fortunately" (reassuring), "alarming" (alarming), "however" (critical).' },
          { front: 'Question "the purpose of this passage is…" → шукати?', back: '<strong>Purpose</strong>: to inform / persuade / entertain / warn / compare. Дивись на загальну функцію тексту.' },
          { front: 'Question "the word X most nearly means…" → шукати?', back: '<strong>Vocabulary in context</strong>. Підстав варіанти у речення — який зберігає сенс.' },
          { front: 'Дистрактор з "always/never/all" — підозрілий?', back: '<strong>Дуже підозрілий.</strong> Реальні тексти рідко такі категоричні. У текстах — "often", "many".' },
          { front: 'Дистрактор містить точні слова з тексту?', back: '<strong>Підозріло.</strong> Часто це парафраз-пастка зі зміненим змістом. Правильна — рідше дослівна.' },
          { front: '"This/it/they" — як знайти референт?', back: 'Шукай у попередньому реченні іменник, що його можна замінити цим займенником. Перевір узгодження за числом.' },
          { front: 'Hedging words — як читати?', back: '"may", "tends to", "is likely to" — авторам властиве hedging. Категоричні відповіді в тестах підозрілі.' },
          { front: 'Покрокова стратегія на 1 текст?', back: '1) Прочитати питання. 2) Skim тексту. 3) Scan ключових слів. 4) Виключити 2 явно неправильні. 5) Обрати з 2.' },
          { front: 'Час на 1 текст?', back: '~2 хв. На 5 текстів — 10 хв. Якщо застряг — пропусти, повернись.' },
          { front: 'Eliminate vs обирати правильну?', back: 'Спершу виключити явно хибні (легше). Потім вибрати між 2 кандидатами — простіше за 4.' }
        ],
        lifehacks: [
          { title: 'Read question first', text: 'Спершу читай питання, потім скан тексту. Економить 30-50% часу.' },
          { title: 'Eliminate перш ніж вибрати', text: 'Знайди 2 явно хибні варіанти і виключи. З 4 → 2 — легше зробити правильний вибір.' },
          { title: '"Always", "never", "all", "only" — обережно', text: 'Категоричні слова — топ-маркер дистрактора. Якщо в тексті "often" → відповідь "always" — пастка.' },
          { title: 'Парафраз — частіше правильний', text: 'Якщо варіант повторює слова тексту дослівно — це ймовірно дистрактор. Якщо переказує — правдоподібно правильний.' },
          { title: 'Tone → слова-маркери', text: '"Contrary to fear" → reassuring. "Disaster" → alarming. "However/yet" → critical/balanced.' },
          { title: 'Не привноси ерудицію', text: 'Якщо "знаєш правильну" з життя, але її НЕМА в тексті — це не правильна відповідь у ЄВІ.' }
        ]
      },

      /* ============ 3: Use of English (cloze) ============ */
      {
        key: 'use-of-english',
        title: 'Use of English (cloze) — playbook',
        summary: [
          { type: 'p', text:
            '<strong>19 пропусків у 1-2 текстах = 19 балів. Час: 25-30 хв.</strong> ' +
            'Найбільший вклад у бал. Тут перевіряється граматика і колокації.'
          },

          { type: 'h', text: ' Алгоритм на 1 пропуск (~1.5 хв)' },
          { type: 'ol', items: [
            'Прочитай <strong>все речення з пропуском</strong> + сусіднє.',
            'Визнач <strong>тип пропуску</strong>: verb / noun / adj / preposition / linker / modal.',
            'Застосуй відповідний чек-лист (нижче).',
            'Підстав варіант → перевір <strong>звучання</strong>. Носії мови говорять природно.'
          ]},

          { type: 'h', text: ' 5 типів пропусків і чек-листи' },

          { type: 'h', text: '1. VERB (дієслово) — найчастіший' },
          { type: 'ol', items: [
            'Знайди <strong>підмет</strong>: singular чи plural?',
            'Визнач <strong>час</strong>: Present / Past / Future / Perfect / Continuous?',
            'Обери <strong>форму</strong>: V (інфінітив) / V-s (3 особа одн. Pres.) / V-ed (Past) / V-ing (Continuous/Gerund) / V3 (Past Participle).'
          ]},
          { type: 'note', text:
            '<strong>Топ-помилки</strong>: "advice" → singular (advice IS), "news" → singular (news IS), ' +
            '"studies show" (мн.), "study shows" (одн.).'
          },

          { type: 'h', text: '2. NOUN' },
          { type: 'ul', items: [
            '<strong>Countable</strong>: можна "1, 2, 3" → артикль "a/an" або "the".',
            '<strong>Uncountable</strong>: не рахується (water, advice, information) → без "a/an".',
            'Якщо вже згадували — артикль "the".'
          ]},

          { type: 'h', text: '3. ADJECTIVE / ADVERB' },
          { type: 'ul', items: [
            '<strong>Comparative</strong>: -er / more (для довгих).',
            '<strong>Superlative</strong>: -est / most.',
            '<strong>Gradable</strong> (very, quite): big, interesting, hot.',
            '<strong>Non-gradable</strong> (absolutely, totally): perfect, dead, freezing.'
          ]},

          { type: 'h', text: '4. PREPOSITION (колокації — заучувати!)' },
          { type: 'ul', items: [
            '<strong>depend ON, interested IN, listen TO, look forward TO</strong>',
            '<strong>afraid OF, capable OF, proud OF, full OF</strong>',
            '<strong>good AT, bad AT, surprised AT/BY</strong>',
            '<strong>belong TO, married TO, similar TO</strong>',
            '<strong>different FROM, suffer FROM</strong>',
            '<strong>responsible FOR, famous FOR</strong>'
          ]},

          { type: 'h', text: '5. LINKERS (зв\'язки)' },
          { type: 'ul', items: [
            '<strong>Контраст</strong>: although, though, even though, however, yet, but',
            '<strong>Причина</strong>: because, since, as, due to',
            '<strong>Наслідок</strong>: so, therefore, thus, as a result',
            '<strong>Додавання</strong>: moreover, furthermore, in addition, besides',
            '<strong>Послідовність</strong>: firstly, secondly, finally, then',
            '<strong>Умова</strong>: if, unless, provided that, as long as'
          ]},

          { type: 'h', text: ' Conditionals (тестують ВЖЕ ЗАВЖДИ — 2-3 пропуски)' },
          { type: 'ul', items: [
            '<strong>Type 0</strong> (universal truth): if + Present → Present. <em>If you heat water, it boils.</em>',
            '<strong>Type 1</strong> (real future): if + Present → will/may + V. <em>If it rains, we\'ll stay.</em>',
            '<strong>Type 2</strong> (unreal present): if + Past → would + V. <em>If I knew, I would tell.</em> Subjunctive: <em>If I WERE</em> для всіх осіб.',
            '<strong>Type 3</strong> (unreal past): if + Past Perfect → would have + V3. <em>If I had known, I would have told.</em>'
          ]},
          { type: 'note', text:
            '! <strong>НІКОЛИ "will" в if-clause Type 1!</strong> Топ-1 помилка українців. ' +
            '"If it WILL rain" → −. "If it RAINS" → +.'
          },

          { type: 'h', text: ' Used to vs Be used to (часта пастка)' },
          { type: 'ul', items: [
            '<strong>used to + V (інфінітив без to)</strong>: повторювана дія в минулому, що зараз НЕ відбувається. <em>I used to smoke.</em>',
            '<strong>be used to + Ving</strong>: стан звиклості. <em>I am used to driving in heavy traffic.</em>',
            'У питаннях/запереченнях: <em>Did he USE to smoke?</em> (без -d).'
          ]},

          { type: 'h', text: '! Топ-10 пасток' },
          { type: 'ol', items: [
            '<em>Will</em> в if-clause Type 1.',
            '<em>"news" / "advice" / "information"</em> з plural verb. Усі — singular.',
            '<em>"either"</em> у стверджувальних. Це для заперечень. Стверджувальне → "too".',
            '<em>"used to was"</em>. Правильно — "used to be".',
            '<em>"more better"</em>. Подвійний компаратив. Правильно — "better".',
            '<em>"more cheaper"</em>. Те саме. "Cheaper" — компаратив, "more" зайве.',
            '<em>"in the morning, in the evening, AT night"</em>. Не "in the night".',
            '<em>"on Monday"</em>, не "in Monday".',
            '<em>"I am agree"</em>. Правильно — "I agree" (без be).',
            '<em>"depend FROM"</em>. Правильно — "depend ON".'
          ]}
        ],
        glossary: [
          { term: 'Cloze', def: 'Тест із пропусками. У ЄВІ — граматичний cloze, де треба обрати правильну форму з 4 варіантів.' },
          { term: 'Subjunctive', def: 'Умовний спосіб; у Type 2 conditional → "were" для всіх осіб (If I were rich…).' },
          { term: 'Modal verb', def: 'can, could, may, might, must, should, will, would. Виражає можливість/обов\'язок/припущення.' },
          { term: 'Collocation', def: 'Стійке сполучення слів: depend ON, interested IN, make a decision, do homework. Заучувати парами.' },
          { term: 'Gerund', def: 'Дієприкметник на -ing у функції іменника: "I enjoy SWIMMING".' },
          { term: 'Conditional Type 0/1/2/3', def: '0 — універсальна істина; 1 — реальне майбутнє; 2 — нереальне теперішнє; 3 — нереальне минуле.' },
          { term: 'Linker', def: 'Сполучник, що зв\'язує речення: however (контраст), therefore (наслідок), although (контраст), moreover (додавання).' },
          { term: 'Countable / Uncountable', def: 'Іменники, що рахуються (book, car) vs не рахуються (water, advice). Перші — з артиклем "a/an", другі — без.' },
          { term: 'Comparative / Superlative', def: 'Ступені порівняння: bigger / biggest, more interesting / most interesting.' }
        ],
        cards: [
          { front: 'If + Present, ___ + V', back: '<strong>will/may + V</strong>. Type 1. НІКОЛИ will в if-clause!' },
          { front: 'If + Past, ___ + V', back: '<strong>would + V</strong>. Type 2 (unreal present).' },
          { front: 'If + Past Perfect, ___ + V3', back: '<strong>would have + V3</strong>. Type 3 (unreal past).' },
          { front: 'used to + ?', back: '<strong>V (інфінітив без to)</strong>. Минула звичка, що зараз не повторюється.' },
          { front: 'be used to + ?', back: '<strong>Ving</strong>. Стан звиклості. "I am used to driving."' },
          { front: '"news" / "advice" — singular чи plural?', back: '<strong>Singular.</strong> "The news IS good." "A piece OF advice".' },
          { front: '"either" vs "too"', back: '<strong>too</strong> — у стверджувальних, <strong>either</strong> — у заперечних.' },
          { front: 'No longer + ?', back: 'Дієслово стану (be/seem/feel/look) + прикметник. "No longer seem reliable".' },
          { front: 'The first / only / last + ?', back: 'Інфінітив <strong>to + V</strong>. "She was the first to arrive."' },
          { front: 'depend ___ ?', back: '<strong>ON</strong>. "Depend on the situation". НЕ "from".' },
          { front: 'interested ___ ?', back: '<strong>IN</strong>. "Interested in art".' },
          { front: 'afraid ___ ?', back: '<strong>OF</strong>. "Afraid of the dark".' },
          { front: 'good ___ math', back: '<strong>AT</strong>. "Good at math".' },
          { front: 'married ___ X', back: '<strong>TO</strong>. "Married to John".' },
          { front: 'different ___ ?', back: '<strong>FROM</strong> (BrE) або <strong>THAN</strong> (AmE). У ЄВІ — FROM.' },
          { front: 'Subjunctive у Type 2?', back: 'Завжди <strong>"were"</strong> для всіх осіб: "If I WERE rich…".' },
          { front: 'Should we use "more" + comparative?', back: '<strong>НІ.</strong> "More better" — помилка. "Better" — це вже компаратив.' },
          { front: '"in the morning" / "at night" — узгодженість?', back: 'Не плутай: <strong>in the morning/afternoon/evening</strong>, але <strong>AT night</strong>.' }
        ],
        lifehacks: [
          { title: 'Verb pattern: підмет → час → форма', text: 'Спершу визнач підмет (s./pl.), потім час, потім форму. 80% cloze на дієслова.' },
          { title: 'Conditional — головна підказка в if-clause', text: 'Present → Type 1 (will). Past → Type 2 (would). Past Perfect → Type 3 (would have).' },
          { title: 'НІКОЛИ will в if-clause Type 1', text: 'Топ-1 помилка українців. "If it WILL rain" → завжди "If it RAINS".' },
          { title: 'Колокація — пара дієслово+прийменник', text: 'depend ON, interested IN, afraid OF — заучуй парами. Перевір через "як завжди говорять".' },
          { title: 'Linkers за функцією', text: 'Контраст: although/however. Причина: because/since. Наслідок: so/therefore. Додавання: moreover.' },
          { title: 'Перевір через "звучання"', text: 'Якщо речення звучить дивно — швидше за все, помилка. Носії використовують лише природні форми.' },
          { title: 'used to завжди з V1', text: '"used to + V (інфінітив без to)". У питанні "Did he USE to smoke?" — без -d.' },
          { title: 'Plural vs Singular — топ пастка', text: '"news/advice/information" — singular. "Studies show", але "study shows".' },
          { title: 'Якщо геть не знаєш — обирай short form', text: 'У cloze частіше правильні короткі форми (V, V-s, V-ed). Складні (would have been + Ving) — рідше.' }
        ]
      },

      /* ==================== MODAL VERBS (B1-B2) ==================== */
      {
        key: 'modal-verbs',
        title: 'Modal verbs (модальні дієслова)',
        summary: [
          { type: 'p', text: '<strong>Часті в cloze ЄВІ.</strong> Модальні дієслова виражають можливість, обов\'язок, заборону, дозвіл. Не змінюються за особами (he can, не "cans").' },
          { type: 'h', text: 'Основні модальні' },
          { type: 'ul', items: [
            '<strong>can / could</strong>: вміння, можливість ("I can swim", "Could you help?")',
            '<strong>may / might</strong>: дозвіл або ймовірність ("It may rain"; "May I leave?")',
            '<strong>must / mustn\'t</strong>: сильний обов\'язок або заборона ("You must wear a helmet"; "You mustn\'t smoke")',
            '<strong>have to / don\'t have to</strong>: зовнішня необхідність або її відсутність ("I have to work tomorrow"; "You don\'t have to come")',
            '<strong>should / shouldn\'t</strong>: порада, рекомендація ("You should rest")',
            '<strong>will / would</strong>: майбутнє, ввічливі прохання ("Will you come?", "Would you like coffee?")'
          ]},
          { type: 'h', text: 'Тонкі відмінності — топ-3 пасток' },
          { type: 'ul', items: [
            '<strong>must vs have to</strong>: must — внутрішня переконаність, have to — зовнішня необхідність',
            '<strong>mustn\'t vs don\'t have to</strong>: mustn\'t — заборона, don\'t have to — нема обов\'язку',
            '<strong>may vs might</strong>: may — більш формальне, might — слабша ймовірність'
          ]},
          { type: 'h', text: 'Modal + Perfect (дедуктивне минуле)' },
          { type: 'ul', items: [
            '<strong>must have done</strong> — упевнений висновок про минуле ("He must have left")',
            '<strong>can\'t have done</strong> — неможливо ("She can\'t have known")',
            '<strong>could/might/may have done</strong> — можливо ("It might have been Tom")',
            '<strong>should have done</strong> — мало бути зроблено, але не зроблено (жаль)',
            '<strong>shouldn\'t have done</strong> — не мало бути зроблено, але зроблено'
          ]}
        ],
        glossary: [
          { term: 'must', def: 'Сильний обов\'язок або переконаний висновок. "You must read this" / "He must be tired".' },
          { term: 'have to', def: 'Зовнішня необхідність. "I have to be at work by 9".' },
          { term: 'should', def: 'Порада, очікування. "You should see a doctor".' },
          { term: 'can', def: 'Вміння або дозвіл. "Can you swim?" "Can I open the window?"' },
          { term: 'could', def: 'Минула здатність ("I could swim at 5") або ввічливе прохання ("Could you help?").' },
          { term: 'may', def: 'Формальний дозвіл або ймовірність ("It may rain", "May I leave?").' },
          { term: 'might', def: 'Слабша ймовірність ("It might rain — but probably not").' },
          { term: 'will', def: 'Майбутнє, готовність ("I will help you").' },
          { term: 'would', def: 'Ввічливість ("Would you like..."), гіпотетика в Cond. Type 2 ("If I had time, I would...").' },
          { term: 'must have V3', def: 'Упевнений висновок про минуле. "She must have left" — впевнений, що пішла.' },
          { term: 'can\'t have V3', def: 'Неможливо у минулому. "He can\'t have known" — точно не знав.' },
          { term: 'should have V3', def: 'Мало бути зробленим (жаль/докір). "I should have studied harder".' }
        ],
        cards: [
          { front: 'must vs have to — різниця?', back: 'must — внутрішнє переконання ("я мушу це зробити"). have to — зовнішня необхідність ("мене зобов\'язали").' },
          { front: 'mustn\'t vs don\'t have to — різниця?', back: 'mustn\'t — ЗАБОРОНА. don\'t have to — НЕМА обов\'язку (можна, але не обов\'язково).' },
          { front: 'should have done — що означає?', back: 'Мало бути зроблено, але НЕ зроблено. Жаль або докір. "I should have called you".' },
          { front: 'must have done vs can\'t have done?', back: 'must have — впевнений висновок (так було). can\'t have — впевнений, що НЕ було.' },
          { front: 'may vs might?', back: 'may — більше formal або сильніша ймовірність. might — слабша ймовірність. Часто взаємозамінні.' },
          { front: 'could vs was/were able to?', back: 'could — загальна минула здатність. was/were able to — успіх у конкретній ситуації ("He was able to escape").' }
        ],
        lifehacks: [
          { title: 'Заборона vs відсутність обов\'язку', text: 'mustn\'t = заборонено. don\'t have to = не обов\'язково. На іспиті часто плутають — пам\'ятай протиставлення.' },
          { title: 'should have done = жаль', text: 'Якщо в реченні відчувається жаль ("я не зробив, а слід було") — це should have V3.' },
          { title: 'must have done = впевнений висновок про минуле', text: 'Бачиш мокру дорогу зранку → "It must have rained last night". Це не обов\'язок — це дедукція.' }
        ]
      },

      /* ==================== PASSIVE VOICE (B1-B2) ==================== */
      {
        key: 'passive-voice',
        title: 'Passive Voice (пасивний стан)',
        summary: [
          { type: 'p', text: '<strong>Часті завдання в cloze.</strong> Будується через be + V3 (Past Participle). Підмет — об\'єкт дії, не виконавець.' },
          { type: 'h', text: 'Утворення в основних часах' },
          { type: 'ul', items: [
            '<strong>Present Simple</strong>: am/is/are + V3 ("Letters are sent daily")',
            '<strong>Past Simple</strong>: was/were + V3 ("The cake was eaten")',
            '<strong>Future Simple</strong>: will be + V3 ("It will be done")',
            '<strong>Present Continuous</strong>: am/is/are being + V3 ("It is being repaired")',
            '<strong>Present Perfect</strong>: have/has been + V3 ("It has been finished")',
            '<strong>Past Perfect</strong>: had been + V3 ("It had been built before")',
            '<strong>Modal passive</strong>: modal + be + V3 ("It must be done", "It can be seen")'
          ]},
          { type: 'h', text: 'Коли вживати пасив' },
          { type: 'ul', items: [
            'Виконавець невідомий або не важливий ("My bike was stolen")',
            'Акцент на дії, не на тому, хто її виконав ("Penicillin was discovered in 1928")',
            'Офіційний / науковий стиль ("The experiment was conducted")',
            'Коли об\'єкт — головна тема речення'
          ]},
          { type: 'h', text: 'BY-agent — коли потрібен' },
          { type: 'ul', items: [
            'Якщо виконавець ВАЖЛИВИЙ для змісту: "Hamlet was written BY Shakespeare"',
            'Якщо виконавець очевидний — опускаємо: "He was arrested" (поліцією зрозуміло)',
            'З by — лише живі/активні агенти. З інструментом — through/with: "It was opened with a key"'
          ]}
        ],
        glossary: [
          { term: 'Active voice', def: 'Підмет виконує дію: "The cat ate the fish".' },
          { term: 'Passive voice', def: 'Підмет — об\'єкт дії: "The fish was eaten by the cat".' },
          { term: 'Past Participle (V3)', def: 'Третя форма дієслова: opened, broken, written. Незмінна, використовується в Perfect і Passive.' },
          { term: 'Get-passive', def: 'Розмовна альтернатива be-passive: "He got promoted" замість "He was promoted". Підкреслює зміну стану.' },
          { term: 'Causative (have something done)', def: 'Хтось щось робить ДЛЯ нас: "I had my hair cut" — мені постригли волосся.' }
        ],
        cards: [
          { front: 'Утвір пасив у Past Simple "They built the house"', back: '"The house was built (by them)". was/were + V3.' },
          { front: 'Утвір пасив у Present Perfect "They have finished it"', back: '"It has been finished". have/has been + V3.' },
          { front: 'Утвір пасив з модальним "Someone must clean it"', back: '"It must be cleaned". modal + be + V3.' },
          { front: 'Causative — приклад', back: '"I had my car repaired" = мені відремонтували машину. have + obj + V3.' },
          { front: 'Get-passive vs Be-passive?', back: 'Be-passive — нейтральне ("He was injured"). Get-passive — динамічне, розмовне ("He got injured").' }
        ],
        lifehacks: [
          { title: 'Алгоритм перетворення active → passive', text: '1) Object → стає підметом. 2) Дієслово → відповідна форма be + V3. 3) Subject → з прийменником by або зникає.' },
          { title: 'Без by, якщо виконавець очевидний', text: '"He was arrested" — без "by police". "She was elected" — без "by voters".' },
          { title: 'У cloze часто — Present Perfect Passive', text: '"It has been done" — "вже зроблено" — улюблена форма для офіційних текстів.' }
        ]
      },

      /* ==================== ARTICLES (B1-B2) ==================== */
      {
        key: 'articles',
        title: 'Articles (артиклі a / an / the / zero)',
        summary: [
          { type: 'p', text: '<strong>Топ-пастка для слов\'янських мов.</strong> Ми не маємо артиклів, тому це складно. У ЄВІ зустрічається в cloze.' },
          { type: 'h', text: 'Базове правило' },
          { type: 'ul', items: [
            '<strong>a / an</strong>: один з багатьох, перша згадка ("I saw a dog")',
            '<strong>the</strong>: вже відомий, єдиний у своєму класі, контекст вказує конкретно ("the dog ran away")',
            '<strong>zero (∅)</strong>: загальні, абстрактні поняття, plural у загальному значенні ("Dogs are loyal", "Life is short")'
          ]},
          { type: 'h', text: 'A vs AN' },
          { type: 'ul', items: [
            '<strong>a</strong> перед приголосним ЗВУКОМ: a book, a university (звук /j/), a one-way street',
            '<strong>an</strong> перед голосним ЗВУКОМ: an apple, an hour (h німе), an MBA (звук /e/)',
            'Орієнтуйся на ЗВУК, не на букву'
          ]},
          { type: 'h', text: 'Коли THE' },
          { type: 'ul', items: [
            'Унікальні об\'єкти: the Sun, the Earth, the moon, the sky',
            'Друга згадка: "I saw a cat. The cat was black."',
            'Конкретизація of-фразою: the capital of France',
            'Superlatives: the best, the most expensive',
            'Назви річок, океанів, гірських систем: the Nile, the Atlantic, the Alps',
            'Назви народів у множині: the British, the Ukrainians',
            'Музичні інструменти: play the piano'
          ]},
          { type: 'h', text: 'Коли ZERO (∅)' },
          { type: 'ul', items: [
            'Загальні плюрали: ∅ Cats are independent',
            'Абстракції: ∅ Love is blind, ∅ Time flies',
            'Imена власні (більшість): ∅ John, ∅ London, ∅ France',
            'Спорт, мови, окремі вислови: play ∅ football, speak ∅ English, go to ∅ school (як учень)'
          ]}
        ],
        glossary: [
          { term: 'Definite article (the)', def: 'Конкретний, відомий або єдиний об\'єкт.' },
          { term: 'Indefinite article (a/an)', def: 'Один з багатьох, неконкретний, перша згадка. Лише з singular countable.' },
          { term: 'Zero article (∅)', def: 'Відсутність артикля. Загальні поняття, plural без конкретики, абстракції.' },
          { term: 'Countable noun', def: 'Іменник, який можна злічити (book, idea). Може мати a/an і plural.' },
          { term: 'Uncountable noun', def: 'Незлічуваний (water, advice, information). Не вживає a/an, не має plural.' }
        ],
        cards: [
          { front: 'A or AN: ___ university?', back: 'A university. Звук /j/ — приголосний, хоча буква u.' },
          { front: 'A or AN: ___ hour?', back: 'An hour. H німе, починається з голосного звуку.' },
          { front: '___ Sun is hot. — який артикль?', back: 'The Sun. Унікальний об\'єкт.' },
          { front: '___ Cats are pets. — який артикль?', back: '∅ (zero). Загальне твердження про всіх котів.' },
          { front: 'Play ___ piano vs Play ___ football. — артикль?', back: 'play THE piano (інструменти з the). play ∅ football (спорт без артикля).' },
          { front: 'Go to ___ school vs go to ___ school?', back: 'go to ∅ school (як учень — навчатися). go to THE school (конкретна будівля, можливо забрати дитину).' }
        ],
        lifehacks: [
          { title: 'Перша згадка — a/an, друга — the', text: '"I bought a car. The car broke down" — класична схема. У cloze це найчастіша підказка.' },
          { title: 'Вода і поради не мають plural', text: 'water/advice/information/news — uncountable. Не "an information", не "advices".' },
          { title: 'Назви країн без артикля, окрім...', text: 'Зазвичай ∅: France, Ukraine. АЛЕ "the USA, the UK, the Netherlands, the Philippines" — з the (множина / "королівства").' }
        ]
      },

      /* ==================== REPORTED SPEECH (B2) ==================== */
      {
        key: 'reported-speech',
        title: 'Reported Speech (непряма мова)',
        summary: [
          { type: 'p', text: '<strong>Класична B2-тема.</strong> Передача чужих слів без прямих лапок: "He said that...".' },
          { type: 'h', text: 'Зсув часів (backshift)' },
          { type: 'ul', items: [
            'Present Simple → Past Simple: "I am tired" → He said he was tired',
            'Present Continuous → Past Continuous: "I am working" → He said he was working',
            'Present Perfect → Past Perfect: "I have eaten" → He said he had eaten',
            'Past Simple → Past Perfect: "I went" → He said he had gone',
            'will → would: "I will come" → He said he would come',
            'can → could, may → might, must → had to'
          ]},
          { type: 'h', text: 'Зміна займенників і слів-маркерів' },
          { type: 'ul', items: [
            'I → he/she; we → they; you → I/we (залежно від контексту)',
            'this → that; these → those',
            'now → then; today → that day; tomorrow → the next day; yesterday → the day before; ago → before',
            'here → there'
          ]},
          { type: 'h', text: 'Питання в reported speech' },
          { type: 'ul', items: [
            'Yes/No питання → if або whether: "Are you ok?" → He asked if I was ok.',
            'Wh-питання → wh-слово зберігається: "Where do you live?" → He asked where I lived.',
            'Зворотний порядок: НЕ "He asked where do I live", а "where I lived" (як у statement)'
          ]},
          { type: 'h', text: 'Накази і прохання' },
          { type: 'ul', items: [
            'Команда: tell/ask + obj + (not) to V: "Don\'t go" → He told me not to go.',
            '"Sit down" → He asked me to sit down.',
            '"Please open the window" → He asked me to open the window.'
          ]}
        ],
        glossary: [
          { term: 'Direct speech', def: 'Пряма мова з лапками: He said, "I am tired".' },
          { term: 'Reported / Indirect speech', def: 'Непряма мова без лапок: He said (that) he was tired.' },
          { term: 'Backshift', def: 'Зсув часу на одну "сходинку" в минуле, коли reporting verb у Past.' },
          { term: 'Reporting verbs', def: 'Дієслова введення мови: say, tell, ask, explain, claim, announce, suggest, promise.' }
        ],
        cards: [
          { front: 'Перетвори: "I am working" → reported (he said)?', back: 'He said (that) he was working. Present Cont → Past Cont.' },
          { front: 'Перетвори: "I have finished" → reported (she said)?', back: 'She said (that) she had finished. Present Perfect → Past Perfect.' },
          { front: 'Перетвори: "Where do you live?" → he asked', back: 'He asked where I lived. Wh-слово + statement order (БЕЗ do).' },
          { front: 'Перетвори: "Are you tired?" → he asked', back: 'He asked if I was tired. Yes/No → if/whether + statement order.' },
          { front: 'Перетвори: "Don\'t smoke" → he told me', back: 'He told me not to smoke. Команда → not to V.' },
          { front: 'Зміна now/today/yesterday у reported?', back: 'now → then. today → that day. yesterday → the day before. tomorrow → the next day.' }
        ],
        lifehacks: [
          { title: 'Зсув часів — лише якщо reporting verb у Past', text: 'Якщо "He says..." — НЕ зсуваємо: He says he is tired. Якщо "He said..." — зсуваємо: he was tired.' },
          { title: 'Питання → statement порядок', text: 'НЕ "where does he live", а "where he lives". В reported speech завжди statement order, без do/does/did.' },
          { title: 'Якщо факт ще актуальний — зсув можна не робити', text: '"Earth is round" → He said the Earth IS round (можна без зсуву, бо досі правда).' }
        ]
      },

      /* ==================== PHRASAL VERBS (B1-B2) ==================== */
      {
        key: 'phrasal-verbs',
        title: 'Phrasal verbs (топ-50)',
        summary: [
          { type: 'p', text: '<strong>Phrasal verb</strong> = дієслово + прийменник/прислівник зі специфічним значенням. Часто в cloze.' },
          { type: 'h', text: 'Топ-15 з GET' },
          { type: 'ul', items: [
            '<strong>get up</strong> — вставати',
            '<strong>get on (with)</strong> — ладнати з кимось',
            '<strong>get off</strong> — виходити (з транспорту)',
            '<strong>get over</strong> — пережити, оговтатися',
            '<strong>get along</strong> — ладнати',
            '<strong>get back</strong> — повертатися',
            '<strong>get away (with)</strong> — уникнути покарання',
            '<strong>get into</strong> — потрапити кудись, захопитися',
            '<strong>get through</strong> — подолати, додзвонитися'
          ]},
          { type: 'h', text: 'Топ-10 з TAKE' },
          { type: 'ul', items: [
            '<strong>take off</strong> — знімати; злітати',
            '<strong>take after</strong> — бути схожим (на родича)',
            '<strong>take up</strong> — почати займатися',
            '<strong>take over</strong> — взяти під контроль',
            '<strong>take back</strong> — забирати слова назад',
            '<strong>take down</strong> — записати; зруйнувати'
          ]},
          { type: 'h', text: 'Топ-10 з PUT' },
          { type: 'ul', items: [
            '<strong>put on</strong> — одягати',
            '<strong>put off</strong> — відкладати',
            '<strong>put up with</strong> — терпіти',
            '<strong>put down</strong> — записати; покласти',
            '<strong>put out</strong> — погасити (вогонь)',
            '<strong>put through</strong> — з\'єднати по телефону'
          ]},
          { type: 'h', text: 'Топ-10 з LOOK' },
          { type: 'ul', items: [
            '<strong>look after</strong> — доглядати',
            '<strong>look for</strong> — шукати',
            '<strong>look forward to + V-ing</strong> — чекати з нетерпінням',
            '<strong>look up</strong> — шукати інформацію (у словнику)',
            '<strong>look up to</strong> — поважати',
            '<strong>look down on</strong> — зневажати',
            '<strong>look into</strong> — досліджувати',
            '<strong>look out</strong> — бути обережним'
          ]}
        ],
        glossary: [
          { term: 'Phrasal verb', def: 'Складене дієслово з власним значенням, відмінним від суми компонентів. "Look up" ≠ "look" + "up".' },
          { term: 'Separable phrasal verb', def: 'Можна розділити: "turn on the light" / "turn the light on" / "turn it on". Однак з займенником — обов\'язково між: "turn it on", не "turn on it".' },
          { term: 'Inseparable phrasal verb', def: 'Не можна розділяти: look after the child / look after him (не "look him after").' }
        ],
        cards: [
          { front: 'get up — значення?', back: 'Вставати з ліжка. "I get up at 7 every day".' },
          { front: 'put off — значення?', back: 'Відкладати на пізніше. "Don\'t put off the meeting".' },
          { front: 'look forward to — після нього що?', back: 'Завжди V-ing. "I look forward to seeing you".' },
          { front: 'take after — значення?', back: 'Бути схожим на родича (риса характеру/зовнішності). "She takes after her mother".' },
          { front: 'put up with — значення?', back: 'Терпіти, миритися. "I can\'t put up with this noise".' },
          { front: 'get over (illness) — значення?', back: 'Оговтатися від хвороби, пережити. "It took him a week to get over the flu".' },
          { front: 'turn the light on / turn it on — правило?', back: 'Separable phrasal verb. З займенником ОБОВ\'ЯЗКОВО між: "turn it on", не "turn on it".' }
        ],
        lifehacks: [
          { title: 'Look forward to — завжди V-ing!', text: 'Тут "to" — прийменник, не частина інфінітива. Тому: "looking forward to seeing you", не "to see".' },
          { title: 'Get over X = пережити X', text: 'Хвороба, розрив, поразка — все можна "get over". Дуже корисний phrasal.' },
          { title: 'Put off = procrastinate', text: 'Якщо в реченні "відкладати, тягнути" — це put off. "Stop putting things off!"' }
        ]
      },

      /* ==================== WORD FORMATION (B1-B2) ==================== */
      {
        key: 'word-formation',
        title: 'Word formation (словотвір)',
        summary: [
          { type: 'p', text: '<strong>У cloze часто треба утворити похідне слово з основи.</strong> Наприклад, з "happy" → "happiness". Знай ключові суфікси і префікси.' },
          { type: 'h', text: 'Іменникові суфікси' },
          { type: 'ul', items: [
            '<strong>-tion / -sion</strong>: act → action, decide → decision',
            '<strong>-ness</strong>: happy → happiness, sad → sadness',
            '<strong>-ity / -ty</strong>: able → ability, real → reality',
            '<strong>-ment</strong>: develop → development, agree → agreement',
            '<strong>-er / -or</strong>: teach → teacher, act → actor',
            '<strong>-ist</strong>: art → artist, science → scientist',
            '<strong>-ism</strong>: real → realism, optim → optimism'
          ]},
          { type: 'h', text: 'Прикметникові суфікси' },
          { type: 'ul', items: [
            '<strong>-ful</strong>: care → careful, use → useful',
            '<strong>-less</strong>: care → careless, use → useless',
            '<strong>-able / -ible</strong>: read → readable, sense → sensible',
            '<strong>-ous</strong>: danger → dangerous, fame → famous',
            '<strong>-ive</strong>: act → active, create → creative',
            '<strong>-al</strong>: nation → national, person → personal'
          ]},
          { type: 'h', text: 'Дієслівні суфікси' },
          { type: 'ul', items: [
            '<strong>-ize / -ise</strong>: real → realize, modern → modernize',
            '<strong>-ify</strong>: simple → simplify, pure → purify',
            '<strong>-en</strong>: short → shorten, wide → widen'
          ]},
          { type: 'h', text: 'Заперечні префікси' },
          { type: 'ul', items: [
            '<strong>un-</strong>: happy → unhappy (most common)',
            '<strong>in- / im- / il- / ir-</strong>: complete → incomplete; possible → impossible (перед p, b, m); legal → illegal (перед l); regular → irregular (перед r)',
            '<strong>dis-</strong>: agree → disagree, like → dislike',
            '<strong>mis-</strong>: understand → misunderstand (помилково)',
            '<strong>non-</strong>: smoker → non-smoker',
            '<strong>over-</strong>: cook → overcook (надто)',
            '<strong>under-</strong>: pay → underpay (недостатньо)'
          ]}
        ],
        glossary: [
          { term: 'Suffix (суфікс)', def: 'Морфема в кінці слова, що змінює частину мови або значення: -tion, -ness, -ful.' },
          { term: 'Prefix (префікс)', def: 'Морфема на початку: un-, in-, dis-, re-.' },
          { term: 'Affix', def: 'Загальна назва для префіксів і суфіксів.' },
          { term: 'Root (корінь)', def: 'Базова частина слова, що несе основне значення: develop у "development".' }
        ],
        cards: [
          { front: 'Іменник від "happy"?', back: 'happiness (-ness).' },
          { front: 'Прикметник від "danger"?', back: 'dangerous (-ous).' },
          { front: 'Дієслово від "modern"?', back: 'modernize (-ize).' },
          { front: 'Заперечення для "possible"?', back: 'impossible (im- перед p/b/m).' },
          { front: 'Заперечення для "legal"?', back: 'illegal (il- перед l).' },
          { front: 'Заперечення для "regular"?', back: 'irregular (ir- перед r).' },
          { front: 'Іменник від "decide"?', back: 'decision (-sion).' },
          { front: 'Прикметник із suffix -less для "use"?', back: 'useless. -less = "без".' },
          { front: 'overcook — що означає?', back: '"Over-" = надто. Переварити (надто довго готувати).' }
        ],
        lifehacks: [
          { title: 'Заперечні префікси за алітерацією', text: 'im- перед p/b/m (impossible, imbalance). il- перед l (illegal). ir- перед r (irregular). in- — все інше (incorrect).' },
          { title: '-ful = із, -less = без', text: 'careful = з обережністю. careless = без обережності. Симетрична пара.' },
          { title: 'Дієслова часто на -ize', text: 'realize, modernize, organize, criticize. У британському — -ise (realise). На іспиті обидва приймаються.' }
        ]
      }

    ]
  };
})();
