/* course/evi-eng/03-use-of-english.js — Use of English (cloze, 19 балів) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['evi-eng'] = window.EVI_DATA.course['evi-eng'] || {};
  window.EVI_DATA.course['evi-eng']['use-of-english'] = {
    key: 'use-of-english',
    title: 'Use of English (Cloze) — найбільший підсумок',
    subtitle: '19 балів — НАЙБІЛЬША секція ЄВІ Англ. Граматичний cloze.',
    estimatedMinutes: 60,
    sections: [
      { type: 'intro', title: '1. Що це', lead: '1-2 пов\'язані тексти з 19 пропусками. Для кожного пропуску — 4 варіанти. Один правильний.', body: [{ type: 'p', text: '<strong>Час:</strong> 25-30 хв на 19 пропусків. ~1.5 хв на пропуск.' }, { type: 'p', text: '<strong>Що перевіряють:</strong> граматику в дії — verb forms, conditionals, modals, prepositions, articles, linkers.' }, { type: 'p', text: '<strong>Стратегія:</strong> 1) визнач ТИП пропуску (verb/noun/preposition/linker), 2) застосуй відповідний чек-лист, 3) підстав, перевір звучанням.' }], exam_relevance: '19 балів — це 63% балу за англ. Найбільший внесок. Cloze треба знати.' },
      { type: 'map', title: '2. Типи пропусків', items: [
        { name: 'Verb (form/tense)', short: 'підмет → час → форма' },
        { name: 'Noun', short: 'singular/plural, countable, articles' },
        { name: 'Adjective', short: 'comparative, gradable' },
        { name: 'Preposition', short: 'depend ON, interested IN' },
        { name: 'Linker', short: 'however, because, although' },
        { name: 'Modal', short: 'can, must, should, may' },
        { name: 'Pronoun', short: 'who, which, that, whose' },
        { name: 'Article', short: 'a/an, the, ∅' }
      ]},
      { type: 'concepts', title: '3. Концепції — як вирішувати кожен тип', concepts: [
        { name: 'VERB — алгоритм 3 кроки', def: '1) Підмет (singular/plural/uncountable). 2) Час (Present/Past/Future + Simple/Continuous/Perfect). 3) Форма (V, V-s, V-ing, V-ed, V3).', example: '"He ___ to school every day." → he singular + present simple → goes (V-s). "I ___ here for 5 years." → for 5 years → Present Perfect → have lived.', note: '80% cloze — на verb forms.' },
        { name: 'Time markers — путівник по часах', def: 'Always/usually/never → Present Simple. Now/at the moment → Present Continuous. Since/for/just/already/ever → Present Perfect. Yesterday/ago/in 2020 → Past Simple. When + Past Continuous (тло) + Past Simple (подія).', note: 'Tomorrow → Future Simple АБО Present Continuous (заплановане).' },
        { name: 'Conditionals — 4 типи', def: 'Type 0: if + Present, Present (universal). Type 1: if + Present, will + V (real future). Type 2: if + Past, would + V (unreal present, "were" для всіх). Type 3: if + Past Perfect, would have + V3 (unreal past).', note: 'НІКОЛИ "will" в if-clause Type 1!' },
        { name: 'Modal verbs — без to', def: 'Після can/must/should/may/might/will/would — інфінітив БЕЗ to. "Can do", не "can to do".', example: 'You must <strong>wear</strong> seatbelt. She should <strong>rest</strong>. They might <strong>come</strong>.', note: 'CAN — здатність. MUST — обов\'язок. SHOULD — порада. MAY/MIGHT — припущення.' },
        { name: 'Used to vs Be used to', def: '<strong>used to + V</strong>: минула звичка, що зараз немає. "I used to smoke." <strong>be used to + Ving</strong>: стан звиклості. "I am used to driving in heavy traffic."', note: 'Different patterns. Не плутай.' },
        { name: 'Verb patterns: V + V-ing vs V + to V', def: 'Деякі дієслова вимагають gerund (V-ing): enjoy, finish, avoid, mind, suggest. Інші — інфінітив: want, decide, hope, plan, agree. Заучити списки.', example: '"I enjoy <strong>reading</strong>" (не "to read"). "I want <strong>to leave</strong>" (не "leaving").' },
        { name: 'Prepositions — колокації', def: 'Стійкі сполучення: depend ON, interested IN, afraid OF, good AT, married TO, different FROM, suffer FROM, responsible FOR.', note: 'Заучуй парами. На іспиті — стандартні.' },
        { name: 'Linkers — функція', def: '<strong>Контраст:</strong> however, although, but, yet. <strong>Причина:</strong> because, since, as. <strong>Наслідок:</strong> so, therefore. <strong>Додавання:</strong> moreover, in addition.', example: '"Despite the rain, we went out." (despite + noun). "Although it rained, we went out." (although + clause).' },
        { name: 'Articles: a / an / the / ∅', def: 'a/an — невизначений (перша згадка). the — визначений (відомий). ∅ — uncountable, plurals general.', example: '<strong>A</strong> book (якась). <strong>The</strong> book (та). I love <strong>∅</strong> music. I love <strong>the</strong> music in this film.', note: 'a — перед приголосним звуком (a university). an — перед голосним (an hour, бо "ауер").' },
        { name: 'Singular/plural — countable/uncountable', def: 'Countable: book/books. Uncountable (завжди singular!): water, news, advice, information, music, work, money. "The news IS good" (не "are").' },
        { name: 'Subjunctive (were для всіх)', def: 'У формальному / academic стилі Type 2 conditional використовує "were" для всіх осіб (включно I, he, she, it). "If I WERE you..." не "If I was".' },
        { name: 'Reported speech — time shift backward', def: 'Present → Past, Past → Past Perfect, Will → Would. "He said he was tired" (не "is tired").' },
        { name: '"No longer" + дієслово стану', def: 'Стійка фраза. "No longer + seem/feel/look + adjective". "Calendars no longer seem reliable."' },
        { name: '"The first/only/last + to + V"', def: 'Після superlative — інфінітив з to. "She was the first to arrive". "He is the only one to know."' },
        { name: 'Present Perfect vs Past Simple — деталі', def: '<strong>Present Perfect</strong> = подія минула, але ВПЛИВ ТРИВАЄ або зв\'язана з теперішнім: "I have lost my keys" (досі немає). <strong>Past Simple</strong> = завершено, ВІДРИВ від теперішнього: "I lost my keys yesterday" (потім знайшов / факт).', example: '"He has been to Paris" (поїздка була, досвід є) vs "He went to Paris in 2010" (конкретний рік — Past Simple). "I have lived here for 5 years" (досі живу) vs "I lived there for 5 years" (потім переїхав).', note: 'Слова <strong>yet, already, just, ever, never, since, for, recently, lately</strong> — маркери Present Perfect. Слова <strong>yesterday, ago, in [рік], last [day/week]</strong> — Past Simple.' },
        { name: 'Future forms — 4 варіанти і коли який', def: '<strong>1) will + V</strong>: спонтанне рішення в момент мовлення, прогноз без доказів, обіцянки. "I\'ll help you!" <strong>2) be going to + V</strong>: запланована намірів, прогноз з ДОКАЗАМИ ("Look at the clouds — it\'s going to rain"). <strong>3) Present Continuous</strong>: фіксована домовленість на майбутнє ("I\'m meeting John at 7"). <strong>4) Present Simple</strong>: розклади (поїзди, кіно) ("The train leaves at 6").', example: '"OK, I\'ll do it" (вирішив зараз) vs "I\'m going to do it tomorrow" (вже планував) vs "I\'m doing it tomorrow at 5" (з кимось домовився) vs "It starts at 8" (розклад).', note: 'Топ помилка: вживати "will" для будь-якого майбутнього. Якщо є <em>план</em>, <em>докази</em> або <em>розклад</em> — це НЕ will.' },
        { name: 'Used to vs Would vs Past Simple — для минулих звичок', def: '<strong>used to + V</strong>: будь-яка минула звичка/стан, якого більше нема (універсал). "I used to smoke / I used to live in Paris / I used to have long hair." <strong>would + V</strong>: ТІЛЬКИ повторювана ДІЯ у минулому (НЕ з дієсловами стану be, have, know, like). "Every summer we would go to grandma\'s." <strong>Past Simple</strong>: одиничні події. "I lived in Paris in 2010."', example: '<strong>OK</strong>: "I used to live in Paris" / "Every Saturday we would go fishing." <strong>WRONG</strong>: ❌ "I would live in Paris" (live — стан, тут would не вживається).', note: 'Перевірка: чи можна замінити дієслово на "love/know/be/have"? Якщо так — це СТАН, тільки used to. Дія — і used to, і would.' },
        { name: 'Narrative tenses — 4 часи в одному оповіданні', def: 'Для розповіді про минуле використовують 4 часи разом: <strong>Past Simple</strong> (основні події в порядку), <strong>Past Continuous</strong> (тло / тривала дія, перервана іншою), <strong>Past Perfect</strong> (раніша дія до моменту в минулому), <strong>Past Perfect Continuous</strong> (тривала раніше до моменту в минулому).', example: 'I <strong>was walking</strong> home (тло) <strong>when</strong> I <strong>saw</strong> Mike (подія перериває). He <strong>had been waiting</strong> (тривало раніше) for hours because his bus <strong>had broken down</strong> (раніша подія). We <strong>went</strong> to a café and <strong>chatted</strong> (далі).', note: 'Past Perfect ОБОВ\'ЯЗКОВЕ, коли треба показати РАНІШУ дію в минулому. Без нього "I arrived. He left" двозначне (приїхав і вже потім він пішов? чи він раніше пішов до приїзду?).' },
        { name: 'Wish + різні часи — побажання vs жаль', def: '<strong>wish + Past Simple</strong>: жаль про теперішнє ("I wish I had more time" = шкода, що зараз нема). <strong>wish + Past Perfect</strong>: жаль про минуле ("I wish I had studied harder" = шкода, що тоді не вчив). <strong>wish + would</strong>: невдоволення поведінкою іншої людини ("I wish you would stop smoking").', note: 'Аналогічно з "if only" — те саме правило часів.' },
        { name: 'Causative — have/get something done', def: 'Конструкція "хтось зробив це для мене" (а не я сам). <strong>have + object + V3</strong>: I <strong>had</strong> my car <strong>repaired</strong> (відремонтували мою машину для мене). <strong>get + object + V3</strong> — те саме, розмовніше: I <strong>got</strong> my hair <strong>cut</strong>.', example: '"I had my house painted last summer" — не я сам красив, а майстри. "She got her teeth whitened" — стоматолог відбілив зуби.', note: 'Не плутай: "I painted my house" (я сам) vs "I had my house painted" (хтось мені).' },
        { name: 'Inversion — після обмежувальних слів', def: 'Після <em>negative або limiting</em> прислівників на початку речення — INVERSION (як у питанні). <strong>Never have I seen</strong> such beauty. <strong>Hardly had</strong> I arrived <strong>when</strong> the phone rang. <strong>Only after</strong> finishing <strong>did I realise</strong>...', note: 'Маркери: never, rarely, seldom, hardly...when, no sooner...than, not only, only when, only after, little did. Формальний / літературний стиль, але цінується в EVI.' },
        { name: 'Quantifiers — much/many/few/little/some/any', def: '<strong>much</strong> — uncountable у запитанні / запереченні (How much money?). <strong>many</strong> — countable plural (How many books?). <strong>(a) little</strong> — uncountable, мало. <strong>(a) few</strong> — countable, кілька. <strong>some</strong> — позитив + ввічливі питання. <strong>any</strong> — заперечення / питання.', example: '"I have <strong>a few</strong> friends" (кілька, позитив) vs "I have <strong>few</strong> friends" (мало, негативний відтінок). Те ж <strong>a little</strong> vs <strong>little</strong>.' }
      ]},
      { type: 'examples', title: '4. Приклади', examples: [
        { title: 'Verb tense', prompt: 'I _____ in Kyiv since 2018. (live / lived / have lived / am living)', steps: ['Маркер "since 2018" → Present Perfect.', 'Структура: have/has + V3.', 'I → have lived.'], answer: '<strong>have lived</strong>', lesson: 'Since/for → Present Perfect ВЖЕ ЗАВЖДИ.' },
        { title: 'Conditional Type 1', prompt: 'If it _____ tomorrow, we will stay home. (rain / rains / will rain / raining)', steps: ['Type 1: if + Present, will + V.', 'У if-clause — Present Simple.', 'Підмет "it" → з -s. Rains.'], answer: '<strong>rains</strong>', lesson: 'НІКОЛИ "will" в if-clause Type 1!' },
        { title: 'Verb pattern', prompt: 'I enjoy _____ books. (read / to read / reading / reads)', steps: ['Enjoy + GERUND (V-ing).'], answer: '<strong>reading</strong>', lesson: 'Тільки gerund: enjoy, finish, avoid, mind, suggest.' },
        { title: 'Modal', prompt: 'You _____ wear seatbelt — it is the law. (can / must / should / may)', steps: ['Закон → обов\'язок → must.'], answer: '<strong>must</strong>', lesson: 'Must — обов\'язок. Should — порада. Can — здатність.' },
        { title: 'Subjunctive Type 2', prompt: 'If I _____ rich, I would buy a yacht. (am / was / were / be)', steps: ['Type 2: if + Past Subjunctive.', 'У формальному — were для всіх.'], answer: '<strong>were</strong>', lesson: 'У книжному стилі — завжди WERE для I/he/she/it.' },
        { title: 'Preposition collocation', prompt: 'I depend _____ my parents. (on / from / with / about)', steps: ['Depend ON — стійка колокація.'], answer: '<strong>on</strong>', lesson: 'Заучуй: depend ON, interested IN, afraid OF.' },
        { title: 'Article', prompt: 'I love _____ music. _____ music in this film is amazing. (a/the / —/the / —/a / the/the)', steps: ['Перша згадка music — взагалі (uncountable abstract) → ∅.', 'Друга — конкретна "in this film" → THE.'], answer: '<strong>—/the</strong>', lesson: 'Перша → ∅ або a/an. Конкретне відоме → the.' }
      ]},
      { type: 'models', title: '5. Моделі', models: [
        { name: 'Verb pattern: підмет → час → форма', description: '80% cloze на дієслова. Спочатку визнач підмет, потім час за маркером, потім форму.', when_to_use: 'Будь-який verb пропуск' },
        { name: 'Conditional decoder за головною частиною', description: 'will → Type 1 (Present у if). would → Type 2 (Past у if). would have → Type 3 (Past Perfect у if).', when_to_use: 'Conditionals' },
        { name: 'НІКОЛИ "will" в if-clause Type 1', description: 'Топ-1 помилка українців. Якщо в обох частинах "will" — щось не так.', when_to_use: 'Type 1' },
        { name: 'Звучання — фінальний фільтр', description: 'Якщо речення з обраним варіантом звучить дивно — не правильно. Носії використовують природні форми.', when_to_use: 'Між 2 правдоподібними' }
      ]},
      { type: 'mistakes', title: '6. Топ-10 помилок', mistakes: [
        { wrong: 'I have done it yesterday', why: 'Present Perfect не з конкретним моментом часу.', correct: 'I did it yesterday (Past Simple). Або "I have just done it" (без yesterday).' },
        { wrong: 'If it will rain, we will stay', why: 'НІКОЛИ "will" в if-clause Type 1.', correct: 'If it RAINS, we will stay.' },
        { wrong: 'I am agree with you', why: 'Agree — звичайне дієслово, не потребує "be".', correct: 'I agree with you.' },
        { wrong: 'I enjoy to read', why: 'Enjoy завжди з gerund.', correct: 'I enjoy reading.' },
        { wrong: 'The news ARE good', why: 'News — uncountable singular.', correct: 'The news IS good.' },
        { wrong: 'He don\'t like coffee', why: '3-я особа однини у запереченні: doesn\'t.', correct: 'He doesn\'t like coffee.' },
        { wrong: 'Used to was', why: 'Used to + V (інфінітив без to).', correct: 'Used to be / used to swim / used to live.' },
        { wrong: 'On the morning', why: 'In the morning. On — для днів.', correct: 'In the morning. On Monday. At night.' },
        { wrong: 'I have 25 years', why: 'Calque. Англ — to BE [age].', correct: 'I am 25 (years old).' },
        { wrong: 'A informations', why: 'Information — uncountable, без -s, без "a".', correct: 'Information / some information / a piece of information.' }
      ]},
      { type: 'reference', title: '7. Шпаргалка', formulas: [
        { name: 'Present Simple', eq: 'V (I/you/we/they) / V-s (he/she/it)', notes: 'звички, факти' },
        { name: 'Present Continuous', eq: 'am/is/are + V-ing', notes: 'now / запланований' },
        { name: 'Present Perfect', eq: 'have/has + V3', notes: 'since/for/just/already/ever' },
        { name: 'Past Simple', eq: 'V-ed або V2', notes: 'yesterday/ago' },
        { name: 'Type 1 conditional', eq: 'if + Present, will + V', notes: 'НІКОЛИ will в if!' },
        { name: 'Type 2 conditional', eq: 'if + Past Subjunctive (were), would + V', notes: 'unreal present' },
        { name: 'Type 3 conditional', eq: 'if + Past Perfect, would have + V3', notes: 'unreal past' },
        { name: 'Modal pattern', eq: 'modal + V (без to)', notes: 'can do, must say' },
        { name: 'Reported speech', eq: 'time shift backward', notes: 'Present → Past' }
      ], tables: [
        { title: 'Time markers → час', headers: ['Маркер', 'Час'], rows: [['usually, always, every day', 'Present Simple'], ['now, at the moment', 'Present Continuous'], ['since 2018, for 5 years, just, already, ever', 'Present Perfect'], ['yesterday, ago, in 2020', 'Past Simple'], ['when + Past Continuous', 'Past Continuous'], ['tomorrow, next week', 'Future Simple / Present Continuous']] },
        { title: 'Verb patterns', headers: ['Pattern', 'Дієслова'], rows: [['+ V-ing (gerund)', 'enjoy, finish, avoid, mind, suggest, recommend'], ['+ to V (infinitive)', 'want, decide, hope, plan, agree, refuse, learn'], ['+ V (без to)', 'modals (can/must/should/etc.), let, make']] },
        { title: 'Prepositions колокації', headers: ['Слово', 'Prep'], rows: [['depend', 'ON'], ['interested', 'IN'], ['afraid', 'OF'], ['good', 'AT'], ['married', 'TO'], ['different', 'FROM'], ['responsible', 'FOR'], ['suffer', 'FROM'], ['proud', 'OF'], ['similar', 'TO']] }
      ]},
      { type: 'practice', title: '8. Тренування (15)', questions: [
        { difficulty: 'легко', prompt: 'I _____ to school by bus every day. (go / am going / have gone)', answer: '<strong>go</strong>', explanation: '"every day" → Present Simple.' },
        { difficulty: 'легко', prompt: 'Look! It _____ now. (rains / is raining / has rained)', answer: '<strong>is raining</strong>', explanation: '"now" → Present Continuous.' },
        { difficulty: 'легко', prompt: 'I _____ here for 5 years. (live / lived / have lived)', answer: '<strong>have lived</strong>', explanation: '"for 5 years" → Present Perfect.' },
        { difficulty: 'легко', prompt: 'She _____ to Paris last summer. (goes / went / has gone)', answer: '<strong>went</strong>', explanation: '"last summer" → Past Simple.' },
        { difficulty: 'середньо', prompt: 'If you heat water to 100°C, it _____. (boils / will boil / would boil)', answer: '<strong>boils</strong>', explanation: 'Type 0 (universal): both Present Simple.' },
        { difficulty: 'середньо', prompt: 'If I _____ rich, I would travel the world. (am / was / were / will be)', answer: '<strong>were</strong>', explanation: 'Type 2 subjunctive — "were" для всіх осіб.' },
        { difficulty: 'середньо', prompt: 'I want _____ home now. (go / going / to go)', answer: '<strong>to go</strong>', explanation: 'Want + to V.' },
        { difficulty: 'середньо', prompt: 'She enjoys _____ music. (listen / to listen / listening)', answer: '<strong>listening</strong>', explanation: 'Enjoy + V-ing.' },
        { difficulty: 'середньо', prompt: 'You _____ wear seatbelt — it is the law. (can / must / should)', answer: '<strong>must</strong>', explanation: 'Закон → обов\'язок → must.' },
        { difficulty: 'середньо', prompt: 'The news _____ very interesting today. (is / are)', answer: '<strong>is</strong>', explanation: 'News — uncountable singular.' },
        { difficulty: 'середньо', prompt: 'I depend _____ my parents. (on / from / with)', answer: '<strong>on</strong>', explanation: 'Depend ON — стійка колокація.' },
        { difficulty: 'середньо', prompt: '_____ the morning, I drink coffee. (in / on / at)', answer: '<strong>in</strong>', explanation: 'In the morning. On Monday. At night.' },
        { difficulty: 'складно', prompt: 'If I _____ harder, I would have passed. (study / studied / had studied)', answer: '<strong>had studied</strong>', explanation: 'Type 3: if + Past Perfect, would have + V3.' },
        { difficulty: 'складно', prompt: 'He said he _____ tired. (is / was / had been)', answer: '<strong>was</strong>', explanation: 'Reported speech: Present "is" → Past "was".' },
        { difficulty: 'складно', prompt: 'I gave you _____ piece of advice. (an / a / the / —)', answer: '<strong>a</strong>', explanation: '"A piece" — countable. Перед "piece" — a (приголосний звук).' },
        { difficulty: 'легко', prompt: 'Look at those clouds! It _____ rain. (will / is going to / rains)', answer: '<strong>is going to</strong>', explanation: '"clouds" — це доказ, тому going to (прогноз з доказами), не will.' },
        { difficulty: 'середньо', prompt: 'I _____ John for lunch tomorrow at 1 pm. (meet / will meet / am meeting)', answer: '<strong>am meeting</strong>', explanation: 'Конкретна домовленість на майбутнє → Present Continuous. Точний час підтверджує план.' },
        { difficulty: 'середньо', prompt: 'I _____ live in Paris when I was a student. (was used to / used to / am used to)', answer: '<strong>used to</strong>', explanation: '"used to + V" = минула звичка/стан, якого більше нема. "be used to" — звиклість.' },
        { difficulty: 'середньо', prompt: 'When I arrived, the meeting _____ already _____ . (had / started / has / started / was / starting)', answer: '<strong>had / started</strong>', explanation: 'Past Perfect: "had started" — дія, яка завершилася ДО моменту в минулому ("when I arrived").' },
        { difficulty: 'середньо', prompt: 'I _____ my car repaired last week. (had / made / did / got)', answer: '<strong>had</strong> (got — also OK)', explanation: 'Causative: have/get + object + V3. "Я не сам ремонтував — мені відремонтували".' },
        { difficulty: 'складно', prompt: 'Never _____ such a beautiful sunset. (I have seen / have I seen / I had seen / had I seen)', answer: '<strong>have I seen</strong>', explanation: 'Inversion після "never" на початку речення: допоміжне дієслово ПЕРЕД підметом.' },
        { difficulty: 'складно', prompt: 'I wish I _____ harder for the exam last year. (study / studied / had studied)', answer: '<strong>had studied</strong>', explanation: 'wish + Past Perfect = жаль про минуле. "Шкода, що тоді не вчив".' },
        { difficulty: 'складно', prompt: 'I have _____ friends here, but I am happy. (a few / few / a little / little)', answer: '<strong>a few</strong>', explanation: '"a few" = кілька (позитивний відтінок). "few" = мало (негативний). Контекст "happy" → позитив.' },
        { difficulty: 'середньо', prompt: 'She _____ to Paris three times. (has been / went / had been)', answer: '<strong>has been</strong>', explanation: 'Досвід без конкретного часу + life-experience маркер ("three times" — кількість поїздок) → Present Perfect.' },
        { difficulty: 'середньо', prompt: 'When I was a child, every Sunday we _____ go fishing. (used to / would / both correct)', answer: '<strong>both correct</strong>', explanation: 'Повторювана ДІЯ в минулому — і used to, і would. (Якби було "used to be tall" — то ТІЛЬКИ used to, бо be — стан).' }
      ]},

      /* ===== 9. MINI-EXAM — ПОВНИЙ CLOZE ЯК НА ЄВІ ===== */
      {
        type: 'examples',
        title: '9. Mini-exam — повний cloze (10 пропусків)',
        lead: 'Текст ~250 слів з 10 пропусками — формат, наближений до Use of English секції ЄВІ. Розв\'язуй пропуск за пропуском з повним поясненням.',
        examples: [
          {
            title: 'Mini-exam 1: The Future of Work (10 cloze gaps)',
            prompt:
              '<em>Read the passage and choose the correct option for each gap.</em><br><br>' +
              '"The world of work has changed dramatically in the last decade. Remote work, once <strong>(1) _____</strong> as a perk for a small minority, is now a standard offering at most large companies. According to a recent survey, more than half of office workers in Europe <strong>(2) _____</strong> at least one day a week from home.<br><br>' +
              'This shift <strong>(3) _____</strong> not have been possible without rapid improvements in communication technology. Video conferencing tools, which seemed clunky in 2019, have become reliable enough <strong>(4) _____</strong> entire teams can collaborate across continents in real time.<br><br>' +
              '<strong>(5) _____</strong> the obvious benefits — less commuting, more flexibility — there are concerns about the long-term effects of working from home. Some researchers warn that junior employees, <strong>(6) _____</strong> rely on informal mentoring, may struggle to develop their skills.<br><br>' +
              'Companies are also rethinking the role of the physical office. Rather than <strong>(7) _____</strong> rid of office space entirely, many firms now design their offices specifically for collaboration, with fewer individual desks and more meeting rooms.<br><br>' +
              'Looking ahead, the next decade will <strong>(8) _____</strong> probably see hybrid models become the norm. Few employees want a complete return to the daily commute, but <strong>(9) _____</strong> do most want to work entirely from home. The challenge for managers is to find arrangements <strong>(10) _____</strong> work for both productivity and well-being."<br><br>' +
              '<strong>OPTIONS:</strong><br>' +
              '(1) A) seen B) seeing C) seeming D) saw<br>' +
              '(2) A) work B) works C) is working D) had worked<br>' +
              '(3) A) could B) should C) will D) might<br>' +
              '(4) A) so B) for C) that D) what<br>' +
              '(5) A) Although B) Despite C) Because of D) However<br>' +
              '(6) A) which B) who C) whose D) where<br>' +
              '(7) A) get B) getting C) to get D) gets<br>' +
              '(8) A) much B) very C) most D) far<br>' +
              '(9) A) neither B) so C) either D) nor<br>' +
              '(10) A) where B) when C) that D) what',
            steps: [
              '<strong>(1)</strong> Підмет "Remote work" — пасив (was seen as). Past Participle = <strong>A) seen</strong>. "seeing" / "saw" / "seeming" — НЕ підходять до "once was".',
              '<strong>(2)</strong> Підмет "more than half of office workers" — мн., теперішній. Регулярна дія (at least one day a week) → Present Simple plural. <strong>A) work</strong>. (works — однина; is working — continuous, не пасує до "at least one day a week" як регулярність; had worked — Past Perfect).',
              '<strong>(3)</strong> "This shift _____ not have been possible" — модальне + perfect = припущення про минуле. Контекст: "якби не improvements" → це б НЕ ВДАЛОСЯ. Найкраще <strong>A) could</strong>. "could not have been possible" = "не було б можливим". (should/will/might — інші значення).',
              '<strong>(4)</strong> "reliable enough _____ entire teams can collaborate" → конструкція "reliable enough THAT". <strong>C) that</strong>. (so/for/what — не підходять синтаксично).',
              '<strong>(5)</strong> "_____ the obvious benefits" + іменникова група → потрібен прийменник concession. <strong>B) Despite</strong>. (Although + clause; However — discourse marker з комою; Because of — причина, не контраст).',
              '<strong>(6)</strong> "junior employees, _____ rely on informal mentoring" — relative clause до людей. <strong>B) who</strong>. (which — для речей; whose — присвійне; where — місце).',
              '<strong>(7)</strong> "Rather than _____ rid of office space" → після "rather than" — gerund або infinitive (зазвичай V-ing у паралелі з main verb). Тут main verb "design" (інфінітивна структура). У "rather than _____ rid" → найбільш natural <strong>B) getting</strong> (gerund після rather than).',
              '<strong>(8)</strong> "will _____ probably see hybrid models" → потрібен intensifier для probably. <strong>C) most</strong> (most probably = найімовірніше). Або A) much — менш natural тут.',
              '<strong>(9)</strong> "but _____ do most want to work entirely from home" — інверсія після negative. "few want to commute, but NEITHER do most want to work entirely from home". <strong>A) neither</strong> (з інверсією do most).',
              '<strong>(10)</strong> "arrangements _____ work for both productivity..." — relative clause до "arrangements" (речі). <strong>C) that</strong> (або which). Where/when/what — не пасують.'
            ],
            answer: '<strong>1=A, 2=A, 3=A, 4=C, 5=B, 6=B, 7=B, 8=C, 9=A, 10=C</strong>',
            lesson: 'Стратегія cloze: 1) визнач ТИП пропуску (граматика чи лексика чи дискурс); 2) перевір сусідні слова (collocation, керування); 3) виключи 2 явно хибних; 4) обери з 2 решти. Час на пропуск — ~30-40 секунд.'
          },
          {
            title: 'Mini-exam 2: Climate and Cities (10 cloze gaps)',
            prompt:
              '"As cities <strong>(1) _____</strong> faster than ever before, urban planners face an increasingly difficult question: how to grow without making climate change worse. Roughly half of the world\'s population already lives in cities, and that figure <strong>(2) _____</strong> exceed seventy per cent by 2050.<br><br>' +
              'In the past, the standard response to a growing city was simply <strong>(3) _____</strong> build outwards, replacing fields with low-density suburbs. <strong>(4) _____</strong> now know that this pattern locks people into long car journeys, increases energy use, and makes public transport difficult to provide.<br><br>' +
              'A more sustainable approach, <strong>(5) _____</strong> by cities such as Copenhagen and Singapore, is to build upwards and create dense, mixed-use neighbourhoods within walking distance of metro stations. Such designs <strong>(6) _____</strong> emissions per resident than sprawling suburbs.<br><br>' +
              'Of course, density brings its own challenges. Without enough green space, residents may suffer from heat and poor air. <strong>(7) _____</strong> the right combination of parks, trees and shaded streets can a dense city remain liveable.<br><br>' +
              'It is also worth remembering that the most sustainable building <strong>(8) _____</strong> the one that has not been built. <strong>(9) _____</strong> renovating older structures rather than demolishing them, cities can save vast amounts of carbon and avoid the waste produced by construction.<br><br>' +
              '<strong>(10) _____</strong> this potential is fully realised, urban areas will continue to drive a large share of global emissions year after year."<br><br>' +
              '<strong>OPTIONS:</strong><br>' +
              '(1) A) grew B) grow C) are growing D) had grown<br>' +
              '(2) A) is expected to B) expects to C) will expecting D) expecting<br>' +
              '(3) A) for B) to C) of D) at<br>' +
              '(4) A) We B) Us C) Our D) Ours<br>' +
              '(5) A) adopting B) adopted C) adopt D) which adopting<br>' +
              '(6) A) less B) fewer C) lower D) produce far fewer<br>' +
              '(7) A) Only with B) Only when C) Only that D) With only<br>' +
              '(8) A) is B) was C) had been D) was been<br>' +
              '(9) A) For B) On C) By D) In<br>' +
              '(10) A) If B) Unless C) Although D) Because',
            steps: [
              '<strong>(1)</strong> "As cities _____ faster than ever" → present continuous (тривала дія). <strong>C) are growing</strong>. (Past Simple "grew" — конкретне минуле; "grow" — habitual; "had grown" — Past Perfect).',
              '<strong>(2)</strong> "that figure _____ exceed seventy per cent" → пасивна passive structure для прогнозу + to-infinitive. <strong>A) is expected to</strong>. ("expects to" — активне; "will expecting" — невірно; "expecting" — не повне).',
              '<strong>(3)</strong> "the standard response was simply _____ build outwards" → "to build" — to-infinitive як subject complement. <strong>B) to</strong>.',
              '<strong>(4)</strong> "_____ now know that..." → потрібен підмет, nominative. <strong>A) We</strong>. (Us — accusative; Our/Ours — possessive).',
              '<strong>(5)</strong> "approach, _____ by cities" → reduced relative passive: "which is adopted by" → "adopted by". <strong>B) adopted</strong> (V3 у passive reduced clause).',
              '<strong>(6)</strong> "Such designs _____ emissions per resident than sprawling suburbs". Ключ: "than" → comparative. Емісії — uncountable → "less". Але серед варіантів є <strong>D) produce far fewer</strong>. У контексті фрази "designs ... emissions ... than sprawling" має бути дієслово + comparative. Найкраще <strong>D) produce far fewer</strong>. (А, B, C — самостійно не утворюють дієслова "produce").',
              '<strong>(7)</strong> "_____ the right combination of parks, trees and shaded streets can a dense city remain liveable" → інверсія після "Only with X". <strong>A) Only with</strong>. (Only when + clause; Only that — невірно; With only — без інверсії).',
              '<strong>(8)</strong> "the most sustainable building _____ the one that has not been built" → present generic. <strong>A) is</strong>. (was — past; had been — Past Perfect; was been — невірно).',
              '<strong>(9)</strong> "_____ renovating older structures..." → preposition + V-ing. <strong>C) By</strong> (means — "за рахунок"). (For — мета; On — інша конструкція; In — застаріле "in renovating" — не natural).',
              '<strong>(10)</strong> "_____ this potential is fully realised" → негативна умова "якщо НЕ" + Present для майбутнього. <strong>B) Unless</strong>. (If — означало б позитив; Although — concession; Because — причина).'
            ],
            answer: '<strong>1=C, 2=A, 3=B, 4=A, 5=B, 6=D, 7=A, 8=A, 9=C, 10=B</strong>',
            lesson: 'У cloze з 10 пропусків плануй ~3,5 хв загалом (20 секунд на пропуск). Якщо застряг на 1 пропуску >40 сек — пропусти, поверешся пізніше.'
          }
        ]
      }
    ]
  };
})();
