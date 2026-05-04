/* evi-eng-v1.js — ЄВІ Англійська мова, варіант 1 (30 завдань / max raw 30) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.exams = window.EVI_DATA.exams || {};
  window.EVI_DATA.exams['evi-eng'] = window.EVI_DATA.exams['evi-eng'] || {};
  window.EVI_DATA.exams['evi-eng']['v1'] = {
    id: 'evi-eng-v1',
    blueprintKey: 'evi-eng',
    questions: [

      /* =============================================================
         РОЗДІЛ 1 — Reading: matching headings (6 балів)
         1 завдання, 6 параграфів, 7 заголовків (1 extra)
         ============================================================= */
      {
        id: 'evi-eng-v1-q01',
        type: 'matching',
        section: 'reading-headings',
        instruction:
          'Read the article about Leonardo da Vinci. Match each heading (A–G) with the paragraph (1–6) ' +
          'it best summarises. There is ONE extra heading you do not need to use.',
        leftItems: [
          { id: 'A', text: 'A relentless curiosity that crossed disciplines' },
          { id: 'B', text: 'A modest beginning in a Tuscan village' },
          { id: 'C', text: 'A masterpiece that almost destroyed itself' },
          { id: 'D', text: 'Years spent at a foreign royal court' },
          { id: 'E', text: 'A workshop apprenticeship that shaped a future master' },
          { id: 'F', text: 'Notebooks that remained hidden for centuries' },
          { id: 'G', text: 'Recognition by his contemporaries as the greatest artist' }
        ],
        rightItems: [
          {
            id: '1',
            text:
              'Leonardo was born in 1452 in the small town of Vinci, near Florence. His father was a notary, ' +
              'and his mother, Caterina, came from peasant stock. Records suggest the family lived without ' +
              'great wealth, and the boy spent his earliest years in a rural setting that would later inform ' +
              'his careful drawings of plants, water and the natural landscape.'
          },
          {
            id: '2',
            text:
              'At about the age of fourteen, Leonardo was sent to Florence to train in the studio of Andrea ' +
              'del Verrocchio. There he learned not only painting but also sculpture, metalwork and the ' +
              'preparation of pigments. His teacher, according to one famous story, was so impressed by an ' +
              'angel his pupil added to a joint painting that he resolved never to paint again.'
          },
          {
            id: '3',
            text:
              'What set Leonardo apart from his peers was the breadth of his interests. He filled his sketchbooks ' +
              'with anatomical studies, designs for flying machines, plans for fortifications, observations ' +
              'on the flight of birds and even ideas about how rivers should be diverted. To Leonardo, art ' +
              'and science were never really two separate fields.'
          },
          {
            id: '4',
            text:
              'The Last Supper, painted on the wall of a refectory in Milan in the 1490s, suffered almost from ' +
              'the moment it was finished. Leonardo had used an experimental mixture of oil and tempera on ' +
              'dry plaster instead of the traditional fresco technique. Within twenty years the surface had ' +
              'begun to flake, and by the end of the century the work was already being described as a ruin.'
          },
          {
            id: '5',
            text:
              'In the last three years of his life, Leonardo accepted an invitation from Francis I of France. ' +
              'He travelled with his closest pupils across the Alps and was given the manor of Clos Lucé, ' +
              'near the royal castle of Amboise. The king is said to have visited him often, and according to ' +
              'one legend Leonardo died in the king\'s arms in 1519.'
          },
          {
            id: '6',
            text:
              'After his death, his thousands of pages of personal notes were inherited by his pupil Francesco ' +
              'Melzi, who treated them with great care but never published them. The notebooks were dispersed ' +
              'after Melzi\'s own death and only began to be systematically studied in the late nineteenth ' +
              'century — almost four hundred years after they had been written.'
          }
        ],
        // E (apprenticeship) — extra is G ("Recognition by contemporaries"); not strongly supported in any single paragraph
        correct: { '1': 'B', '2': 'E', '3': 'A', '4': 'C', '5': 'D', '6': 'F' },
        explanationPerPair: {
          '1': 'B — родинні обставини, маленьке місто Vinci, "without great wealth" і "rural setting" описують саме скромний початок у тосканському селищі.',
          '2': 'E — пряма згадка studio of Verrocchio, training, "learned painting, sculpture, metalwork" — це майстерня, де формувався майбутній майстер.',
          '3': 'A — "breadth of his interests", "anatomical studies", "flying machines", "art and science were never two separate fields" — універсальна цікавість, що перетинала дисципліни.',
          '4': 'C — параграф розповідає, як The Last Supper "began to flake" одразу після завершення — шедевр, який сам себе руйнував.',
          '5': 'D — Францію Леонардо прожив останні роки на запрошення Francis I. Це період при іноземному королівському дворі.',
          '6': 'F — нотатки Леонардо були "dispersed", "only began to be systematically studied in the late nineteenth century" — заховані століттями.'
        },
        pointsPerPair: 1,
        errorType: 'inattention',
        lifehack: 'Зайвий заголовок (G "Recognition by contemporaries") виглядає правдоподібно, але прямо в жодному параграфі не описується слава за життя. Якщо твердження не підкріплене параграфом — воно і є extra.'
      },

      /* =============================================================
         РОЗДІЛ 2 — Reading: 1 long text + 5 multiple-choice (5 балів)
         Формат ЄВІ: один зв'язний текст 250-350 слів + 5 запитань.
         Реалізовано через тип "case" з 5 subQuestions (1 бал за subQ).
         ============================================================= */

      {
        id: 'evi-eng-v1-q02',
        type: 'case',
        section: 'reading-mc',
        caseText:
          'Read the article and answer the questions below.\n\n' +
          'How the night sky disappeared from our cities\n\n' +
          'For most of human history the night sky was a familiar companion. Sailors used the stars to find ' +
          'their way across oceans, farmers planned their planting around the phases of the Moon, and ordinary ' +
          'people simply looked up to remind themselves how small they were. Today, however, around eighty per cent ' +
          'of the world\'s population lives under skies polluted by artificial light, and roughly a third of humanity ' +
          'can no longer see the Milky Way at all.\n\n' +
          'The change has not been gradual. Until the late nineteenth century, cities were lit by candles, oil ' +
          'lamps and a small number of gas lights — all far too dim to wash out the stars. The arrival of cheap ' +
          'electric lighting in the 1880s transformed urban life almost overnight: streets became safer, factories ' +
          'kept running after sunset, and shop windows glowed long into the small hours. Few people at the time ' +
          'thought of the trade-off. Why would anyone miss the stars when the lights themselves felt like progress?\n\n' +
          'Astronomers were among the first to complain. By the 1950s, the great observatories built on the edge ' +
          'of cities such as Los Angeles and Athens were already losing their usefulness, and one by one they were ' +
          'moved to the tops of remote mountains. Today, professional telescopes are hidden in deserts in Chile or ' +
          'on volcanic peaks in Hawaii, where the air is dry and the nearest streetlight may be a hundred kilometres ' +
          'away.\n\n' +
          'Recent research suggests that light pollution affects more than astronomy. Sea turtles confused by lit ' +
          'beaches crawl inland instead of out to sea, migrating birds collide with illuminated towers, and even ' +
          'human sleep patterns are disrupted by exposure to bright artificial light at night. Some cities have ' +
          'started to respond. Tucson and Flagstaff in the United States, and several towns in central France, ' +
          'have introduced strict lighting codes that point lamps downward and switch off non-essential lights ' +
          'after midnight. The results are encouraging: residents say the streets feel no less safe, and on a clear ' +
          'night, you can once again make out the Milky Way overhead.',
        subQuestions: [
          {
            prompt: 'According to paragraph 1, the main change in our relationship with the night sky is that:',
            choices: [
              { id: 'A', text: 'people no longer believe astronomy is important' },
              { id: 'B', text: 'most of us cannot see the stars properly any more' },
              { id: 'C', text: 'sailors and farmers have stopped using the Moon' },
              { id: 'D', text: 'humanity has lost interest in the universe' }
            ],
            correct: 'B',
            explanation: 'Параграф 1 каже: "around eighty per cent of the world\'s population lives under skies polluted by artificial light, and a third of humanity can no longer see the Milky Way". Зміна — фізична можливість бачити зорі.',
            distractors: {
              A: { why_wrong: 'Текст не говорить, що люди втратили інтерес до астрономії — лише про неможливість фізично бачити зорі.', errorType: 'inattention' },
              C: { why_wrong: 'Згадка моряків і фермерів — історичний контекст про минуле, не теза про сучасну зміну.', errorType: 'inattention' },
              D: { why_wrong: 'Це додумування — текст про небо, а не про "інтерес до всесвіту" як абстрактну категорію.', errorType: 'logic' }
            },
            errorType: 'inattention',
            lifehack: 'Питання про "the main change" — шукай конкретну ключову фразу, не побічні деталі. У §1 це 80% і Чумацький Шлях.'
          },
          {
            prompt: 'In paragraph 2, the writer suggests that 19th-century city dwellers:',
            choices: [
              { id: 'A', text: 'opposed the introduction of electric lighting' },
              { id: 'B', text: 'did not realise what they were giving up' },
              { id: 'C', text: 'preferred candles to electric bulbs' },
              { id: 'D', text: 'campaigned for darker streets' }
            ],
            correct: 'B',
            explanation: '"Few people at the time thought of the trade-off. Why would anyone miss the stars when the lights themselves felt like progress?" — мешканці не усвідомлювали, що втрачають.',
            distractors: {
              A: { why_wrong: 'Прямо навпаки: електричне освітлення сприймалось як прогрес ("the lights themselves felt like progress").', errorType: 'inattention' },
              C: { why_wrong: 'Свічки і лампи описуються як "far too dim" — не як те, що люди вважали кращим.', errorType: 'inattention' },
              D: { why_wrong: 'Жодних кампаній за темні вулиці в тексті не згадано.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Inferential question ("the writer suggests"): шукай натяк, не пряму цитату. Риторичне питання у тексті — натяк, що мешканці не усвідомлювали втрату.'
          },
          {
            prompt: 'Why have major observatories been moved away from cities?',
            choices: [
              { id: 'A', text: 'to be closer to airports for international researchers' },
              { id: 'B', text: 'because city governments refused to fund them' },
              { id: 'C', text: 'because urban light made them less effective' },
              { id: 'D', text: 'to attract tourists to remote regions' }
            ],
            correct: 'C',
            explanation: '"Were already losing their usefulness, and one by one they were moved to the tops of remote mountains" — причина в тому, що міське світло заважало роботі.',
            distractors: {
              A: { why_wrong: 'Аеропорти в тексті не згадано взагалі — додумування з повсякденного контексту.', errorType: 'inattention' },
              B: { why_wrong: 'Питання фінансування міськими урядами не порушується в тексті.', errorType: 'inattention' },
              D: { why_wrong: 'Туристи не згадані як причина переміщення обсерваторій — це сторонній мотив.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Detail question — шукай конкретну фразу в тексті, що пояснює "чому". Тут — "losing their usefulness".'
          },
          {
            prompt: 'According to the text, light pollution causes problems for:',
            choices: [
              { id: 'A', text: 'astronomers only' },
              { id: 'B', text: 'a wide range of animals and humans' },
              { id: 'C', text: 'only urban populations' },
              { id: 'D', text: 'sea turtles but not other species' }
            ],
            correct: 'B',
            explanation: 'Параграф 4 перелічує: морські черепахи, перелітні птахи, людський сон. Тобто широкий спектр живих істот.',
            distractors: {
              A: { why_wrong: '§4 явно виходить за межі астрономів: "more than astronomy".', errorType: 'inattention' },
              C: { why_wrong: 'Зачеплені і морські черепахи (узбережжя), і перелітні птахи — далеко не лише міські.', errorType: 'inattention' },
              D: { why_wrong: 'Черепахи — лише ОДИН з кількох прикладів. Згадані також птахи і люди.', errorType: 'inattention' }
            },
            errorType: 'logic',
            lifehack: 'Якщо текст перелічує 3+ приклади з різних категорій, правильна відповідь — "wide range" / "many", не "only X".'
          },
          {
            prompt: 'The writer\'s overall attitude towards lighting reform in the last paragraph is:',
            choices: [
              { id: 'A', text: 'sceptical — believes nothing can be done' },
              { id: 'B', text: 'cautiously optimistic — first results are encouraging' },
              { id: 'C', text: 'alarmed — situation is worsening rapidly' },
              { id: 'D', text: 'indifferent — leaves it to local authorities' }
            ],
            correct: 'B',
            explanation: '"The results are encouraging: residents say the streets feel no less safe, and... you can once again make out the Milky Way" — обережний оптимізм з конкретними прикладами успіху.',
            distractors: {
              A: { why_wrong: 'Текст наводить успішні приклади (Tucson, Flagstaff, France) — це не скептицизм.', errorType: 'inattention' },
              C: { why_wrong: 'Останній параграф навпаки констатує покращення в містах, не погіршення.', errorType: 'inattention' },
              D: { why_wrong: 'Автор активно описує реформу і її користь — не байдуже.', errorType: 'inattention' }
            },
            errorType: 'concept',
            lifehack: 'Tone-question: шукай оцінні слова. "Encouraging" + "once again" = позитивний обережний тон (не "completely solved", а "encouraging").'
          }
        ]
      },


      /* =============================================================
         РОЗДІЛ 3 — Use of English: cloze (19 балів)
         2 тексти: 10 пропусків + 9 пропусків
         ============================================================= */

      {
        id: 'evi-eng-v1-q03',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'Climate change {{1}} a serious threat to global food security. Recent studies {{2}} that average ' +
          'global temperatures have risen by approximately 1.1°C since pre-industrial times. If current trends ' +
          '{{3}}, scientists warn that we {{4}} see far more extreme weather events in the coming decades. ' +
          'Farmers in several regions have already noticed that traditional planting calendars no {{5}} ' +
          'reliable. {{6}} the impact may seem distant to people in cities, the consequences for harvest ' +
          'sizes and food prices are already visible. International organisations are calling for urgent ' +
          'action {{7}} both governments and the private sector. Ordinary consumers, {{8}}, also have a part ' +
          'to play: reducing food waste at home, eating fewer animal products and supporting local farms ' +
          'are small but meaningful contributions. The challenge is enormous, {{9}} also more solvable ' +
          'than fatalistic headlines often suggest, {{10}} effective tools and policies already exist.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'pose' },
              { id: 'B', text: 'poses' },
              { id: 'C', text: 'posing' },
              { id: 'D', text: 'is posed' }
            ],
            correct: 'B',
            explanation: '"Climate change" — singular noun (uncountable concept). Present Simple для загальних фактів → poses.',
            distractors: {
              A: { why_wrong: '"pose" — для plural підмета (they pose). Climate change — singular.', errorType: 'inattention' },
              C: { why_wrong: '"posing" — Participle, без be не утворює присудка.', errorType: 'concept' },
              D: { why_wrong: '"is posed" — passive, але загроза не "представлена" кимось — це активне твердження.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: '"Climate change", "news", "advice", "information" — всі singular. У 3-й особі однини Present Simple → -s.'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'shows' },
              { id: 'B', text: 'show' },
              { id: 'C', text: 'showing' },
              { id: 'D', text: 'has shown' }
            ],
            correct: 'B',
            explanation: '"Studies" — plural, Present Simple → show без -s.',
            distractors: {
              A: { why_wrong: '"shows" — для singular ("study shows"). Studies — plural.', errorType: 'inattention' },
              C: { why_wrong: '"showing" — Participle, не може бути присудком без be.', errorType: 'concept' },
              D: { why_wrong: '"has shown" — singular, не узгоджується з plural підметом "studies".', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Спершу підмет (singular чи plural) → потім час → потім форма дієслова. Це 80% cloze на дієслова.'
          },
          {
            key: '3',
            choices: [
              { id: 'A', text: 'continue' },
              { id: 'B', text: 'will continue' },
              { id: 'C', text: 'continued' },
              { id: 'D', text: 'would continue' }
            ],
            correct: 'A',
            explanation: 'Conditional Type 1 (real future): "If + Present Simple, will/may + V". У if-clause — Present Simple → continue.',
            distractors: {
              B: { why_wrong: 'НІКОЛИ "will" в if-clause Type 1. Will йде у головній частині.', errorType: 'concept' },
              C: { why_wrong: '"continued" (Past) — для Type 2 (unreal present): "If trends continued, we WOULD see...". Тут Type 1.', errorType: 'concept' },
              D: { why_wrong: '"would" — для Type 2/3, але в головній частині, не в if-clause.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'У Conditional Type 1: if + Present, will/may + V. Головне правило: НІКОЛИ will в if-clause.'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'could' },
              { id: 'B', text: 'should' },
              { id: 'C', text: 'must' },
              { id: 'D', text: 'shall' }
            ],
            correct: 'A',
            explanation: '"Scientists warn that we COULD see..." — модальне дієслово ймовірності. "Could" виражає реальну можливість майбутнього.',
            distractors: {
              B: { why_wrong: '"Should" — порада/обов\'язок ("ми повинні побачити"), не пасує до прогнозу.', errorType: 'concept' },
              C: { why_wrong: '"Must" — упевненість/необхідність, занадто категорично для прогнозу науковців.', errorType: 'concept' },
              D: { why_wrong: '"Shall" — формальний майбутній (I shall) або юридичні зобов\'язання, не для прогнозів.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Модальні: can/could (можливість), should (порада), must (обов\'язок), may/might (припущення). "Warn that we could" — типова конструкція ймовірного майбутнього.'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'longer are' },
              { id: 'B', text: 'longer feel' },
              { id: 'C', text: 'longer seem' },
              { id: 'D', text: 'more reliable' }
            ],
            correct: 'C',
            explanation: '"No longer" — стійка фраза, що означає "більше не". З дієсловом "seem" утворюється "no longer seem reliable" = "більше не здаються надійними". Найприродніший вибір.',
            distractors: {
              A: { why_wrong: '"No longer are reliable" граматично можливо, але з оригіналом "no" перед пропуском утворюється не вся стійка форма.', errorType: 'inattention' },
              B: { why_wrong: '"Feel" з предметом ("calendars feel reliable") — не природно англійською.', errorType: 'concept' },
              D: { why_wrong: '"More reliable" — суперечить контексту (фермери НОТУЮТЬ проблему, тобто менш надійні, не більш).', errorType: 'logic' }
            },
            errorType: 'concept',
            lifehack: '"No longer" + дієслово стану (be, seem, feel, look) + прикметник — стійка структура.'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'Although' },
              { id: 'B', text: 'Because' },
              { id: 'C', text: 'Therefore' },
              { id: 'D', text: 'Unless' }
            ],
            correct: 'A',
            explanation: 'Друга частина речення містить контраст ("are already visible" — на противагу "may seem distant"). Сполучник контрасту → Although.',
            distractors: {
              B: { why_wrong: '"Because" — причина, але тут не "наслідки тому що далеко", а "хоч і далеко, наслідки видно".', errorType: 'logic' },
              C: { why_wrong: '"Therefore" — наслідок, але це сполучник, який з\'єднує речення, а не вводить підрядне в одному реченні.', errorType: 'concept' },
              D: { why_wrong: '"Unless" = "якщо не", умовний сенс — не пасує до контрасту.', errorType: 'concept' }
            },
            errorType: 'logic',
            lifehack: 'Linkers: although/though/even though = контраст; because/since = причина; so/therefore = наслідок; unless = "if not".'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'from' },
              { id: 'B', text: 'by' },
              { id: 'C', text: 'with' },
              { id: 'D', text: 'of' }
            ],
            correct: 'A',
            explanation: '"Calling for action FROM both governments and the private sector" — "вимагати дій ВІД когось". Прийменник джерела/походження.',
            distractors: {
              B: { why_wrong: '"By" — виконавець у пасивних конструкціях ("action taken by"); тут активний заклик.', errorType: 'concept' },
              C: { why_wrong: '"With" — спільне виконання, але "calling for action with X" не природно.', errorType: 'concept' },
              D: { why_wrong: '"Of" — "of governments" звучить як визначення приналежності, не отримувача заклику.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Колокація: ask/call/demand FOR + thing, FROM + person/entity. "Action from governments" — стандартне.'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'too' },
              { id: 'B', text: 'either' },
              { id: 'C', text: 'although' },
              { id: 'D', text: 'meanwhile' }
            ],
            correct: 'A',
            explanation: '"Ordinary consumers, TOO, also have a part to play" — "теж". Парне з "also" (підкреслення).',
            distractors: {
              B: { why_wrong: '"Either" — у заперечних реченнях ("not... either"). Тут речення стверджувальне.', errorType: 'concept' },
              C: { why_wrong: '"Although" — сполучник, не вставне слово.', errorType: 'concept' },
              D: { why_wrong: '"Meanwhile" — "тим часом" (паралельно в часі), не "теж".', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Стверджувальне → too/also; заперечне → either/neither. "Ordinary consumers, too" = "споживачі теж".'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'and' },
              { id: 'B', text: 'but' },
              { id: 'C', text: 'or' },
              { id: 'D', text: 'so' }
            ],
            correct: 'B',
            explanation: 'Контраст: "enormous, BUT also more solvable" — велика проблема, АЛЕ розв\'язна. Сполучник протиставлення.',
            distractors: {
              A: { why_wrong: '"And" — звичайне додавання, тут потрібен контраст (велика і розв\'язна — це парадокс, не просто додавання).', errorType: 'logic' },
              C: { why_wrong: '"Or" — альтернатива, не пасує до контрасту.', errorType: 'concept' },
              D: { why_wrong: '"So" — наслідок, але "велика, отже розв\'язна" нелогічно.', errorType: 'logic' }
            },
            errorType: 'logic',
            lifehack: 'Якщо два прикметники здаються протилежними ("enormous" + "solvable"), між ними майже завжди "but" або "yet".'
          },
          {
            key: '10',
            choices: [
              { id: 'A', text: 'because' },
              { id: 'B', text: 'although' },
              { id: 'C', text: 'whether' },
              { id: 'D', text: 'whenever' }
            ],
            correct: 'A',
            explanation: '"More solvable than headlines suggest, BECAUSE effective tools and policies already exist" — пояснює, ЧОМУ проблема розв\'язна.',
            distractors: {
              B: { why_wrong: '"Although" — контраст, але тут підрядне причини, не контрасту.', errorType: 'logic' },
              C: { why_wrong: '"Whether" — "чи" (непрямі питання), не для причини.', errorType: 'concept' },
              D: { why_wrong: '"Whenever" — час, не причина.', errorType: 'concept' }
            },
            errorType: 'logic',
            lifehack: 'Підрядне причини починається з "because/since/as". Якщо в реченні "тому що" — обирай because (нейтральний реєстр).'
          }
        ]
      },

      {
        id: 'evi-eng-v1-q04',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'My grandfather, who {{1}} eighty-two next month, still goes for a walk every day. He insists ' +
          'that he {{2}} feel his age, although the rest of the family certainly notices it. When I was a ' +
          'child, he {{3}} take me fishing on Saturdays, and I remember those mornings as some of the ' +
          'happiest of my early life. He has lived in the {{4}} village for sixty years and knows almost ' +
          'every neighbour by name. Whenever a young family moves in, he is one of the first {{5}} knock ' +
          'on the door with a pot of soup. If I {{6}} half as social as he is, my own life would be much ' +
          'richer. Last week he told me {{7}} he was thinking of writing down his memories of growing up ' +
          'in the village before the war. I {{8}} encouraged him to do so. There are stories of a kind ' +
          'that nobody {{9}} tell once his generation is gone.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'is turning' },
              { id: 'B', text: 'turns' },
              { id: 'C', text: 'turned' },
              { id: 'D', text: 'has turned' }
            ],
            correct: 'A',
            explanation: 'Майбутня запланована подія "next month" → Present Continuous (is turning). Це регулярний use Present Continuous для запланованого майбутнього.',
            distractors: {
              B: { why_wrong: 'Present Simple "turns" — для розкладу/звичок. Особисте "next month" частіше з Present Continuous.', errorType: 'concept' },
              C: { why_wrong: 'Past Simple "turned" — суперечить "next month" (майбутнє).', errorType: 'inattention' },
              D: { why_wrong: 'Present Perfect "has turned" — означало б, що подія вже відбулась, що суперечить "next month".', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: 'Маркер "next month/week/year" + особиста дія = Present Continuous (запланований майбутній).'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'doesn\'t' },
              { id: 'B', text: 'don\'t' },
              { id: 'C', text: 'isn\'t' },
              { id: 'D', text: 'hasn\'t' }
            ],
            correct: 'A',
            explanation: 'Підмет "he" — singular, теперішній час, заперечення → "doesn\'t feel".',
            distractors: {
              B: { why_wrong: '"don\'t" — для I/you/we/they (plural). He → does/doesn\'t.', errorType: 'inattention' },
              C: { why_wrong: '"isn\'t feel" — граматично неправильно. "Feel" — це не Continuous, тут Present Simple.', errorType: 'concept' },
              D: { why_wrong: '"hasn\'t feel" — після hasn\'t/haven\'t йде V3 (felt), не V1.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: '3-я особа однини у заперечення Present Simple: doesn\'t + V (без -s). Він "doesn\'t feel", а не "doesn\'t feels".'
          },
          {
            key: '3',
            choices: [
              { id: 'A', text: 'used to' },
              { id: 'B', text: 'is used to' },
              { id: 'C', text: 'was used to' },
              { id: 'D', text: 'use to' }
            ],
            correct: 'A',
            explanation: '"Used to + V" — повторювана дія в минулому, що зараз НЕ відбувається. "He used to take me fishing" = "він колись возив мене на риболовлю".',
            distractors: {
              B: { why_wrong: '"Is used to + Ving" = "звик до чогось" (стан). Тут — повторювана дія в минулому.', errorType: 'concept' },
              C: { why_wrong: '"Was used to + Ving" — теж означає "був звиклим до", не повторювану дію.', errorType: 'concept' },
              D: { why_wrong: '"Use to" без -d існує лише в питаннях/запереченнях (Did he use to...?). У стверджувальному завжди "used to".', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Розрізняй: "used to + V" (минула звичка) vs "be used to + Ving" (стан звиклості). Підказка: після "I used to" завжди V1.'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'same' },
              { id: 'B', text: 'similar' },
              { id: 'C', text: 'equal' },
              { id: 'D', text: 'identical' }
            ],
            correct: 'A',
            explanation: '"In the SAME village for sixty years" — стандартна колокація з "the same" + іменник.',
            distractors: {
              B: { why_wrong: '"Similar" — подібний, але не "той самий". Дід жив у ОДНОМУ селі, не в "подібному".', errorType: 'concept' },
              C: { why_wrong: '"Equal" — рівний (за кількістю/правом), не "той самий".', errorType: 'concept' },
              D: { why_wrong: '"Identical" — ідентичний, дублікат, для двох об\'єктів. Тут одне село.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"The same" + Noun = "той самий" (один об\'єкт у часі). "Similar" — два об\'єкти, схожі. Не плутай.'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'to' },
              { id: 'B', text: 'who' },
              { id: 'C', text: 'whom' },
              { id: 'D', text: 'that' }
            ],
            correct: 'A',
            explanation: '"One of the first TO knock" — після "the first/last/only" вживається інфінітив з to. Конструкція superlative + to + V.',
            distractors: {
              B: { why_wrong: '"Who" — relative pronoun, але після "the first" канонічна — інфінітивна конструкція.', errorType: 'concept' },
              C: { why_wrong: '"Whom" — об\'єктна форма, ще менш доречно.', errorType: 'concept' },
              D: { why_wrong: '"That" як relative — теж не природно після "one of the first" (неформально, частіше — to + V).', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Після "the first/last/next/only/best" зазвичай йде інфінітив з to: "the first to arrive", "the only one to know".'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'am' },
              { id: 'B', text: 'were' },
              { id: 'C', text: 'was' },
              { id: 'D', text: 'be' }
            ],
            correct: 'B',
            explanation: 'Conditional Type 2 (unreal present): "If I WERE..., I WOULD...". Subjunctive — у всіх особах "were", навіть для I/he/she/it.',
            distractors: {
              A: { why_wrong: '"Am" — звичайний Present Simple, але далі у реченні "would be" — це Type 2, який вимагає were.', errorType: 'concept' },
              C: { why_wrong: 'Розмовно "If I was" зустрічається, але в нейтрально-формальному стилі — "If I were".', errorType: 'concept' },
              D: { why_wrong: '"Be" без допоміжного слова — не присудок.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'У Conditional Type 2 у книжному стилі завжди "were" для всіх осіб. "If I were rich, I would...".'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'that' },
              { id: 'B', text: 'what' },
              { id: 'C', text: 'which' },
              { id: 'D', text: 'who' }
            ],
            correct: 'A',
            explanation: '"He told me THAT he was thinking..." — підрядне з\'ясувальне, вводиться сполучником "that".',
            distractors: {
              B: { why_wrong: '"What" — для непрямого питання ("told me what he was thinking" = "розповів ЩО думає"). Тут — звичайне твердження.', errorType: 'concept' },
              C: { why_wrong: '"Which" — для означальних підрядних після іменників (the book which I read).', errorType: 'concept' },
              D: { why_wrong: '"Who" — для людей у означальних підрядних, не для з\'ясувальних.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Після reporting verbs (said, told, thought) непряма мова з "that": "He said that...", "She thought that...". У розмовному стилі "that" іноді опускається, але формально зберігається.'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'had' },
              { id: 'B', text: 'have' },
              { id: 'C', text: 'will' },
              { id: 'D', text: 'has' }
            ],
            correct: 'B',
            explanation: '"I HAVE encouraged him to do so" — Present Perfect (have + V3). Підмет "I" → have. Дія в минулому, що має наслідки в теперішньому.',
            distractors: {
              A: { why_wrong: '"Had encouraged" — Past Perfect, але контекст не вимагає попереднього минулого (немає іншої події в минулому).', errorType: 'concept' },
              C: { why_wrong: '"Will encouraged" — граматично неправильно (will + V1, не V3).', errorType: 'concept' },
              D: { why_wrong: '"Has" — для he/she/it. Підмет "I" → have.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'I/you/we/they → have; he/she/it → has. Завжди перевір узгодження.'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'else can' },
              { id: 'B', text: 'else will' },
              { id: 'C', text: 'else may' },
              { id: 'D', text: 'else should' }
            ],
            correct: 'A',
            explanation: '"Stories that nobody else CAN tell" — модальне дієслово "can" виражає можливість/здатність. "Ніхто інший НЕ зможе розповісти".',
            distractors: {
              B: { why_wrong: '"Will" — майбутній час, але контекст про здатність ("nobody else CAN tell"), не майбутню дію.', errorType: 'concept' },
              C: { why_wrong: '"May" — припущення/дозвіл, тут потрібна здатність → can.', errorType: 'concept' },
              D: { why_wrong: '"Should" — обов\'язок, не пасує до "ніхто не зможе".', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"Ability/capability to do" → can/be able to. "Permission" → may/can. "Obligation" → must/should/have to.'
          }
        ]
      }

    ]
  };
})();
