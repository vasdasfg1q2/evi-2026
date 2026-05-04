/* course/evi-eng/04-advanced-grammar.js — Advanced Grammar для B2 (Passive, Mixed/Inv Conditionals, Inversion, Modal+perfect)
   Ці теми разом = ~10-12 raw з 30 у ЄВІ Англ. Без них ціль 22-25/30 неможлива. */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['evi-eng'] = window.EVI_DATA.course['evi-eng'] || {};
  window.EVI_DATA.course['evi-eng']['advanced-grammar'] = {
    key: 'advanced-grammar',
    title: 'Advanced Grammar — B2 рівень для ЄВІ',
    subtitle: '5 тем, що дають ~10 raw з 30 (приблизно 33% іспиту). Без них topcap = ~17/30. З ними — 25-27/30.',
    estimatedMinutes: 90,
    sections: [

      {
        type: 'intro',
        title: '1. Чому ці 5 тем критичні',
        lead: 'Чотири теми (Passive voice, Mixed conditionals, Inversion, Modal+perfect) і одне доповнення (Reduced relative clauses + Whom) разом покривають близько третини cloze-завдань ЄВІ Англ 2024-2025.',
        body: [
          { type: 'p', text: '<strong>Розподіл за статистикою ЄВІ 2024-2025</strong> (з аналізу демо-варіантів УЦОЯО):' },
          { type: 'ul', items: [
            'Passive voice — гарантовано 2-3 cloze (включно з reporting verbs у passive і causative have/get sth done)',
            'Mixed conditionals (3+2) і Inverted conditionals (Were/Had/Should) — 1-2 cloze',
            'Modal + perfect infinitive (must/should/could/might/can\'t have done) — 1-2 cloze',
            'Inversion після negative adverbs (Hardly, Never, No sooner, Not only) — 1-2 cloze',
            'Reduced relative clauses, Whom — 1 cloze'
          ]},
          { type: 'p', text: '<strong>Підхід:</strong> кожна тема — спочатку правило з прикладами, потім триггери для розпізнавання у cloze, потім worked examples і тренування.' }
        ],
        exam_relevance: '~10-12 raw з 30 максимум. Без цих тем стеля = 17-18/30 (≈152 scaled). З ними — реалістично 23-26/30 (≈170-180 scaled).'
      },

      {
        type: 'map',
        title: '2. Карта тем',
        items: [
          { name: 'Passive voice', short: 'be + V3; усі часи; з модальними; reporting (it is said); causative (have sth done)' },
          { name: 'Mixed conditionals', short: '3+2: If I had..., I would [now]; 2+3: If I were..., I would have [past]' },
          { name: 'Inverted conditionals', short: 'Were I to..., Had I known..., Should you need...' },
          { name: 'Modal + perfect', short: 'must/should/could/might/can\'t have done — припущення/жаль про минуле' },
          { name: 'Inversion', short: 'Never have I, Hardly had I, No sooner... than, Not only... but also' },
          { name: 'Reduced relative + Whom', short: 'the man (who is) sitting...; the man with whom I spoke' }
        ]
      },

      /* ========== PASSIVE VOICE — НАЙВАЖЛИВІША ТЕМА ========== */
      {
        type: 'concepts',
        title: '3. Passive voice — повне покриття',
        lead: 'Активне речення: <em>хто РОБИТЬ що</em>. Пасивне: <em>з ким ЩОСЬ робиться</em>. Утворення: <strong>be + V3</strong>. Час визначається формою be.',
        concepts: [
          {
            name: 'Базова трансформація Active → Passive',
            def: 'Об\'єкт активного → підмет пасивного. Дієслово → відповідна форма be + V3. Виконавець (агент) → optional "by + ...".',
            asciiInline:
              'Active:    Subject     +  Verb       +  Object\n' +
              '           ──────────     ──────         ──────\n' +
              '           Mark         +  wrote       +  the letter.\n' +
              '\n' +
              'Passive:   Object       +  be+V3       +  (by Subject)\n' +
              '           ──────         ──────         ──────────────\n' +
              '           The letter   +  was written +  (by Mark).',
            note: 'Використовується, коли: 1) виконавець невідомий/неважливий ("My car was stolen"); 2) фокус на дії/об\'єкті ("English is spoken here"); 3) офіційний/науковий стиль ("The experiment was conducted...").'
          },
          {
            name: 'Passive в усіх часах — таблиця',
            def: 'Структура завжди <strong>be + V3</strong>. Змінюється форма be (час, число, особа). V3 — past participle (третя форма).',
            asciiInline:
              'Active                            →  Passive\n' +
              '─────────────────────────────────────────────────────────────\n' +
              'Present Simple:  writes           →  is/are written\n' +
              'Present Cont:    is writing       →  is being written\n' +
              'Present Perfect: has written      →  has been written\n' +
              'Past Simple:     wrote            →  was/were written\n' +
              'Past Cont:       was writing      →  was being written\n' +
              'Past Perfect:    had written      →  had been written\n' +
              'Future Simple:   will write       →  will be written\n' +
              'Future Perfect:  will have written→  will have been written\n' +
              'Modal:           must write       →  must be written\n' +
              'Modal+perfect:   must have written→  must have been written',
            note: 'НЕ існує passive у Future Continuous і Perfect Continuous (will be being / has been being — не вживається).'
          },
          {
            name: 'Passive з модальними (modal + be + V3)',
            def: 'Структура: <strong>modal + be + V3</strong>. Для модального+perfect: <strong>modal + have been + V3</strong>.',
            example: '"They must finish the project" → "The project must be finished". "They should have warned us" → "We should have been warned".',
            asciiInline:
              'Active                              →  Passive\n' +
              '────────────────────────────────────────────────────────\n' +
              'must clean       (треба прибрати)   →  must be cleaned\n' +
              'should sign      (треба підписати)  →  should be signed\n' +
              'can solve        (можна вирішити)   →  can be solved\n' +
              'must have done   (мабуть зробив)    →  must have been done\n' +
              'should have done (треба було)       →  should have been done',
            note: 'Дуже популярний triger у cloze: "The document must _____ by Friday." (be signed). Підказка — модальне + наявне V3."'
          },
          {
            name: 'Reporting verbs у passive (it is said that...)',
            def: 'Дві стандартні структури з said/believed/known/reported/thought/expected/considered: <strong>It + be + V3 + that-clause</strong> або <strong>Subject + be + V3 + to-infinitive</strong>.',
            example: '"People say he is rich" → "It is said that he is rich" АБО "He is said to be rich". "They believed she had stolen the money" → "She was believed to have stolen the money".',
            asciiInline:
              'Active: People say (that) [X is doing Y].\n' +
              '\n' +
              'Passive form 1:  It is said that X is doing Y.\n' +
              'Passive form 2:  X is said to do Y.        ← present action\n' +
              '                 X is said to be doing Y.  ← present continuous\n' +
              '                 X is said to have done Y. ← past action!',
            note: 'У формі 2 для МИНУЛОЇ дії використовуй <strong>to have V3</strong>: "She is said TO HAVE WON the lottery" (= виграла раніше).'
          },
          {
            name: 'Causative — have/get something done',
            def: 'Коли НЕ ви робите дію, а просите когось іншого (за гроші чи послугу). Структура: <strong>have/get + object + V3</strong>.',
            example: '"I cut my hair" — я сам стрижусь. "I had my hair cut" — мене постригли (у перукарні). "I got the car repaired" — машину відремонтували (механік).',
            asciiInline:
              'Я САМ роблю:           Хтось РОБИТЬ для мене:\n' +
              '─────────────────       ─────────────────────\n' +
              'I cut my hair.       →  I had my hair cut.\n' +
              'I repaired the car.  →  I had the car repaired.\n' +
              '                     →  I got the car repaired.\n' +
              'I painted the room.  →  I had the room painted.',
            note: 'Get — більш розмовне, have — нейтральне. Також "have sth done" може означати небажану подію: "I had my wallet stolen" (у мене вкрали гаманця).'
          }
        ]
      },

      /* ========== MIXED + INVERTED CONDITIONALS ========== */
      {
        type: 'concepts',
        title: '4. Mixed conditionals і Inverted conditionals',
        lead: 'Базові 4 типи conditional є в основному курсі. Тут — більш складні форми, які тестують саме на B2.',
        concepts: [
          {
            name: 'Mixed conditional 3 + 2 (минуле → теперішнє)',
            def: 'Уявна минула умова → наслідок ЗАРАЗ. Структура: <strong>If + Past Perfect, would + V (інфінітив)</strong>.',
            example: '"If I had studied medicine, I would be a doctor now." (Якби я тоді вивчав медицину, був би лікарем зараз — але я не вивчав, тому не лікар.)',
            asciiInline:
              'Mixed 3+2 — минула умова → теперішній наслідок:\n' +
              '\n' +
              '   IF + Past Perfect       ,    would + V\n' +
              '   ─────────────────             ──────────\n' +
              '   If I had studied harder, I would be richer now.\n' +
              '   ↑ якби тоді вивчав           ↑ був би зараз багатшим\n' +
              '   (минула умова)               (теперішній наслідок)',
            note: 'Маркери у cloze: дієслово у головній частині — would + V (без have!), у if-частині — had + V3.'
          },
          {
            name: 'Mixed conditional 2 + 3 (теперішнє → минуле)',
            def: 'Гіпотетична теперішня характеристика → минулий наслідок. Структура: <strong>If + Past Simple, would have + V3</strong>.',
            example: '"If I were more careful, I wouldn\'t have broken the vase." (Якби я був уважнішим (взагалі), не розбив би вазу (вчора).)',
            asciiInline:
              'Mixed 2+3 — теперішня (стійка) умова → минулий наслідок:\n' +
              '\n' +
              '   IF + Past Simple        ,    would have + V3\n' +
              '   ─────────────────             ────────────────\n' +
              '   If she were a better driver, she wouldn\'t have crashed.\n' +
              '   ↑ загальна якість (зараз)     ↑ конкретна минула подія',
            note: 'Зустрічається рідше за 3+2, але буває на ЄВІ.'
          },
          {
            name: 'Inverted conditional Type 3 (Had I known...)',
            def: 'Заміна "If I had known..." на більш формальне <strong>"Had I known..."</strong> (без if, з інверсією допоміжного дієслова на початок). Те саме значення.',
            example: '"If I had known you were sick, I would have called." = "Had I known you were sick, I would have called."',
            asciiInline:
              'Стандартна форма:                  Інверсія (без if):\n' +
              'If I had known...                  Had I known...\n' +
              'If you had asked...                Had you asked...\n' +
              'If they had not been late...       Had they not been late...\n' +
              '                                   (увага: contractions заборонені!\n' +
              '                                    "Hadn\'t" не можна — тільки "had not")',
            note: 'У формальному реєстрі (літературному, юридичному) інверсія часта. У cloze маркер: початок речення з "Had + subj + V3" без if.'
          },
          {
            name: 'Inverted conditional Type 2 (Were I to know...)',
            def: 'Формальна заміна "If I were to know..." на <strong>"Were I to know..."</strong>. Для гіпотетичної майбутньої умови.',
            example: '"If I were to win the lottery, I would travel." = "Were I to win the lottery, I would travel."',
            note: 'Формальніше за стандартний Type 2. У cloze: "Were + subj + to + V" — це Type 2 з інверсією.'
          },
          {
            name: 'Inverted conditional Type 1 (Should you need...)',
            def: 'Формальна заміна "If you should need..." на <strong>"Should you need..."</strong>. Часто в офіційних повідомленнях ("Should you have any questions, please contact us").',
            example: '"If you should require assistance, please dial 0." = "Should you require assistance, please dial 0."',
            note: 'Маркер у cloze: початок з "Should + subj + V" — це Type 1 з інверсією. ВАЖЛИВО: не плутати з обов\'язковим should ("You should sleep more") — там немає інверсії.'
          }
        ]
      },

      /* ========== MODAL + PERFECT ========== */
      {
        type: 'concepts',
        title: '5. Modal + perfect infinitive — припущення і жаль про минуле',
        lead: 'Якщо у нас є модальне дієслово (must/should/could/might/can\'t), щоб говорити про МИНУЛЕ, додаємо "have + V3". Кожне має своє значення.',
        concepts: [
          {
            name: 'must have done — впевнене припущення про минуле',
            def: '"Точно/мабуть зробив" (логічний висновок з фактів). НЕ обов\'язок про минуле!',
            example: '"The grass is wet. It must have rained last night." (Точно йшов дощ — інакше звідки мокра трава.)',
            note: 'У cloze маркер: "must _____ done" + контекст висновку з факту.'
          },
          {
            name: 'should have done / shouldn\'t have done — жаль/критика',
            def: '"Треба було зробити, але не зробив" або "не треба було, але зробив".',
            example: '"You should have called me!" (Треба було подзвонити, але ти не подзвонив.) "He shouldn\'t have eaten so much." (Не треба було стільки їсти.)',
            note: 'Маркер: критика/жаль про минулу дію або бездію.'
          },
          {
            name: 'could have done — можлива минула дія / докір',
            def: '1) Можливість, що НЕ реалізувалась: "Я міг би це зробити (але не зробив)". 2) Здогад про минуле (слабший за must have): "Можливо зробив".',
            example: '"You could have helped me!" (Міг би допомогти, а не допоміг.) "Where is John? — He could have gone home." (Можливо пішов додому.)',
            note: 'Не плутай з could (минула здатність): "I could swim at age 5" (вмів) — це інше.'
          },
          {
            name: 'might/may have done — припущення про минуле (слабке)',
            def: '"Можливо, зробив" — менш впевнено, ніж must have. Might — трохи менш впевнено за may, але різниця мала.',
            example: '"He didn\'t answer the phone. He might have been asleep." (Можливо, спав.)',
            note: 'У cloze: "might/may _____" + контекст слабкого припущення.'
          },
          {
            name: 'can\'t have done / couldn\'t have done — впевнене заперечення',
            def: '"Точно НЕ міг зробити" — впевнено заперечуєш минулу дію.',
            example: '"She can\'t have stolen the money — she was with me all evening." (Точно не вона — була зі мною.)',
            note: 'Антонім must have: must have = "точно так", can\'t have = "точно ні".'
          },
          {
            name: 'needn\'t have done vs didn\'t need to do — тонка різниця',
            def: '<strong>needn\'t have done</strong>: ЗРОБИВ, але не треба було (марно зробив). <strong>didn\'t need to do</strong>: НЕ зробив, бо не треба було.',
            example: '"You needn\'t have brought wine — we have plenty." (Приніс, але не треба було.) "I didn\'t need to wake up early — it\'s Sunday." (Не прокидався рано, бо не треба.)'
          }
        ]
      },

      /* ========== INVERSION ========== */
      {
        type: 'concepts',
        title: '6. Inversion після negative adverbs',
        lead: 'У формальному стилі після певних обмежувальних/негативних слів на початку речення йде ІНВЕРСІЯ (як у питанні): допоміжне дієслово ПЕРЕД підметом.',
        concepts: [
          {
            name: 'Never / Rarely / Seldom / Hardly ever',
            def: 'Якщо речення починається з негативного adverb of frequency, далі йде <strong>aux + subj + V</strong>.',
            example: 'Standard: "I have never seen such a beautiful sunset." → Inverted: "Never have I seen such a beautiful sunset."',
            asciiInline:
              'Стандартний порядок:        Інверсія (формально):\n' +
              'I have never seen X.    →   Never have I seen X.\n' +
              'He rarely speaks.       →   Rarely does he speak.\n' +
              'She seldom complains.   →   Seldom does she complain.\n' +
              '                        \n' +
              'Структура: NegAdv + AUX + SUBJ + V'
          },
          {
            name: 'Hardly... when / No sooner... than',
            def: 'Дві дії, де друга сталася ОДРАЗУ після першої. Формальна структура з інверсією. <strong>Hardly + had + S + V3 + when + S + V (Past Simple)</strong> або <strong>No sooner + had + S + V3 + than + S + V</strong>.',
            example: '"Hardly had I sat down when the phone rang." "No sooner had I closed the door than someone knocked."',
            asciiInline:
              'Hardly had I + V3   when    + Past Simple\n' +
              'No sooner had I + V3   than    + Past Simple\n' +
              '\n' +
              'Приклад:\n' +
              'Hardly had we arrived  when  it started to rain.\n' +
              'No sooner had he left  than  she called.',
            note: 'Не плутай when і than! Hardly йде з when, No sooner — з than. Це класичний trap у cloze.'
          },
          {
            name: 'Not only... but also',
            def: 'Якщо "Not only" на початку речення → інверсія в першій частині. Друга частина (but also) — звичайний порядок.',
            example: '"Not only does he play the guitar, but he also sings." "Not only did she arrive late, but she also forgot the gift."',
            note: 'Структура: Not only + AUX + SUBJ + V, but + SUBJ + also + V.'
          },
          {
            name: 'Only when / Only after / Only by',
            def: 'Конструкції з "only" + час/умова → інверсія у головному.',
            example: '"Only when I left did I realise the truth." "Only by working hard can you succeed." "Only after the meeting did he call me."',
            note: 'У cloze маркер: "Only..." на початку → інверсія допоміжного у наступній частині.'
          }
        ]
      },

      /* ========== REDUCED RELATIVES + WHOM ========== */
      {
        type: 'concepts',
        title: '7. Reduced relative clauses і Whom',
        lead: 'Скорочені означальні підрядні і використання whom — невелика, але регулярна тема ЄВІ.',
        concepts: [
          {
            name: 'Reduced relative clause (active) — без who/which + be',
            def: 'У defining relative clause з "who/which is/are + V-ing" можна викинути "who/which is/are": <strong>The man (who is) standing there → The man standing there</strong>.',
            example: '"The girl who is wearing a red dress" → "The girl wearing a red dress". "The book which is lying on the table" → "The book lying on the table".'
          },
          {
            name: 'Reduced relative clause (passive) — без who/which + be + V3',
            def: 'У relative clause з "who/which is/was + V3" викидаємо who/which + be: <strong>The car which was stolen → The car stolen</strong>.',
            example: '"The bridge which was built in 1900" → "The bridge built in 1900". "The students who were chosen for the team" → "The students chosen for the team".'
          },
          {
            name: 'Whom — формальна форма для object position',
            def: 'У формальному стилі object form of "who" — <strong>whom</strong>. Особливо після прийменника.',
            example: '"The man with WHOM I spoke" (формально) = "The man (who) I spoke with" (стандарт). "To whom it may concern" (стандартне формальне звертання у листах).',
            note: 'У сучасній розмовній англ "who" допустимо в object position. Але у ЄВІ (formal exam) краще "whom" після прийменника.'
          }
        ]
      },

      {
        type: 'mistakes',
        title: '8. Топ-помилок українців у advanced grammar',
        mistakes: [
          { wrong: 'If I would know, I would tell.', why: 'У if-clause умовного типу 2 — Past Simple, без would.', correct: 'If I knew, I would tell.' },
          { wrong: 'If I had studied, I would have a better job now.', why: 'Це не помилка форми, але треба ВПЕВНИТИСЬ що це Mixed 3+2 (would + V, не would have V3).', correct: 'OK — це валідне Mixed 3+2.' },
          { wrong: 'Hardly I had sat down when...', why: 'Після Hardly на початку — інверсія: had + I, не I + had.', correct: 'Hardly had I sat down when...' },
          { wrong: 'Hardly had I sat down than the phone rang.', why: 'Hardly йде з when, не з than. With than — No sooner.', correct: 'Hardly had I sat down WHEN the phone rang.' },
          { wrong: 'I must have worked yesterday.', why: 'Якщо "must" в значенні обов\'язку — це майбутнє/теперішнє: I must work. Для минулого — had to: I had to work.', correct: '"Must have worked" = ПРИПУЩЕННЯ ("мабуть, працював"), не обов\'язок. Для минулого обов\'язку: I had to work yesterday.' },
          { wrong: 'The car was stolen by someone yesterday by my house.', why: 'Подвійний "by" плутає (виконавець vs місце).', correct: 'The car was stolen by someone yesterday near my house.' },
          { wrong: 'It is said he is rich.', why: 'Після it is said потрібен that-clause.', correct: 'It is said THAT he is rich. АБО: He is said to be rich.' },
          { wrong: 'I had cut my hair last week.', why: 'Це causative значення зіпсоване: "I had cut" виглядає як Past Perfect.', correct: 'I had my hair cut last week. (causative — мене постригли)' },
          { wrong: 'Were I to known, I would have called.', why: 'Were + S + to + V (інфінітив!), не to + V3.', correct: 'Had I known, I would have called. (Type 3 inverted)' },
          { wrong: 'Should you needed help, call me.', why: 'Should + S + V (інфінітив), не past form.', correct: 'Should you need help, call me.' }
        ]
      },

      {
        type: 'reference',
        title: '9. Шпаргалка — формули для cloze',
        formulas: [
          { name: 'Passive', eq: 'be + V3 (форма be → час)', notes: 'is/are/was/were/has been/will be/would be/must be...' },
          { name: 'Passive з reporting', eq: 'It is said that S + V  /  S is said to V/to have V3', notes: 'said/believed/known/thought' },
          { name: 'Causative', eq: 'have/get + obj + V3', notes: 'I had my hair cut' },
          { name: 'Mixed 3+2', eq: 'If + Past Perfect, would + V', notes: 'минула умова → теперішній наслідок' },
          { name: 'Mixed 2+3', eq: 'If + Past Simple, would have + V3', notes: 'теперішня якість → минулий наслідок' },
          { name: 'Inv. Type 3', eq: 'Had + S + V3, S + would have + V3', notes: '"Had I known..."' },
          { name: 'Inv. Type 2', eq: 'Were + S + to + V, S + would + V', notes: '"Were I to win..."' },
          { name: 'Inv. Type 1', eq: 'Should + S + V, ...', notes: '"Should you need..."' },
          { name: 'must have V3', eq: 'впевнене припущення про минуле', notes: '"It must have rained"' },
          { name: 'should have V3', eq: 'жаль/критика про минуле', notes: '"You should have called"' },
          { name: 'could have V3', eq: 'нереалізована можливість', notes: '"You could have helped"' },
          { name: 'might/may have V3', eq: 'слабке припущення про минуле', notes: '"He might have left"' },
          { name: "can't have V3", eq: 'впевнене заперечення про минуле', notes: '"She can\'t have done it"' },
          { name: 'Inversion (neg)', eq: 'Never/Rarely/Hardly + AUX + S + V', notes: '"Never have I seen..."' },
          { name: 'Hardly...when', eq: 'Hardly had S V3 when S V (PS)', notes: '+ when (НЕ than)' },
          { name: 'No sooner...than', eq: 'No sooner had S V3 than S V (PS)', notes: '+ than (НЕ when)' }
        ],
        tables: [
          {
            title: 'Active → Passive у всіх часах',
            headers: ['Час', 'Active', 'Passive'],
            rows: [
              ['Present Simple', 'writes', 'is/are written'],
              ['Present Continuous', 'is writing', 'is being written'],
              ['Present Perfect', 'has written', 'has been written'],
              ['Past Simple', 'wrote', 'was/were written'],
              ['Past Continuous', 'was writing', 'was being written'],
              ['Past Perfect', 'had written', 'had been written'],
              ['Future Simple', 'will write', 'will be written'],
              ['Future Perfect', 'will have written', 'will have been written'],
              ['Modal', 'must write', 'must be written'],
              ['Modal + perfect', 'must have written', 'must have been written']
            ]
          },
          {
            title: 'Modal + perfect — повний набір значень',
            headers: ['Конструкція', 'Значення', 'Приклад'],
            rows: [
              ['must have V3', 'впевнене припущення (так)', 'It must have rained.'],
              ['can\'t / couldn\'t have V3', 'впевнене припущення (ні)', 'She can\'t have done it.'],
              ['may/might have V3', 'слабке припущення', 'He might have forgotten.'],
              ['could have V3', 'нереалізована можливість/докір', 'You could have called!'],
              ['should have V3', 'жаль/треба було', 'I should have studied harder.'],
              ['shouldn\'t have V3', 'не треба було', 'You shouldn\'t have shouted.'],
              ['needn\'t have V3', 'марно зробив', 'You needn\'t have come early.']
            ]
          }
        ]
      },

      /* ========== WORKED EXAMPLES — ЦЕ КЛЮЧ ДО НАВЧЕННЯ ========== */
      {
        type: 'examples',
        title: '10. Worked examples — техніка розв\'язання cloze',
        lead: '12 розборів типових cloze-завдань ЄВІ Англ 2024-2025 рівня. Кожен — з повним ходом думки.',
        examples: [
          {
            title: 'Passive у Present Simple',
            prompt: 'Choose: "English _____ in over 60 countries." (A) is speaking (B) speaks (C) is spoken (D) speak',
            steps: [
              'Підмет — English (мова, не людина) → не може сама "говорити". Активне відпадає.',
              '"Is spoken" — passive Present Simple (be + V3). Підходить для "у англійською розмовляють у 60+ країнах".',
              'Перевірка: "speaks" і "is speaking" — потребують actor. "Speak" — мн., не пасує до English (одн.).'
            ],
            answer: '<strong>C — is spoken</strong>',
            lesson: 'Маркер passive: підмет — об\'єкт дії, не виконавець. У cloze часто питання про мови, явища, процеси — passive.'
          },
          {
            title: 'Passive з reporting verb',
            prompt: 'Choose: "It _____ that the new vaccine is highly effective." (A) is said (B) say (C) is saying (D) said',
            steps: [
              '"It is said that..." — стандартна passive структура з reporting verbs.',
              '"Say" і "said" не дають коректної граматики ("It say"/"It said" — невірно).',
              '"Is saying" — невірний reporting verb pattern.'
            ],
            answer: '<strong>A — is said</strong>',
            lesson: 'Reporting verbs у passive: It is said/believed/known/thought + that-clause. ЗАПАМ\'ЯТАЙ цю формулу як цілісність.'
          },
          {
            title: 'Causative — have/get sth done',
            prompt: 'Choose: "I don\'t cut my own hair — I _____ at the salon." (A) cut it (B) have it cut (C) am cutting it (D) cut',
            steps: [
              'Контекст: "не сам стрижусь — стрижуть мене у салоні" → causative.',
              'Структура: have + obj + V3. "Have it cut" — правильно.',
              'B активне — суперечить контексту "не сам".'
            ],
            answer: '<strong>B — have it cut</strong>',
            lesson: 'Маркер causative: контекст "хтось інший робить дію для мене" → have/get + obj + V3.'
          },
          {
            title: 'Mixed conditional 3+2',
            prompt: 'Choose: "If she _____ the offer last year, she _____ in Berlin now." (A) accepted / would live (B) had accepted / would live (C) had accepted / would have lived (D) accepts / lives',
            steps: [
              'Маркери: "last year" (минула умова) + "now" (теперішній наслідок) → Mixed 3+2.',
              'Шаблон: If + Past Perfect, would + V (інфінітив, БЕЗ have).',
              'B: had accepted (минула умова) + would live (теперішній наслідок). Правильно.',
              'C — це Type 3 повністю минулий ("would have lived" — у минулому жила б). Не пасує до "now".'
            ],
            answer: '<strong>B — had accepted / would live</strong>',
            lesson: 'Mixed 3+2 — найчастіший на ЄВІ. Маркер — слова "last year/in 2010" + "now/today" в одному реченні.'
          },
          {
            title: 'Inverted conditional Type 3',
            prompt: 'Choose: "_____ I had known about the meeting, I would have come." (A) If (B) Had (C) When (D) Should',
            steps: [
              'Контекст — мова про минуле жалкування (would have come).',
              'З "If I had known" — нормально, але серед варіантів Had — інверсія.',
              'Перевіримо: "Had I known about the meeting, I would have come" — формальна правильна інверсія.',
              'A зайве у поєднанні з Had (вибираємо A → "If I had known" — це зайва конструкція з 2 елементів).'
            ],
            answer: '<strong>B — Had</strong>',
            lesson: 'Маркер inverted Type 3: на початку речення HAD + S + V3 (без if). Особливо в офіційному контексті.'
          },
          {
            title: 'must have V3',
            prompt: 'Choose: "There\'s mud on his shoes. He _____ in the garden." (A) must have walked (B) must walk (C) had to walk (D) must be walking',
            steps: [
              'Контекст: побачили факт (mud on shoes) → робимо висновок про минуле.',
              'Це впевнене припущення про минулу дію → must + have + V3.',
              'B (must walk) — обов\'язок про теперішнє/майбутнє. C (had to) — минулий обов\'язок. D — теперішнє continuous, не пасує.'
            ],
            answer: '<strong>A — must have walked</strong>',
            lesson: 'Триггер: видимий факт у теперішньому → припущення про минуле → must have V3.'
          },
          {
            title: 'should have V3 — жаль',
            prompt: 'Choose: "I failed the exam. I _____ harder." (A) should study (B) should have studied (C) must have studied (D) had studied',
            steps: [
              'Контекст: уже провалив (минулий факт) → жаль про минуле.',
              'should have V3 = "треба було, але не зробив".',
              'A — теперішній/майбутній обов\'язок (зараз/завтра). C — припущення (мабуть вчив), не пасує. D — Past Perfect без головного речення.'
            ],
            answer: '<strong>B — should have studied</strong>',
            lesson: 'Жаль про минуле = should have V3. Якщо у реченні негативний результат + "треба було" — це воно.'
          },
          {
            title: 'Inversion з Hardly',
            prompt: 'Choose: "Hardly _____ when the phone rang." (A) I had sat down (B) had I sat down (C) I sat down (D) did I sit down',
            steps: [
              'Hardly на початку речення → ОБОВ\'ЯЗКОВА інверсія: AUX + S + V.',
              'Структура: Hardly had + S + V3 + when + Past Simple.',
              'B — had I sat down. Правильно.',
              'D (did I sit) — інверсія є, але не Past Perfect, що потрібно з Hardly.'
            ],
            answer: '<strong>B — had I sat down</strong>',
            lesson: 'Hardly + had + S + V3 + WHEN + Past Simple. No sooner + had + S + V3 + THAN. Не плутай when і than.'
          },
          {
            title: 'Inversion з Not only',
            prompt: 'Choose: "Not only _____ the project, but he also got a promotion." (A) he completed (B) did he complete (C) he had completed (D) completed he',
            steps: [
              'Not only на початку → інверсія допоміжного.',
              'Структура: Not only + AUX + S + V, but + S + also + V.',
              'B — did he complete. Стандартна емфатична інверсія для Past Simple.'
            ],
            answer: '<strong>B — did he complete</strong>',
            lesson: 'Not only ON ПОЧАТКУ — обов\'язкова інверсія. Якщо посередині ("He not only completed...") — інверсії НЕ потрібно.'
          },
          {
            title: 'Reduced relative clause (passive)',
            prompt: 'Choose: "The book _____ on the table belongs to me." (A) which lying (B) lying (C) is lying (D) lies',
            steps: [
              'Це reduced relative clause: "The book (which is) lying on the table".',
              'Викидаємо "which is" → залишається "lying" як participle.',
              'A (which lying) — некоректно (треба who is/which is).',
              'C і D — повні форми, не reduced.'
            ],
            answer: '<strong>B — lying</strong>',
            lesson: 'У cloze часто треба обрати скорочену форму: V-ing (active) або V3 (passive) без "who/which + be".'
          },
          {
            title: 'Whom після прийменника',
            prompt: 'Choose: "She is the colleague with _____ I worked on the project." (A) who (B) whom (C) which (D) that',
            steps: [
              'Після прийменника (with) у формальному стилі → whom.',
              'C (which) — для речей, не людей.',
              'D (that) — не вживається після прийменника.',
              'A (who) — допустиме розмовно, але після прийменника краще whom (тим паче на ЄВІ).'
            ],
            answer: '<strong>B — whom</strong>',
            lesson: 'Прийменник + WHOM (для людей) / WHICH (для речей) у формальному стилі. THAT і WHO після прийменника не вживаються.'
          },
          {
            title: 'Combined: passive + modal perfect',
            prompt: 'Choose: "The window is broken. It _____ during the night." (A) must broken (B) must have been broken (C) must broken been (D) must be broken',
            steps: [
              'Видимий факт + минула дія → must have V3 (припущення).',
              'Дія "broke" від когось зовні (не само вікно) → passive: have BEEN + V3.',
              'Структура: must + have + been + broken.'
            ],
            answer: '<strong>B — must have been broken</strong>',
            lesson: 'Modal + perfect + passive: modal + have + been + V3. Це найскладніша cloze-конструкція ЄВІ — варто запам\'ятати як шаблон.'
          }
        ]
      },

      {
        type: 'practice',
        title: '11. Тренувальні запитання (15)',
        questions: [
          { difficulty: 'легко', prompt: 'Passive of "They build houses": _____ houses _____ built.', answer: '<strong>Houses are built.</strong>', explanation: 'Present Simple passive: are + V3.' },
          { difficulty: 'легко', prompt: 'Passive of "She wrote a letter": _____ letter _____ written.', answer: '<strong>The letter was written.</strong>', explanation: 'Past Simple passive: was + V3.' },
          { difficulty: 'легко', prompt: 'Active "They have finished" → passive: ?', answer: '<strong>(It) has been finished.</strong>', explanation: 'Present Perfect passive: has been + V3.' },
          { difficulty: 'легко', prompt: 'Causative: "I _____ my car repaired yesterday." (cleaned myself OR had it done)', answer: '<strong>had</strong>', explanation: 'I had my car repaired = мені відремонтували.' },
          { difficulty: 'середньо', prompt: 'Mixed conditional: "If she _____ harder, she would be a doctor now." Який tense потрібен у if?', answer: '<strong>had studied</strong> (Past Perfect)', explanation: 'Mixed 3+2: минула умова + would + V (теперішній наслідок).' },
          { difficulty: 'середньо', prompt: 'Inverted Type 3: "_____ I known about the test, I would have prepared."', answer: '<strong>Had</strong>', explanation: 'Інверсія Type 3: Had + S + V3, без if.' },
          { difficulty: 'середньо', prompt: '"There is mud everywhere. It _____ rained." (must vs should)', answer: '<strong>must have rained</strong>', explanation: 'Впевнений висновок з факту → must have V3.' },
          { difficulty: 'середньо', prompt: '"You _____ told me earlier!" (жаль про минуле)', answer: '<strong>should have</strong>', explanation: 'Should have V3 — критика/жаль.' },
          { difficulty: 'середньо', prompt: '"_____ have I seen such a beautiful sunset." (Never з інверсією)', answer: '<strong>Never have I seen</strong>', explanation: 'Negative adverb на початку → інверсія: Never + have + I + seen.' },
          { difficulty: 'середньо', prompt: 'Hardly had I sat down _____ the phone rang. (when чи than?)', answer: '<strong>when</strong>', explanation: 'Hardly з when. No sooner з than.' },
          { difficulty: 'складно', prompt: 'Reporting verb passive: "People say she is rich." → у формі "She _____ rich."', answer: '<strong>She is said to be rich.</strong>', explanation: 'Passive form 2: S + is said + to + V.' },
          { difficulty: 'складно', prompt: '"They believed she had stolen the money" → у формі з to-have...', answer: '<strong>She was believed to have stolen the money.</strong>', explanation: 'Минула дія → to HAVE V3.' },
          { difficulty: 'складно', prompt: 'Mixed conditional 2+3: "If I _____ more careful, I _____ broken the vase."', answer: '<strong>were / wouldn\'t have</strong>', explanation: 'Теперішня риса (were careful) + минулий наслідок (wouldn\'t have broken).' },
          { difficulty: 'складно', prompt: 'Reduced passive relative: "The bridge _____ in 1900 still stands." (V-ing? V3?)', answer: '<strong>built</strong> (V3, скорочено від which was built)', explanation: 'Reduced passive relative: V3 без who/which + be.' },
          { difficulty: 'складно', prompt: 'Inverted Type 1: "_____ you require any help, please contact us."', answer: '<strong>Should</strong>', explanation: 'Should + S + V — формальна заміна "If you should require".' }
        ]
      }
    ]
  };
})();
