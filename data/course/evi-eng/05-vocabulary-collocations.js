/* course/evi-eng/05-vocabulary-collocations.js — Лексика B2: phrasal verbs, word formation, collocations, hedging
   Закриває ~5-7 raw з 30 у ЄВІ Англ (лексичні cloze). */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['evi-eng'] = window.EVI_DATA.course['evi-eng'] || {};
  window.EVI_DATA.course['evi-eng']['vocabulary'] = {
    key: 'vocabulary',
    title: 'Лексика B2: phrasal verbs, collocations, word formation',
    subtitle: '4 теми лексики, що дають 5-7 raw з 30 у cloze. Без них — стеля 20/30; з ними — реалістично 25-27/30.',
    estimatedMinutes: 80,
    sections: [

      {
        type: 'intro',
        title: '1. Чому лексика — це окремий блок',
        lead: 'У cloze ЄВІ ~6-8 завдань — суто лексичні, не граматичні. Знання правил часів не допоможе, потрібен СЛОВНИК фіксованих сполучень.',
        body: [
          { type: 'p', text: '<strong>4 типи лексичних cloze у ЄВІ 2024-2025:</strong>' },
          { type: 'ol', items: [
            '<strong>Phrasal verbs</strong>: get on/over/by, look up/after/forward to, take off/up/over/after, put up with, run out of, come across, bring up — топ-100 для B2',
            '<strong>Word formation</strong>: prefixes (un-, in-, dis-, re-, mis-, over-, under-) і suffixes (-tion, -ment, -ness, -ity, -ous, -able, -ful, -less)',
            '<strong>Strong collocations</strong>: heavy rain, fast food, make a decision, do homework, take a photo, have a shower, draw a conclusion',
            '<strong>Hedging / discourse markers</strong>: tend to, seem to, appears to, possibly, in general, on the whole, it could be argued that'
          ]},
          { type: 'p', text: '<strong>Стратегія:</strong> запам\'ятовуй ГРУПАМИ (за тематикою чи за основним дієсловом), а не списками. Регулярне повторення.' }
        ],
        exam_relevance: '~6-8 raw з 30. Найвищий impact на витрату часу — лексика менш предсказувана за граматику, але сильно піднімає бал.'
      },

      {
        type: 'map',
        title: '2. Карта',
        items: [
          { name: 'Phrasal verbs топ-100', short: '8 базових дієслів × ~12 значень з різними прийменниками' },
          { name: 'Word formation', short: 'Prefixes + suffixes — як перетворити іменник у прикметник, дієслово у іменник' },
          { name: 'Strong collocations', short: 'verb+noun, adj+noun, adv+adj — фіксовані пари' },
          { name: 'Hedging', short: 'Як пом\'якшити твердження: tend to, seem, may, possibly' },
          { name: 'Discourse markers', short: 'Зв\'язки між реченнями: on the whole, in fact, in addition' },
          { name: 'Idioms B2', short: 'a piece of cake, hit the books, under the weather' }
        ]
      },

      /* ===== PHRASAL VERBS ===== */
      {
        type: 'concepts',
        title: '3. Phrasal verbs — топ-100 за 8 групами',
        lead: 'Phrasal verb = дієслово + прийменник/прислівник, де значення часто НЕ виводиться зі складових. Запам\'ятовуй групами за основним дієсловом.',
        concepts: [
          {
            name: 'GET — рух, отримання, ставання',
            def: 'Найпродуктивніше дієслово phrasal verbs. ~15 ключових сполучень.',
            asciiInline:
              'get on (with sb)    — ладити з кимось\n' +
              'get on (a bus)      — сідати в (автобус, потяг)\n' +
              'get over (illness)  — оговтатися від (хвороби, шоку)\n' +
              'get by              — перебиватися, виживати\n' +
              'get away            — втекти; вирватися (на вихідні)\n' +
              'get along (with sb) — ладити з кимось (= get on with)\n' +
              'get up              — вставати з ліжка\n' +
              'get back            — повертатися; отримати назад\n' +
              'get into (trouble)  — потрапити (у халепу)\n' +
              'get rid of          — позбутися\n' +
              'get through (exam)  — впоратись, скласти\n' +
              'get used to + Ving  — звикати до\n' +
              'get out of          — уникнути; вибратися з\n' +
              'get round to + Ving — нарешті взятися за\n' +
              'get across (idea)   — донести (ідею)',
            example: '"I can\'t get over how rude he was." (Не можу оговтатися від його грубості.)'
          },
          {
            name: 'TAKE — діяти, переймати, забирати',
            def: '~12 ключових сполучень.',
            asciiInline:
              'take off       — 1) злітати (літак); 2) знімати (одяг)\n' +
              'take up        — 1) починати (хобі); 2) займати (місце, час)\n' +
              'take over      — переймати (компанію, керування)\n' +
              'take after     — бути схожим на (родича)\n' +
              'take in        — 1) обманути; 2) прийняти, поселити\n' +
              'take out       — виймати; запросити (на побачення)\n' +
              'take down      — записувати; знімати/розбирати\n' +
              'take back      — забрати назад (слова, товар)\n' +
              'take on        — брати на себе (відповідальність)\n' +
              'take to + Ving — почати робити (звичку)\n' +
              'take apart     — розібрати (на частини)\n' +
              'take aback     — здивувати/спантеличити',
            example: '"My business has really TAKEN OFF this year." (Бізнес різко пішов угору.) "She TAKES AFTER her mother." (Схожа на маму.)'
          },
          {
            name: 'LOOK — погляд, пошук',
            def: '~10 ключових.',
            asciiInline:
              'look after    — піклуватися про, доглядати\n' +
              'look up        — 1) шукати у словнику; 2) поліпшуватися\n' +
              'look up to     — поважати, бути прикладом\n' +
              'look down on   — зневажати\n' +
              'look forward to + Ving — з нетерпінням чекати\n' +
              'look into      — розслідувати, вивчати (питання)\n' +
              'look out       — бути обережним (= watch out)\n' +
              'look over      — переглянути\n' +
              'look back (on) — згадувати (минуле)\n' +
              'look for       — шукати',
            example: '"I\'m looking forward to seeing you." (gerund після "to"!)',
            note: 'УВАГА: "look forward TO" — то прийменник, не to-infinitive. Після нього → V-ing (looking, seeing).'
          },
          {
            name: 'PUT — класти, ставити',
            def: '~10 ключових.',
            asciiInline:
              'put up with     — терпіти, миритися з\n' +
              'put off         — відкладати; відштовхувати\n' +
              'put on          — 1) надягати; 2) набирати вагу; 3) включити (музику)\n' +
              'put out (fire)  — гасити (вогонь, цигарку)\n' +
              'put down        — 1) опустити; 2) принижувати\n' +
              'put away        — прибрати на місце\n' +
              'put through (call) — з\'єднати (по телефону)\n' +
              'put forward (idea) — пропонувати (ідею)\n' +
              'put together    — скласти, зібрати\n' +
              'put up (guest)  — поселити (гостя на ніч)',
            example: '"I can\'t PUT UP WITH this noise!" (Не можу більше терпіти.)'
          },
          {
            name: 'COME — прибуття, виявлення',
            def: '~10 ключових.',
            asciiInline:
              'come across     — наткнутися (на щось)\n' +
              'come up with    — придумати (ідею, план)\n' +
              'come up         — виникати (тема в розмові)\n' +
              'come back       — повертатися\n' +
              'come down with  — захворіти на (cold, flu)\n' +
              'come round      — 1) приходити в гості; 2) приходити до тями\n' +
              'come about      — статися, виникнути (як це сталося?)\n' +
              'come into (money) — успадкувати, отримати\n' +
              'come off        — 1) відриватися; 2) вдатися (план)\n' +
              'come over       — приходити (до когось додому)',
            example: '"I CAME ACROSS an interesting article yesterday." (Натрапив на цікаву статтю.)'
          },
          {
            name: 'RUN — біг, керування, спливання',
            def: '~7 ключових.',
            asciiInline:
              'run out of      — закінчуватися (бензин, час, ідеї)\n' +
              'run into        — 1) зустріти випадково; 2) врізатися\n' +
              'run away        — втекти\n' +
              'run over        — переїхати (машиною)\n' +
              'run through     — швидко переглянути\n' +
              'run up (bill)   — накопичити (рахунок)\n' +
              'run for (office) — балотуватися',
            example: '"We\'ve RUN OUT OF coffee." (У нас закінчилася кава.)'
          },
          {
            name: 'TURN — поворот, перехід стану',
            def: '~10 ключових.',
            asciiInline:
              'turn on / turn off  — вмикати / вимикати (прилад)\n' +
              'turn up / turn down — додавати / зменшувати (звук); з\'являтися / відмовляти\n' +
              'turn out             — виявитись (it turned out that...)\n' +
              'turn into            — перетворитися на\n' +
              'turn over            — перевернути\n' +
              'turn back            — повернути назад\n' +
              'turn against         — відвернутися від (проти)\n' +
              'turn down (offer)    — відхилити (пропозицію)',
            example: '"It TURNED OUT he was right." (Виявилось, він мав рацію.) "She TURNED DOWN the job offer." (Відхилила пропозицію.)'
          },
          {
            name: 'BRING + інші важливі',
            def: 'Решта корисних phrasal verbs.',
            asciiInline:
              'bring up      — 1) виховувати (дитину); 2) піднімати тему\n' +
              'bring about   — спричиняти, призводити до\n' +
              'bring back    — повертати (емоції, спогади)\n' +
              'bring out     — випускати (продукт)\n' +
              'break down    — зламатися; розплакатися\n' +
              'break up      — розставатися (з партнером)\n' +
              'break out     — спалахувати (війна, пожежа)\n' +
              'break into    — вламуватися (у будинок)\n' +
              'give up       — здаватися; кидати (звичку)\n' +
              'give in       — поступитися\n' +
              'give away     — віддавати безкоштовно; видавати (секрет)\n' +
              'go on         — продовжувати; тривати\n' +
              'go off        — 1) лунати (alarm); 2) псуватися (їжа); 3) вибухати\n' +
              'go through    — переживати (важкий період)\n' +
              'figure out    — зрозуміти, з\'ясувати\n' +
              'find out      — дізнатися\n' +
              'work out      — 1) тренуватися; 2) виходити (план)\n' +
              'set up        — заснувати; налаштувати\n' +
              'sort out      — впорядкувати; розв\'язати (проблему)\n' +
              'carry out     — здійснювати, виконувати\n' +
              'hold on       — почекати; триматися\n' +
              'pick up       — забрати; підхопити (мову)',
            example: '"He was BROUGHT UP in Lviv." (Виховувався у Львові.) "Let me FIGURE OUT what to do." (Розберуся, що робити.)'
          }
        ]
      },

      /* ===== WORD FORMATION ===== */
      {
        type: 'concepts',
        title: '4. Word formation — prefixes і suffixes',
        lead: 'Знаючи 12 префіксів і 15 суфіксів, можна відкрити сотні нових слів. У cloze часто треба ПЕРЕТВОРИТИ дане слово (наприклад, "decide → decision").',
        concepts: [
          {
            name: 'Prefixes (приставки) — змінюють значення',
            def: '12 ключових префіксів. Часто переводять у заперечне значення.',
            asciiInline:
              'un-     possible    → impossible*    (заперечення: НЕ X)\n' +
              '        happy       → unhappy        (*насправді im-/in-)\n' +
              'in-/im- correct     → incorrect      (НЕ; im- перед b/m/p)\n' +
              '        possible    → impossible\n' +
              'dis-    agree       → disagree       (заперечення/протилежне)\n' +
              '        appear      → disappear\n' +
              're-     write       → rewrite        (повторно)\n' +
              '        do          → redo\n' +
              'mis-    understand  → misunderstand  (помилково)\n' +
              '        spell       → misspell\n' +
              'over-   eat         → overeat        (надмірно)\n' +
              '        sleep       → oversleep\n' +
              'under-  estimate    → underestimate  (недостатньо)\n' +
              '        cooked      → undercooked\n' +
              'pre-    historic    → prehistoric    (до)\n' +
              'post-   war         → post-war       (після)\n' +
              'inter-  national    → international  (між)\n' +
              'ex-     husband     → ex-husband     (колишній)\n' +
              'super-  market      → supermarket    (понад/велике)\n' +
              'sub-    way         → subway         (під)',
            note: 'УВАГА: il-/im-/ir- — це варіанти "in-" перед певними літерами (illegal, immoral, irregular).'
          },
          {
            name: 'Suffixes — перетворюють частину мови',
            def: 'Дієслово ↔ іменник ↔ прикметник. Запам\'ятай патерни — і збагачуєш словник у рази.',
            asciiInline:
              'ДІЄСЛОВО → ІМЕННИК\n' +
              '────────────────────────\n' +
              '-tion/-sion: act → action; decide → decision; discuss → discussion\n' +
              '-ment:       develop → development; agree → agreement\n' +
              '-ance/-ence: appear → appearance; differ → difference\n' +
              '-er/-or:     teach → teacher; act → actor\n' +
              '\n' +
              'ПРИКМЕТНИК → ІМЕННИК\n' +
              '────────────────────────\n' +
              '-ness:       happy → happiness; dark → darkness\n' +
              '-ity:        able → ability; possible → possibility\n' +
              '-ism:        real → realism; capital → capitalism\n' +
              '\n' +
              'ІМЕННИК → ПРИКМЕТНИК\n' +
              '────────────────────────\n' +
              '-ous:        danger → dangerous; fame → famous\n' +
              '-ful:        care → careful; help → helpful\n' +
              '-less:       care → careless; help → helpless\n' +
              '-y:          rain → rainy; sun → sunny\n' +
              '-al:         nature → natural; culture → cultural\n' +
              '-ic:         hero → heroic; democrat → democratic\n' +
              '\n' +
              'ДІЄСЛОВО → ПРИКМЕТНИК\n' +
              '────────────────────────\n' +
              '-able/-ible: read → readable; access → accessible\n' +
              '-ive:        act → active; create → creative\n' +
              '-ed/-ing:    interest → interested/interesting',
            note: 'У cloze часто дано базове слово в дужках і просять обрати правильну форму: "His [DECIDE] was final." → decision (ім.).'
          },
          {
            name: 'Найчастіші пари дієслово ↔ іменник',
            def: 'Які треба знати напам\'ять для cloze.',
            asciiInline:
              'Дієслово       → Іменник\n' +
              'analyze         analysis (множ. analyses)\n' +
              'apply           application\n' +
              'choose          choice\n' +
              'conclude        conclusion\n' +
              'consider        consideration\n' +
              'create          creation / creativity\n' +
              'decide          decision\n' +
              'develop         development\n' +
              'discuss         discussion\n' +
              'employ          employment / employee / employer\n' +
              'explain         explanation\n' +
              'imagine         imagination\n' +
              'manage          management\n' +
              'produce         production / product\n' +
              'reduce          reduction\n' +
              'solve           solution\n' +
              'succeed         success\n' +
              'survive         survival\n' +
              'translate       translation'
          }
        ]
      },

      /* ===== COLLOCATIONS ===== */
      {
        type: 'concepts',
        title: '5. Strong collocations — фіксовані сполучення',
        lead: 'Деякі слова "люблять" одне одного: "make a decision" — правильно, "do a decision" — ні. Чисто лексика, треба запам\'ятати.',
        concepts: [
          {
            name: 'MAKE vs DO — головна плутанина',
            def: '<strong>MAKE</strong> — створювати, виробляти результат. <strong>DO</strong> — виконувати дію, обов\'язок (часто рутину).',
            asciiInline:
              'MAKE                          DO\n' +
              '─────────────────────────     ──────────────────────────\n' +
              'make a decision               do homework\n' +
              'make a mistake                do the dishes / laundry\n' +
              'make a noise                  do exercise\n' +
              'make an effort                do business\n' +
              'make progress                 do research\n' +
              'make money                    do a favor\n' +
              'make a difference             do harm / good\n' +
              'make sense                    do your best\n' +
              'make friends                  do nothing\n' +
              'make breakfast/lunch/dinner   do the shopping\n' +
              'make an appointment           do a course\n' +
              'make a plan                   do well / badly',
            note: 'Запам\'ятай: <strong>MAKE</strong> — для створення/прийняття. <strong>DO</strong> — для рутинних дій і загальних занять.'
          },
          {
            name: 'TAKE / HAVE / GET / GIVE — base verbs',
            def: 'Чотири базових дієслова з фіксованими сполученнями.',
            asciiInline:
              'TAKE a photo        TAKE a shower      TAKE a break\n' +
              'TAKE care (of)      TAKE place         TAKE notes\n' +
              'TAKE advantage of   TAKE responsibility TAKE risks\n' +
              '\n' +
              'HAVE breakfast/lunch/dinner    HAVE a shower (BrE)\n' +
              'HAVE a baby                    HAVE fun\n' +
              'HAVE a good time               HAVE a chat\n' +
              'HAVE the right (to do)         HAVE an idea\n' +
              '\n' +
              'GET ready          GET married        GET divorced\n' +
              'GET dressed        GET tired          GET angry\n' +
              'GET lost           GET well           GET worse\n' +
              '\n' +
              'GIVE a speech      GIVE a hand        GIVE advice\n' +
              'GIVE up (smoking)  GIVE permission    GIVE birth (to)'
          },
          {
            name: 'Adjective + Noun (strong collocations)',
            def: 'Прикметники "люблять" певні іменники.',
            asciiInline:
              'heavy rain / traffic / smoker   (НЕ "strong rain")\n' +
              'strong coffee / tea / wind      (НЕ "powerful coffee")\n' +
              'fast food / car / runner        (НЕ "quick food")\n' +
              'high standards / quality / risk\n' +
              'deep sleep / breath / sorrow\n' +
              'bitter cold / disappointment\n' +
              'serious problem / illness / threat\n' +
              'major issue / change / impact\n' +
              'broad range / experience / smile\n' +
              'fierce competition / debate\n' +
              'narrow escape / margin / focus\n' +
              'tight schedule / budget / security'
          },
          {
            name: 'Adverb + Adjective (intensifiers)',
            def: 'Прислівники-підсилювачі мають фіксовані пари.',
            asciiInline:
              'highly likely / qualified / recommended / unlikely\n' +
              'deeply concerned / sorry / regret\n' +
              'utterly impossible / ridiculous\n' +
              'absolutely essential / impossible / right\n' +
              'completely different / wrong / lost\n' +
              'totally unacceptable / new\n' +
              'fully aware / understood\n' +
              'widely known / available / accepted\n' +
              'strongly believe / disagree / recommend\n' +
              'badly damaged / hurt / needed (НЕ "very damaged")',
            note: 'Не плутай з very. "Highly important" — OK; "very important" — теж OK; але "highly + adj" частіше у формальному стилі.'
          }
        ]
      },

      /* ===== HEDGING + DISCOURSE ===== */
      {
        type: 'concepts',
        title: '6. Hedging і Discourse markers — стиль академічного письма',
        lead: 'У академічному/публіцистичному тексті уникають категоричності. Замість "X is true" — "X tends to be true" / "It seems that X". Це і називається hedging.',
        concepts: [
          {
            name: 'Hedging verbs',
            def: 'Дієслова, що пом\'якшують категоричне твердження. Часто у cloze ЄВІ.',
            asciiInline:
              'tend to + V         — мають тенденцію (loosely "часто")\n' +
              'seem to + V         — здаються\n' +
              'appear to + V       — виглядають\n' +
              'suggest (that)      — припускати\n' +
              'indicate (that)     — вказувати\n' +
              'imply (that)        — натякати\n' +
              '\n' +
              'Приклади:\n' +
              '"Studies suggest that..."  (м\'якше за "Studies prove that...")\n' +
              '"This appears to be..."    (м\'якше за "This is...")\n' +
              '"People tend to..."        (м\'якше за "People always...")'
          },
          {
            name: 'Hedging modals і adverbs',
            def: 'May / might / could + adverbs (perhaps, possibly, presumably).',
            asciiInline:
              'may / might / could  — припустимість\n' +
              '"This may be the case"  (а може й ні)\n' +
              '\n' +
              'possibly / perhaps   — можливо\n' +
              'arguably             — спірно/можна аргументувати\n' +
              'presumably           — припустимо (з логіки)\n' +
              'apparently           — очевидно/мабуть (за чутками)\n' +
              'in some cases        — у деяких випадках\n' +
              'to some extent       — до певної міри\n' +
              'in general           — загалом\n' +
              'on the whole         — на загал\n' +
              'by and large         — у цілому'
          },
          {
            name: 'Discourse markers — зв\'язки між реченнями',
            def: 'Дозволяють структурувати текст. Дуже часто у cloze.',
            asciiInline:
              'CONTRAST (контраст):\n' +
              '   however / nevertheless / on the other hand / in contrast / yet\n' +
              '\n' +
              'ADDITION (додавання):\n' +
              '   furthermore / moreover / in addition / besides / what\'s more\n' +
              '\n' +
              'RESULT (наслідок):\n' +
              '   therefore / thus / consequently / as a result / hence\n' +
              '\n' +
              'EXAMPLE (приклад):\n' +
              '   for instance / for example / such as / namely\n' +
              '\n' +
              'EMPHASIS (наголос):\n' +
              '   in fact / indeed / actually / above all / particularly\n' +
              '\n' +
              'CLARIFICATION (уточнення):\n' +
              '   in other words / that is to say / to put it differently\n' +
              '\n' +
              'SEQUENCE (послідовність):\n' +
              '   firstly / secondly / finally / lastly / subsequently\n' +
              '\n' +
              'CONCLUSION (висновок):\n' +
              '   in conclusion / to sum up / overall / all in all',
            note: 'Кома після discourse marker на початку речення: "However, the situation is different." (з комою!).'
          },
          {
            name: 'Linkers vs Discourse markers — різниця',
            def: '<strong>Linkers</strong> з\'єднують частини ОДНОГО речення (between clauses): although, because, since, while. <strong>Discourse markers</strong> з\'єднують ОКРЕМІ речення: however, therefore, in fact.',
            example: 'Linker: "Although it was raining, we went out." Discourse marker: "It was raining. However, we went out."',
            note: 'У cloze часто питання типу "Despite the rain, ___ we went out": тут після коми треба незалежне речення → discourse marker (Nevertheless), а не linker (Although).'
          }
        ]
      },

      /* ===== IDIOMS ===== */
      {
        type: 'concepts',
        title: '7. Idioms B2 — найчастіші ідіоми',
        lead: 'Ідіоми зустрічаються рідше за інші теми, але 1-2 у варіанті бувають.',
        concepts: [
          {
            name: '20 ідіом B2 для ЄВІ',
            def: 'Запам\'ятати з прикладами вживання.',
            asciiInline:
              'a piece of cake         — дуже легко\n' +
              'cost an arm and a leg   — коштувати дуже дорого\n' +
              'hit the books           — взятися за навчання\n' +
              'under the weather       — погано почуватись\n' +
              'spill the beans         — видати таємницю\n' +
              'break a leg!            — удачі! (теат.)\n' +
              'once in a blue moon     — дуже рідко\n' +
              'beat around the bush    — ходити навколо да коло\n' +
              'pull someone\'s leg      — жартувати з когось\n' +
              'on cloud nine           — на сьомому небі\n' +
              'in hot water            — в халепі\n' +
              'let the cat out of the bag — розкрити секрет\n' +
              'a blessing in disguise  — нема худа без добра\n' +
              'cut to the chase        — переходити до суті\n' +
              'so far so good          — поки що все добре\n' +
              'no pain, no gain        — без труда нема плода\n' +
              'when pigs fly           — коли рак на горі свисне\n' +
              'kill two birds with one stone — двох зайців одним пострілом\n' +
              'the ball is in your court — твій хід / твоя черга вирішувати\n' +
              'see eye to eye          — мати спільну точку зору'
          }
        ]
      },

      /* ===== MISTAKES ===== */
      {
        type: 'mistakes',
        title: '8. Топ-помилок українців у лексиці',
        mistakes: [
          { wrong: 'I am looking forward to see you.', why: 'Після "look forward TO" — TO це прийменник, не to-infinitive.', correct: 'I am looking forward to SEEING you. (gerund)' },
          { wrong: 'I made my homework.', why: 'Homework — це обов\'язок, рутина → DO.', correct: 'I did my homework.' },
          { wrong: 'Make a photo.', why: 'З "photo" — TAKE.', correct: 'Take a photo.' },
          { wrong: 'Strong rain.', why: 'З rain — heavy.', correct: 'Heavy rain.' },
          { wrong: 'Powerful coffee.', why: 'З coffee — strong.', correct: 'Strong coffee.' },
          { wrong: 'Very damaged.', why: 'З damaged використовуй badly.', correct: 'Badly damaged.' },
          { wrong: 'Look at the dictionary.', why: 'Шукати у словнику = look UP.', correct: 'Look up (a word) in the dictionary.' },
          { wrong: 'I can\'t put up this noise.', why: 'Бракує "with".', correct: 'I can\'t put up WITH this noise.' },
          { wrong: 'Decision was took.', why: 'З decision — make.', correct: 'A decision was made.' },
          { wrong: 'Therefore the situation is different.', why: 'Therefore — discourse marker, виділяється комою.', correct: 'Therefore, the situation is different. (з комою)' }
        ]
      },

      /* ===== REFERENCE ===== */
      {
        type: 'reference',
        title: '9. Шпаргалка — фіксовані сполучення',
        formulas: [
          { name: 'look forward TO', eq: '+ V-ing (НЕ to + inf!)', notes: 'I look forward to seeing you.' },
          { name: 'used to V', eq: 'звичка/стан у минулому', notes: 'I used to smoke.' },
          { name: 'be used to + V-ing', eq: 'звик до', notes: 'I am used to waking up early.' },
          { name: 'get used to + V-ing', eq: 'звикаю до', notes: 'I am getting used to the climate.' },
          { name: 'make decision', eq: 'не "do decision"', notes: 'NOT do a decision' },
          { name: 'do homework', eq: 'не "make homework"', notes: 'NOT make my homework' },
          { name: 'take photo', eq: 'не "make photo"', notes: 'NOT make a photo' },
          { name: 'heavy rain', eq: 'не "strong rain"', notes: '+ heavy traffic / heavy smoker' },
          { name: 'strong coffee', eq: 'не "powerful coffee"', notes: '+ strong wind / strong tea' },
          { name: 'highly recommended', eq: 'формал. підсилювач', notes: '+ highly likely / qualified' }
        ],
        tables: [
          {
            title: 'MAKE vs DO — повний список',
            headers: ['MAKE', 'DO'],
            rows: [
              ['make a decision', 'do homework'],
              ['make a mistake', 'do exercise'],
              ['make money', 'do the dishes'],
              ['make sense', 'do business'],
              ['make friends', 'do research'],
              ['make progress', 'do a favor'],
              ['make breakfast/lunch', 'do nothing'],
              ['make an appointment', 'do well/badly'],
              ['make a plan', 'do your best']
            ]
          },
          {
            title: 'Discourse markers — за функцією',
            headers: ['Функція', 'Маркери', 'Приклад'],
            rows: [
              ['Контраст', 'however, nevertheless, on the other hand, yet', 'It rained. However, we went.'],
              ['Додавання', 'furthermore, moreover, in addition, besides', 'It is cheap. Furthermore, it works.'],
              ['Наслідок', 'therefore, thus, consequently, as a result', 'I was tired. Therefore, I slept.'],
              ['Приклад', 'for instance, for example, such as', 'Sports, such as football, are popular.'],
              ['Висновок', 'in conclusion, to sum up, overall', 'In conclusion, the policy worked.']
            ]
          }
        ]
      },

      /* ===== WORKED EXAMPLES ===== */
      {
        type: 'examples',
        title: '10. Worked examples — лексичні cloze',
        lead: '10 розборів типових лексичних cloze ЄВІ Англ.',
        examples: [
          {
            title: 'Phrasal verb — get on with',
            prompt: 'Choose: "I _____ with my new colleague very well." (A) get on (B) get up (C) get off (D) get over',
            steps: [
              'Контекст: відносини з колегою.',
              'get on (with sb) = ладити з кимось — точне значення.',
              'get up = вставати з ліжка. get off = вийти з транспорту. get over = оговтатися.'
            ],
            answer: '<strong>A — get on</strong>',
            lesson: 'Маркер: контекст про людські стосунки → get on with / get along with.'
          },
          {
            title: 'Look forward to + gerund',
            prompt: 'Choose: "We are looking forward to _____ from you." (A) hear (B) hearing (C) heard (D) to hear',
            steps: [
              'Look forward TO — TO це прийменник, не to-infinitive.',
              'Після прийменника завжди V-ing.',
              'B — hearing.'
            ],
            answer: '<strong>B — hearing</strong>',
            lesson: 'ЗАПАМ\'ЯТАЙ: look forward TO + V-ing. Те саме для be used to / get used to / object to.'
          },
          {
            title: 'Strong collocation — heavy',
            prompt: 'Choose: "The traffic was _____ this morning." (A) strong (B) heavy (C) thick (D) hard',
            steps: [
              'З "traffic" — heavy. Це фіксована collocation.',
              '"Strong traffic" / "thick traffic" / "hard traffic" — НЕ кажуть.'
            ],
            answer: '<strong>B — heavy</strong>',
            lesson: 'Heavy + traffic / rain / smoker / drinker / sleep. Запам\'ятай як цілість.'
          },
          {
            title: 'MAKE vs DO',
            prompt: 'Choose: "He has to _____ a lot of progress before the exam." (A) do (B) make (C) take (D) get',
            steps: [
              'Progress — це результат, досягнення → make.',
              '"Make progress" — фіксована collocation.'
            ],
            answer: '<strong>B — make</strong>',
            lesson: 'Прогрес/гроші/прибуток/рішення/помилка → MAKE. Робота/обов\'язки/рутина → DO.'
          },
          {
            title: 'Word formation — суфікс іменника',
            prompt: 'Choose: "His [DECIDE] surprised everyone." (A) decide (B) decision (C) decisive (D) decisively',
            steps: [
              'Після присвійного "His" і перед дієсловом "surprised" — потрібен ІМЕННИК.',
              'decide → decision (іменник через -sion).'
            ],
            answer: '<strong>B — decision</strong>',
            lesson: 'Декілька дієслів утворюють іменник через -sion: decide→decision, conclude→conclusion, discuss→discussion.'
          },
          {
            title: 'Discourse marker',
            prompt: 'Choose: "The film was long. _____, it was very engaging." (A) However (B) Although (C) Despite (D) Because',
            steps: [
              'Між двома незалежними реченнями — потрібен discourse marker, не linker.',
              'Although і because — linkers (слідують за clause). Despite — preposition (потребує + N/V-ing).',
              'However — discourse marker для контрасту.'
            ],
            answer: '<strong>A — However</strong>',
            lesson: 'Між реченнями (з крапкою) — Discourse marker (However, Therefore). Усередині речення — linker (Although, Because).'
          },
          {
            title: 'Phrasal verb — take after',
            prompt: 'Choose: "She _____ her father — same eyes, same humor." (A) takes after (B) takes off (C) takes over (D) takes in',
            steps: [
              'Контекст: схожість на батька.',
              'take after — бути схожим на родича.',
              'take off — злітати/знімати. take over — переймати. take in — обманути/прийняти.'
            ],
            answer: '<strong>A — takes after</strong>',
            lesson: 'Маркер: контекст про родичів і схожість → take after.'
          },
          {
            title: 'Hedging — tend to',
            prompt: 'Choose: "Older people _____ to prefer classical music." (A) tend (B) trend (C) tendency (D) try',
            steps: [
              'Структура: tend TO + V (інфінітив) — м\'яке узагальнення.',
              'tendency — іменник, не пасує. trend — іменник. try — інше значення.'
            ],
            answer: '<strong>A — tend</strong>',
            lesson: 'Hedging для узагальнень: "X tend(s) to Y" замість категоричного "X always Y".'
          },
          {
            title: 'Word formation — суфікс прикметника',
            prompt: 'Choose: "The accident was [DANGER]." (A) danger (B) dangerous (C) dangerously (D) endanger',
            steps: [
              'Після "was" + опис → потрібен ПРИКМЕТНИК.',
              'danger → dangerous (-ous суфікс).'
            ],
            answer: '<strong>B — dangerous</strong>',
            lesson: 'Іменник + -ous → прикметник: danger→dangerous, fame→famous, mystery→mysterious.'
          },
          {
            title: 'Phrasal verb — put up with',
            prompt: 'Choose: "I refuse to _____ his rude behavior any longer." (A) put up with (B) put off (C) put on (D) put down',
            steps: [
              'Контекст: терпіти негативну поведінку.',
              'put up with = терпіти, миритися з.',
              'Інші значення put off / on / down не пасують до контексту.'
            ],
            answer: '<strong>A — put up with</strong>',
            lesson: '"Put up with" — обов\'язково ВСІ ТРИ слова. "Put up his behavior" — невірно.'
          }
        ]
      },

      /* ===== PRACTICE ===== */
      {
        type: 'practice',
        title: '11. Тренування (15)',
        questions: [
          { difficulty: 'легко', prompt: '"I am looking forward to _____ you." (see / seeing)', answer: '<strong>seeing</strong>', explanation: 'Look forward TO + V-ing.' },
          { difficulty: 'легко', prompt: '"_____ a decision" (do / make)', answer: '<strong>make</strong>', explanation: 'Make a decision.' },
          { difficulty: 'легко', prompt: '"_____ homework" (do / make)', answer: '<strong>do</strong>', explanation: 'Do homework.' },
          { difficulty: 'легко', prompt: '"_____ a photo" (take / make)', answer: '<strong>take</strong>', explanation: 'Take a photo (NOT make).' },
          { difficulty: 'легко', prompt: '"_____ rain expected today." (heavy / strong)', answer: '<strong>heavy</strong>', explanation: 'Heavy rain — фіксована collocation.' },
          { difficulty: 'середньо', prompt: '"He _____ his father — same nose." (looks like / takes after)', answer: '<strong>takes after</strong>', explanation: 'Бути схожим на родича — take after.' },
          { difficulty: 'середньо', prompt: '"I _____ across an interesting article yesterday." (came / went)', answer: '<strong>came</strong>', explanation: 'Come across = натрапити випадково.' },
          { difficulty: 'середньо', prompt: '"We have _____ out of milk." (run / went)', answer: '<strong>run</strong>', explanation: 'Run out of = закінчуватися.' },
          { difficulty: 'середньо', prompt: 'Іменник від "decide": ?', answer: '<strong>decision</strong>', explanation: 'Через суфікс -sion.' },
          { difficulty: 'середньо', prompt: 'Прикметник від "danger": ?', answer: '<strong>dangerous</strong>', explanation: 'Через -ous.' },
          { difficulty: 'середньо', prompt: 'Discourse marker для контрасту між реченнями: "However" чи "Although"?', answer: '<strong>However</strong>', explanation: 'Although — linker, поєднує clause. However — discourse marker, поєднує речення.' },
          { difficulty: 'складно', prompt: '"He couldn\'t _____ with the noise next door." (put / get)', answer: '<strong>put up with</strong>', explanation: 'Put up with = терпіти.' },
          { difficulty: 'складно', prompt: '"The plan _____ off perfectly." (took / went)', answer: '<strong>went</strong>', explanation: 'Go off = вдатися (про план).' },
          { difficulty: 'складно', prompt: 'Hedging: замість "X is true" → "X _____ to be true." (seems / tends)', answer: '<strong>seems</strong> або <strong>tends</strong> (обидва дають hedging)', explanation: 'Seems to / tends to / appears to — типовий hedging.' },
          { difficulty: 'складно', prompt: '"They have _____ on with their work despite difficulties." (gone / kept)', answer: '<strong>gone on</strong> або <strong>kept on</strong>', explanation: 'Go on = продовжувати; keep on = продовжувати робити (= "не припиняти").' }
        ]
      }
    ]
  };
})();
