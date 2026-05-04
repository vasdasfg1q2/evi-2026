/* course/evi-eng/00-grammar-fundamentals.js — Grammar Fundamentals для нуля */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['evi-eng'] = window.EVI_DATA.course['evi-eng'] || {};
  window.EVI_DATA.course['evi-eng']['grammar-fundamentals'] = {
    key: 'grammar-fundamentals',
    title: 'Grammar Fundamentals — основи з нуля',
    subtitle: 'Якщо англійську не торкався давно — починай ЗВІДСИ. Без цього cloze не пройдеш.',
    estimatedMinutes: 90,
    sections: [

      {
        type: 'intro',
        title: '1. Що тут, навіщо, і як використовувати',
        lead: 'Це БАЗА. Усе, без чого решта 30 завдань ЄВІ Англ не складуться. 19 балів cloze — це майже все про граматику. Тому фундамент критичний.',
        body: [
          { type: 'p', text: '<strong>Цей урок — для тих, хто:</strong> 1) давно не вчив англ., 2) почувається невпевнено в часах, 3) плутається у conditionals, 4) не розрізняє to + V vs Ving.' },
          { type: 'p', text: '<strong>Що буде:</strong> усі необхідні часи (12 → 6 ключових), conditionals (4 типи), reported speech, modals, gerund/infinitive, prepositions, articles, plurals.' },
          { type: 'p', text: '<strong>Стратегія:</strong> читай повільно, виписуй у зошит. Не намагайся "запам\'ятати все одразу". Повертайся до уроку щодня по 20 хв протягом тижня — будуть результати.' }
        ],
        exam_relevance: 'Цей урок — фундамент для usable-of-english cloze (19 балів) і matching/reading (11 балів). Без нього — на ЄВІ Англ менше 100/200.'
      },

      {
        type: 'map',
        title: '2. Карта тем граматики',
        items: [
          { name: 'Verb tenses', short: '12 часів → 6 ключових для ЄВІ' },
          { name: 'Conditionals', short: '4 типи (0, 1, 2, 3)' },
          { name: 'Modals', short: 'can, must, should, may, might, would' },
          { name: 'Gerund vs Infinitive', short: 'V-ing vs to+V' },
          { name: 'Reported speech', short: 'Зміна часу і займенників' },
          { name: 'Articles', short: 'a/an, the, ∅' },
          { name: 'Prepositions', short: 'in/on/at, by/with/for' },
          { name: 'Plurals', short: 'singular/plural, countable/uncountable' }
        ]
      },

      {
        type: 'concepts',
        title: '3. Ключові концепції з прикладами',
        concepts: [
          {
            name: '12 часів → насправді 6 для іспиту',
            def: 'У англійській 12 часів (4×3 = Past/Present/Future × Simple/Continuous/Perfect/Perfect Continuous). Для ЄВІ критичні 6: Present Simple, Present Continuous, Present Perfect, Past Simple, Past Continuous, Future Simple.',
            asciiInline:
              'PRESENT:  Simple (do)        Continuous (am doing)    Perfect (have done)\n' +
              'PAST:     Simple (did)       Continuous (was doing)   Perfect (had done)\n' +
              'FUTURE:   Simple (will do)   Continuous (will be doing) Perfect (will have done)',
            note: 'Future Continuous і Perfect Continuous — рідко на ЄВІ.'
          },
          {
            name: 'Present Simple — ЗАГАЛЬНІ ФАКТИ',
            def: 'Для постійних ситуацій, звичок, фактів. Структура: I/You/We/They + V; He/She/It + V-s.',
            example: 'I work at Google. She reads books. The Sun rises in the East.',
            note: 'Маркери: usually, always, often, sometimes, never, every day. Підмет he/she/it → -s у дієслові: <strong>does</strong>, <strong>goes</strong>, <strong>runs</strong>.'
          },
          {
            name: 'Present Continuous — ЗАРАЗ або заплановане майбутнє',
            def: 'Дія в процесі ЗАРАЗ або запланована подія. Структура: am/is/are + V-ing.',
            example: 'I am reading now. He is studying for exam. We are flying to London tomorrow (запланувано).',
            note: 'Маркери: now, at the moment, today, this week, currently. Запланований майбутній — теж Continuous, не Future!'
          },
          {
            name: 'Present Perfect — РЕЗУЛЬТАТ зараз',
            def: 'Дія в минулому, що має ВПЛИВ або РЕЗУЛЬТАТ зараз. Структура: have/has + V3.',
            example: 'I have lived here for 5 years (досі живу). She has just finished the project (результат — finished).',
            note: 'Маркери: ever, never, just, already, yet, since, for. <strong>Не вживай з конкретним моментом часу!</strong> Не "I have done it yesterday" → "I did it yesterday".'
          },
          {
            name: 'Past Simple — закінчена дія в минулому',
            def: 'Дія сталася і закінчилась у минулому. Структура: V-ed (regular) або V2 (irregular).',
            example: 'I worked yesterday. She went home. They lived in Kyiv until 2020.',
            note: 'Маркери: yesterday, last week, in 2020, ago, when I was young. Конкретний момент → завжди Past Simple.'
          },
          {
            name: 'Past Continuous — тривала дія в минулому',
            def: 'Дія була в процесі В МОМЕНТ у минулому. Структура: was/were + V-ing.',
            example: 'I was reading when he called. They were sleeping at 10 PM.',
            note: 'Часто з Past Simple: "X was happening when Y happened". Тло (Continuous) + подія (Simple).'
          },
          {
            name: 'Future Simple — will + V',
            def: 'Майбутня дія. Спонтанне рішення, прогноз, обіцянка. Структура: will + V.',
            example: 'I will help you. It will rain tomorrow. I promise I will call.',
            note: 'Заплановане майбутнє — Present Continuous (не will). "I am meeting John tomorrow" (заплановано) — не "I will meet".'
          },
          {
            name: 'Conditionals — 4 типи',
            def: 'Умовні речення "якщо... то...". Структура залежить від реальності/часу.',
            asciiInline:
              'TYPE 0 (universal truth):\n' +
              '  IF + Present Simple, Present Simple\n' +
              '  "If you heat water, it boils."\n' +
              '\n' +
              'TYPE 1 (real future):\n' +
              '  IF + Present Simple, will/may + V\n' +
              '  "If it rains, we will stay home."\n' +
              '\n' +
              'TYPE 2 (unreal present):\n' +
              '  IF + Past Simple, would + V\n' +
              '  "If I knew, I would tell you." (subjunctive: were для всіх)\n' +
              '\n' +
              'TYPE 3 (unreal past):\n' +
              '  IF + Past Perfect, would have + V3\n' +
              '  "If I had known, I would have told you."',
            note: 'НІКОЛИ "will" в if-clause Type 1! "If it WILL rain" — −. "If it RAINS" — +.'
          },
          {
            name: 'Modals: can, must, should, may, might',
            def: 'Модальні дієслова виражають можливість, обов\'язок, припущення. Після них — інфінітив без to: can DO, must SAY (не "can to do").',
            example: 'I <strong>can</strong> swim. You <strong>must</strong> wear seatbelt. He <strong>should</strong> rest. It <strong>may</strong> rain. They <strong>might</strong> come.',
            asciiInline:
              'CAN     — здатність / дозвіл (informal)\n' +
              'COULD   — minulь, ввічливе прохання\n' +
              'MAY     — дозвіл (formal), припущення\n' +
              'MIGHT   — слабша ймовірність\n' +
              'MUST    — обов\'язок, упевнене припущення\n' +
              'HAVE TO — зовнішня необхідність\n' +
              'SHOULD  — порада\n' +
              'WILL    — майбутнє, обіцянка\n' +
              'WOULD   — гіпотетичне, ввічливе'
          },
          {
            name: 'Gerund vs Infinitive (V-ing vs to + V)',
            def: 'Деякі дієслова вимагають тільки gerund (V-ing). Деякі — тільки інфінітив (to + V). Деякі — обидва, з різницею у значенні.',
            asciiInline:
              'ТІЛЬКИ GERUND (V-ing):\n' +
              '  enjoy, finish, avoid, mind, suggest, recommend, practice, deny\n' +
              '  "I enjoy reading."  − "I enjoy to read."\n' +
              '\n' +
              'ТІЛЬКИ INFINITIVE (to + V):\n' +
              '  want, decide, hope, plan, agree, refuse, learn, manage, promise\n' +
              '  "I want to leave."  − "I want leaving."\n' +
              '\n' +
              'ОБИДВА (різниця у значенні):\n' +
              '  stop + Ving = припинити робити X\n' +
              '  stop + to V = зупинитися ЩОБ зробити X\n' +
              '  remember + Ving = пам\'ятати, що робив\n' +
              '  remember + to V = не забути зробити',
            note: 'Це треба заучити. Списки в підручниках. На іспиті — питання типове.'
          },
          {
            name: 'Reported speech (непряма мова)',
            def: 'Передача чужих слів. Час "зсувається" в минулий: Present → Past, Past → Past Perfect, Will → Would.',
            example: 'Direct: "I am tired." → Reported: He said (that) he <strong>was</strong> tired. Direct: "I have done it." → Reported: He said he <strong>had done</strong> it. Direct: "I will go." → Reported: He said he <strong>would</strong> go.',
            note: 'Займенники теж змінюються: I → he/she. My → his/her. Тут → there. Now → then. Yesterday → the day before.'
          },
          {
            name: 'Subjunctive — were для всіх',
            def: 'У Conditional Type 2 формальний (subjunctive) стиль використовує "were" для всіх осіб (включно I, he, she, it).',
            example: 'If I <strong>were</strong> rich, I would buy a yacht. If he <strong>were</strong> here, he would help. (Не "If I was..." — це розмовно.)'
          },
          {
            name: 'Articles: a, an, the, ∅',
            def: 'a/an — невизначений (перша згадка, будь-який). the — визначений (відомий, конкретний). ∅ — без артикля (uncountable, plurals general).',
            example: '<strong>A</strong> book (якась книга). <strong>The</strong> book (та книга). I love <strong>∅</strong> music (взагалі музика). I love <strong>the</strong> music in this film (конкретна).',
            note: 'a — перед приголосним звуком (a book, a university — бо "юніверсіті"). an — перед голосним (an apple, an hour — бо "ауер").'
          },
          {
            name: 'Prepositions of time: in / on / at',
            def: 'in — місяці, роки, сезони, частини дня (крім night). on — дні, дати. at — точний час, night/weekend.',
            example: '<strong>in</strong> January, in 2025, in summer, in the morning. <strong>on</strong> Monday, on July 4th. <strong>at</strong> 7 PM, at night, at the weekend.',
            asciiInline:
              'IN: month, year, season, part of day\n' +
              '    in May, in 2025, in winter, in the morning\n' +
              '\n' +
              'ON: day, date, day part with day\n' +
              '    on Monday, on May 1st, on Monday morning\n' +
              '\n' +
              'AT: time, night, holiday\n' +
              '    at 5 PM, at night, at Christmas, at the weekend'
          },
          {
            name: 'Countable vs Uncountable',
            def: 'Countable — можна рахувати (1 book, 2 books). Uncountable — не рахується (water, advice, information, news). Uncountable завжди singular!',
            example: '<strong>Uncountable</strong> (singular!): water, milk, bread, music, advice, information, news, knowledge, work, money. "The news <strong>IS</strong> good" (не "are"!).',
            note: 'Для рахунку uncountable — "a piece of": a piece of advice, a piece of news. Не "an advice".'
          },
          {
            name: 'either / neither / too / so',
            def: 'too — "теж" у стверджувальних. either — "теж" у заперечних. so — "так само" + позитив. neither — "теж не" + негатив.',
            example: '"I like coffee." — "Me too." / "So do I." | "I don\'t like tea." — "Me neither." / "Neither do I."',
            note: 'Після so/neither — інверсія: so DO I (не "so I do").'
          }
        ]
      },

      {
        type: 'examples',
        title: '4. Розв\'язані приклади (типові cloze)',
        examples: [
          {
            title: 'Time marker → який час?',
            prompt: 'Choose: "I _____ in Kyiv since 2018." (a) live (b) lived (c) have lived (d) am living',
            steps: [
              'Маркер: "since 2018" → це Present Perfect.',
              'Структура: have/has + V3.',
              'Підмет I → have lived.'
            ],
            answer: '<strong>(c) have lived</strong>',
            lesson: 'since/for → Present Perfect. yesterday/ago → Past Simple. now/at the moment → Present Continuous.'
          },
          {
            title: 'Conditional Type 1',
            prompt: 'Choose: "If it _____ tomorrow, we will stay home." (a) rain (b) rains (c) will rain (d) raining',
            steps: [
              'Конструкція "If ... tomorrow, ... will" — Type 1 (real future).',
              'У if-clause: Present Simple. Підмет "it" → з -s.',
              '"It rains" — правильно. НІКОЛИ "will" в if-clause.'
            ],
            answer: '<strong>(b) rains</strong>',
            lesson: 'Type 1: if + Present, will + V. Топ-1 помилка: "will" в if-clause.'
          },
          {
            title: 'Conditional Type 2 (subjunctive)',
            prompt: 'Choose: "If I _____ you, I would accept the offer." (a) am (b) was (c) were (d) be',
            steps: [
              '"If ... I would" — Type 2 (unreal present).',
              'У if-clause: Past Simple. Для I — "was" розмовно, "were" формально (subjunctive).',
              'У формальному / academic стилі — завжди "were".'
            ],
            answer: '<strong>(c) were</strong>',
            lesson: 'У книжному / formal — завжди "were" для всіх осіб у Type 2.'
          },
          {
            title: 'Verb pattern: gerund або infinitive?',
            prompt: 'Choose: "I enjoy _____ books." (a) read (b) to read (c) reading (d) reads',
            steps: [
              'Дієслово "enjoy" вимагає GERUND (V-ing).',
              'enjoy + reading. − enjoy to read.'
            ],
            answer: '<strong>(c) reading</strong>',
            lesson: 'Тільки gerund: enjoy, finish, avoid, mind, suggest, recommend.'
          },
          {
            title: 'Modal: ability',
            prompt: 'Choose: "She _____ speak three languages fluently." (a) must (b) should (c) can (d) may',
            steps: [
              '"Speak fluently" — про ЗДАТНІСТЬ.',
              'Здатність → can.',
              'Must — обов\'язок. Should — порада. May — дозвіл/припущення.'
            ],
            answer: '<strong>(c) can</strong>',
            lesson: 'Здатність = can/be able to. Обов\'язок = must/have to. Порада = should.'
          },
          {
            title: 'Reported speech',
            prompt: 'Direct: "I am hungry." Reported (he said): _____',
            steps: [
              'Present (am) → Past (was) у reported.',
              'Займенник I → he.',
              '"He said (that) he was hungry."'
            ],
            answer: '<strong>"He said (that) he was hungry"</strong>',
            lesson: 'У reported: time shift backward. Present → Past. Past → Past Perfect. Will → Would.'
          },
          {
            title: 'Articles: a / the / —',
            prompt: 'Choose: "I love _____ music. _____ music in this film is fantastic." (a) the / a (b) — / a (c) — / the (d) the / the',
            steps: [
              'Перша згадка "music" — взагалі (uncountable abstract) → без артикля.',
              'Друга — конкретна музика "in this film" → THE.'
            ],
            answer: '<strong>(c) — / the</strong>',
            lesson: 'Перша згадка узагалі → ∅ або a/an. Конкретне відоме → the.'
          }
        ]
      },

      {
        type: 'models',
        title: '5. Ментальні моделі',
        models: [
          {
            name: 'Time markers — путівник по часах',
            description: 'usually/always/never → Present Simple. now/at the moment → Present Continuous. since/for/just/already → Present Perfect. yesterday/ago/in 2020 → Past Simple. when/while → Past Continuous (тло) + Past Simple (подія). tomorrow → Future Simple або Present Continuous (заплановано).',
            when_to_use: 'Кожне завдання cloze з дієсловом. Завжди шукай time marker.'
          },
          {
            name: 'Conditional decoder',
            description: 'Подивись на головну частину. <strong>will</strong> → Type 1, if-clause Present. <strong>would</strong> → Type 2, if-clause Past. <strong>would have</strong> → Type 3, if-clause Past Perfect.',
            when_to_use: 'Conditional questions'
          },
          {
            name: 'Subject → verb form',
            description: '3-я особа однини (he/she/it/Anna/the cat) → Present Simple з -s. Plural → без -s. Uncountable (news, advice) → singular (-s).',
            when_to_use: 'Завдання на узгодження'
          },
          {
            name: 'V + V-ing або V + to V?',
            description: 'Заучити списки. Якщо вагаєшся — спробуй обидва і обери природніше за звучанням. Найчастіші: enjoy/finish/avoid + Ving. want/need/decide + to V.',
            when_to_use: 'Питання про verb pattern'
          },
          {
            name: 'НІКОЛИ "will" в if-clause Type 1',
            description: 'Топ-1 помилка українців. Якщо в реченні "if ... will" в обох частинах → щось не так.',
            when_to_use: 'Conditionals'
          }
        ]
      },

      {
        type: 'mistakes',
        title: '6. Топ-10 граматичних помилок',
        mistakes: [
          { wrong: 'I have done it yesterday', why: 'Present Perfect не вживається з конкретним моментом часу.', correct: 'I did it yesterday (Past Simple). I have just done it (без yesterday).' },
          { wrong: 'If it will rain, we will stay', why: 'НІКОЛИ "will" в if-clause Type 1.', correct: 'If it rains, we will stay.' },
          { wrong: 'I am agree with you', why: 'Agree — звичайне дієслово, не потребує "be".', correct: 'I agree with you.' },
          { wrong: 'I have 25 years', why: 'Calque from другий мови. Англ — to BE [age].', correct: 'I am 25 (years old).' },
          { wrong: 'I enjoy to read books', why: 'Enjoy завжди з gerund.', correct: 'I enjoy reading books.' },
          { wrong: 'The news are good', why: 'News — uncountable singular.', correct: 'The news IS good.' },
          { wrong: 'He don\'t like coffee', why: '3-я особа однини у запереченні: doesn\'t, не don\'t.', correct: 'He doesn\'t like coffee.' },
          { wrong: 'Used to was', why: 'Used to + V (інфінітив без to).', correct: 'Used to be (used to swim, used to live).' },
          { wrong: 'On the morning', why: 'In the morning. On — дні і дати.', correct: 'In the morning. On Monday.' },
          { wrong: 'A informationS', why: 'Information — uncountable, без -s. І артикль "a" не використовується перед uncountable.', correct: 'Information або some information або a piece of information.' }
        ]
      },

      {
        type: 'reference',
        title: '7. Шпаргалка',
        formulas: [
          { name: 'Present Simple', eq: 'V (I/you/we/they) / V-s (he/she/it)', notes: 'факти, звички' },
          { name: 'Present Continuous', eq: 'am/is/are + V-ing', notes: 'зараз / заплановане' },
          { name: 'Present Perfect', eq: 'have/has + V3', notes: 'результат, since/for' },
          { name: 'Past Simple', eq: 'V-ed або V2', notes: 'yesterday, ago' },
          { name: 'Past Continuous', eq: 'was/were + V-ing', notes: 'тривала в минулому' },
          { name: 'Future Simple', eq: 'will + V', notes: 'спонтанне, прогноз' },
          { name: 'Type 1 conditional', eq: 'if + Present, will + V', notes: 'real future' },
          { name: 'Type 2 conditional', eq: 'if + Past, would + V', notes: 'unreal present (were)' },
          { name: 'Type 3 conditional', eq: 'if + Past Perfect, would have + V3', notes: 'unreal past' },
          { name: 'Modal verb pattern', eq: 'modal + V (інфінітив без to)', notes: 'can do, must say' },
          { name: 'Reported speech shift', eq: 'Present → Past, Past → Past Perfect, will → would', notes: 'time backward' }
        ],
        tables: [
          {
            title: 'Time markers — який час?',
            headers: ['Маркер', 'Час', 'Приклад'],
            rows: [
              ['usually, always, never, often, every day', 'Present Simple', 'I usually read in the evening.'],
              ['now, at the moment, currently, today', 'Present Continuous', 'She is studying now.'],
              ['since, for, just, already, yet, ever, never', 'Present Perfect', 'I have lived here since 2018.'],
              ['yesterday, ago, in 2020, when I was young', 'Past Simple', 'He moved to Lviv in 2020.'],
              ['when/while + Past Continuous', 'Past Continuous', 'I was reading when he called.'],
              ['tomorrow, next week, in 2 days', 'Future Simple / Present Continuous', 'I will help / I am meeting him tomorrow.']
            ]
          },
          {
            title: 'Verb patterns (топ-15)',
            headers: ['Тип', 'Дієслова', 'Приклад'],
            rows: [
              ['+ V-ing', 'enjoy, finish, avoid, mind, suggest, recommend, practice, deny', 'I enjoy <strong>swimming</strong>.'],
              ['+ to V', 'want, decide, hope, plan, agree, refuse, learn, manage, promise', 'I want <strong>to leave</strong>.'],
              ['+ V (без to)', 'modals (can/must/etc.), let, make', 'You must <strong>go</strong>. Let him <strong>play</strong>.']
            ]
          },
          {
            title: 'Prepositions of time',
            headers: ['Prep', 'Use', 'Приклади'],
            rows: [
              ['in', 'місяць, рік, сезон, частина дня', 'in May, in 2025, in summer, in the morning'],
              ['on', 'день, дата', 'on Monday, on July 4th, on weekends'],
              ['at', 'точний час, night, holiday', 'at 5 PM, at night, at Christmas']
            ]
          }
        ]
      },

      {
        type: 'practice',
        title: '8. Тренування (15)',
        questions: [
          { difficulty: 'легко', prompt: 'I _____ to school by bus every day. (go / am going / have gone)', answer: '<strong>go</strong>', explanation: 'Маркер "every day" → Present Simple.' },
          { difficulty: 'легко', prompt: 'Look! It _____ now. (rains / is raining / has rained)', answer: '<strong>is raining</strong>', explanation: '"now" → Present Continuous.' },
          { difficulty: 'легко', prompt: 'I _____ here for 5 years. (live / lived / have lived)', answer: '<strong>have lived</strong>', explanation: '"for 5 years" → Present Perfect.' },
          { difficulty: 'легко', prompt: 'She _____ to Paris last summer. (goes / went / has gone)', answer: '<strong>went</strong>', explanation: '"last summer" → Past Simple.' },
          { difficulty: 'середньо', prompt: 'If you heat water to 100°C, it _____. (boils / will boil / would boil)', answer: '<strong>boils</strong>', explanation: 'Type 0 (universal truth): both Present Simple.' },
          { difficulty: 'середньо', prompt: 'If I _____ rich, I would travel the world. (am / was / were / will be)', answer: '<strong>were</strong>', explanation: 'Type 2 subjunctive — "were" для всіх осіб у формальному стилі.' },
          { difficulty: 'середньо', prompt: 'I want _____ home now. (go / going / to go)', answer: '<strong>to go</strong>', explanation: 'Want + to V (інфінітив).' },
          { difficulty: 'середньо', prompt: 'She enjoys _____ music. (listen / to listen / listening)', answer: '<strong>listening</strong>', explanation: 'Enjoy + V-ing (gerund).' },
          { difficulty: 'середньо', prompt: 'You _____ wear a seatbelt — it\'s the law. (can / must / should)', answer: '<strong>must</strong>', explanation: 'Закон → обов\'язок → must.' },
          { difficulty: 'середньо', prompt: 'The news _____ very interesting today. (is / are)', answer: '<strong>is</strong>', explanation: 'News — uncountable singular.' },
          { difficulty: 'середньо', prompt: 'I _____ at 7 AM. (wake up / wakes up / am waking up)', answer: '<strong>wake up</strong>', explanation: 'Підмет I → без -s. Habits → Present Simple.' },
          { difficulty: 'середньо', prompt: '_____ the morning, I usually drink coffee. (in / on / at)', answer: '<strong>in</strong>', explanation: 'In the morning. (Не on, не at.)' },
          { difficulty: 'складно', prompt: 'If I _____ harder, I would have passed the exam. (study / studied / had studied)', answer: '<strong>had studied</strong>', explanation: 'Type 3 (unreal past): if + Past Perfect, would have + V3.' },
          { difficulty: 'складно', prompt: 'He said he _____ the book. (read / had read / has read)', answer: '<strong>had read</strong>', explanation: 'Reported speech: Past → Past Perfect ("read" як V2).' },
          { difficulty: 'складно', prompt: 'I gave you _____ piece of advice. (an / a / the / —)', answer: '<strong>a</strong>', explanation: '"A piece" — singular countable. Перед "piece" — a (приголосний звук).' }
        ]
      }

    ]
  };
})();
