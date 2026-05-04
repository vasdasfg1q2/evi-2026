/* evi-eng-v4.js — ЄВІ Англійська, варіант 4 (30 завдань / 30 балів) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.exams = window.EVI_DATA.exams || {};
  window.EVI_DATA.exams['evi-eng'] = window.EVI_DATA.exams['evi-eng'] || {};
  window.EVI_DATA.exams['evi-eng']['v4'] = {
    id: 'evi-eng-v4',
    blueprintKey: 'evi-eng',
    questions: [

      /* ===== Matching ===== */
      {
        id: 'evi-eng-v4-q01',
        type: 'matching',
        section: 'reading-headings',
        instruction:
          'Read the article about the history of the bicycle. Match each heading (A–G) with the paragraph (1–6). One heading is extra.',
        leftItems: [
          { id: 'A', text: 'A clumsy invention with no pedals' },
          { id: 'B', text: 'The arrival of safety and stability' },
          { id: 'C', text: 'A craze that swept across the cities' },
          { id: 'D', text: 'A new freedom for women' },
          { id: 'E', text: 'A return of the bicycle as a green choice' },
          { id: 'F', text: 'Cycling as professional sport' },
          { id: 'G', text: 'A long line of failed designs' }
        ],
        rightItems: [
          {
            id: '1',
            text:
              'The earliest recognisable ancestor of the bicycle was the Laufmaschine, built by the German ' +
              'Karl von Drais in 1817. The rider sat on a wooden frame with two wheels and pushed himself ' +
              'forward with his feet on the ground. There were no pedals, no chain and no brakes — and steering ' +
              'required considerable practice.'
          },
          {
            id: '2',
            text:
              'Several decades later, the high-wheeler — also known as the penny-farthing — became briefly ' +
              'popular. Its enormous front wheel allowed it to cover great distances per pedal stroke, but ' +
              'it was so tall and unstable that falls were frequent and often serious. Riders had to be young, ' +
              'athletic and unafraid of injury.'
          },
          {
            id: '3',
            text:
              'In the 1880s, the so-called safety bicycle introduced the design we still recognise today: ' +
              'two equally sized wheels, a rear chain drive and pneumatic tyres. Suddenly cycling was no longer ' +
              'a daredevil sport but a practical means of transport for almost anyone, regardless of age, gender ' +
              'or fitness level.'
          },
          {
            id: '4',
            text:
              'By the 1890s, the bicycle had become a craze. In Paris, London and New York, broad new asphalt ' +
              'roads filled with cyclists every weekend. Cycling clubs sprang up in the dozens, and dedicated ' +
              'magazines and shops appeared in every major city. For a brief period, the bicycle was the most ' +
              'fashionable possession a young person could have.'
          },
          {
            id: '5',
            text:
              'Susan B. Anthony, the American suffragist, famously declared that the bicycle had done more for ' +
              'the emancipation of women than anything else. Cycling allowed women to travel independently for ' +
              'the first time, away from chaperones and male company. It even led to changes in dress: the ' +
              'corset gave way to looser, more practical garments suitable for activity.'
          },
          {
            id: '6',
            text:
              'After decades of decline as cars came to dominate urban planning, the bicycle is making a quiet ' +
              'return. Cities from Amsterdam to Bogotá are investing in bike lanes, public bike-sharing schemes ' +
              'and cycle-friendly traffic regulations. As governments confront climate change and air quality, ' +
              'the bicycle, once nearly forgotten, has been recast as part of the solution.'
          }
        ],
        correct: { '1': 'A', '2': 'G', '3': 'B', '4': 'C', '5': 'D', '6': 'E' },
        explanationPerPair: {
          '1': 'A — "no pedals, no chain, no brakes" — clumsy invention without pedals.',
          '2': 'G — penny-farthing з падіннями, "had to be young, athletic" — це фактично один з failed designs (бо небезпечний).',
          '3': 'B — "safety bicycle", "two equally sized wheels", "no longer a daredevil" — arrival of safety and stability.',
          '4': 'C — "had become a craze", "broad new asphalt roads filled with cyclists every weekend" — craze sweeping cities.',
          '5': 'D — Susan B. Anthony про emancipation of women — new freedom for women.',
          '6': 'E — "making a quiet return", "investing in bike lanes", "climate change" — green choice.'
        },
        pointsPerPair: 1,
        errorType: 'inattention',
        lifehack: 'Зайвий заголовок (F "Cycling as professional sport") не описаний у жодному параграфі. Спорт — це інший контекст.'
      },

      /* ===== Reading: 1 long text + 5 multiple-choice (5 балів) ===== */
      {
        id: 'evi-eng-v4-q02',
        type: 'case',
        section: 'reading-mc',
        caseText:
          'Read the article and answer the questions below.\n\n' +
          'Tourism by total eclipse\n\n' +
          'Twice a year, somewhere on Earth, the Moon passes directly between the Sun and an observer, plunging ' +
          'a narrow strip of land into a few minutes of complete darkness. For most of human history, total solar ' +
          'eclipses were either ignored or feared. Today they are an industry. Hotels in remote towns sell out ' +
          'two years in advance, airlines schedule special flights along the path of totality, and a small but ' +
          'devoted community of "eclipse chasers" travels between continents to witness as many of these events ' +
          'as possible.\n\n' +
          'The numbers are striking. The eclipse that crossed North America in April 2024 brought an estimated ' +
          'six million visitors to small towns from Texas to Maine, with hotels in some communities charging ten ' +
          'times their normal rates. Local businesses had been preparing for years, holding workshops on how to ' +
          'serve a sudden flood of tourists, ordering souvenir glasses by the container-load, and training staff ' +
          'on what to expect during the brief moments when streetlamps switch on at midday.\n\n' +
          'Eclipse tourism is not entirely a modern phenomenon. As far back as the 1860s, scientists travelled by ' +
          'ship and rail to observe eclipses from the best possible spots — sometimes spending months in transit ' +
          'for two minutes of darkness. Modern tourists carry the same enthusiasm, but they are often less interested ' +
          'in scientific measurement than in the simple emotional experience of seeing the corona, the silvery halo ' +
          'around the Sun that becomes visible only when the disk is fully blocked.\n\n' +
          'Not everyone welcomes the boom. Local infrastructure in small communities — petrol stations, hospitals, ' +
          'mobile networks — often struggles to cope with the sudden surge of population. Some residents complain ' +
          'about traffic and the rising cost of basic goods in the days surrounding an eclipse. And environmentalists ' +
          'point to the carbon footprint of intercontinental travel for an event that lasts only minutes. ' +
          'Nevertheless, with the next major eclipse over Europe scheduled for 2026 and another over Africa in 2027, ' +
          'the global eclipse-chasing economy shows no sign of slowing down.',
        subQuestions: [
          {
            prompt: 'According to paragraph 1, total solar eclipses today are mainly:',
            choices: [
              { id: 'A', text: 'feared by the public, as in earlier centuries' },
              { id: 'B', text: 'ignored by tourists and scientists' },
              { id: 'C', text: 'a major commercial and tourist attraction' },
              { id: 'D', text: 'studied only by professional astronomers' }
            ],
            correct: 'C',
            explanation: '"Today they are an industry. Hotels... sell out two years in advance, airlines schedule special flights..." — затемнення стало туристичним і комерційним явищем.',
            distractors: {
              A: { why_wrong: 'Це описує МИНУЛЕ ("for most of human history"), а не сучасність.', errorType: 'inattention' },
              B: { why_wrong: 'Прямо протилежне: тур-індустрія активно реагує на затемнення.', errorType: 'inattention' },
              D: { why_wrong: 'Текст наголошує на туристах і "eclipse chasers", не лише астрономах.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Шукай слово, що сигналізує перехід від "колись" до "тепер": "today", "in modern times", "currently".'
          },
          {
            prompt: 'In paragraph 2, the writer uses the figure of "six million visitors" to:',
            choices: [
              { id: 'A', text: 'criticise the loss of local culture' },
              { id: 'B', text: 'show the scale of the economic impact' },
              { id: 'C', text: 'argue against eclipse tourism' },
              { id: 'D', text: 'calculate exact tax revenues' }
            ],
            correct: 'B',
            explanation: 'Цифра пов\'язана з готелями (10× ціни), сувенірами, тренінгом персоналу — масштаб економічного впливу. Решта параграфу розкриває економічний контекст.',
            distractors: {
              A: { why_wrong: 'Текст нейтрально описує підготовку міст, не критикує культуру.', errorType: 'inattention' },
              C: { why_wrong: 'Цей параграф описує позитивний вплив (бізнес готується, тренує персонал).', errorType: 'inattention' },
              D: { why_wrong: 'Жодних податкових цифр не наведено — це загальні економічні дані.', errorType: 'inattention' }
            },
            errorType: 'concept',
            lifehack: 'Цифрові факти у текстах зазвичай показують масштаб (scale) або порівняння — не самі по собі важливі.'
          },
          {
            prompt: 'According to paragraph 3, the main difference between modern tourists and 19th-century scientists is that:',
            choices: [
              { id: 'A', text: 'tourists travel less than scientists once did' },
              { id: 'B', text: 'tourists are more interested in emotional experience than in measurement' },
              { id: 'C', text: 'tourists never see the corona' },
              { id: 'D', text: 'scientists in the 1860s used the same equipment as today' }
            ],
            correct: 'B',
            explanation: '"They are often less interested in scientific measurement than in the simple emotional experience of seeing the corona" — головна відмінність: емоційний досвід замість наукової мети.',
            distractors: {
              A: { why_wrong: 'Параграф 3 не порівнює відстані подорожі — лише мотивацію.', errorType: 'inattention' },
              C: { why_wrong: 'Прямо протилежне: туристи їдуть саме щоб БАЧИТИ корону.', errorType: 'inattention' },
              D: { why_wrong: 'Жодних згадок про спорядження немає.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Compare-contrast питання: шукай у тексті "but they are often less... than", "unlike", "while".'
          },
          {
            prompt: 'Which of the following is NOT mentioned as a downside of eclipse tourism?',
            choices: [
              { id: 'A', text: 'pressure on local infrastructure' },
              { id: 'B', text: 'higher prices for basic goods' },
              { id: 'C', text: 'environmental cost of intercontinental travel' },
              { id: 'D', text: 'damage to historical monuments' }
            ],
            correct: 'D',
            explanation: 'Параграф 4 називає інфраструктуру (A), ціни (B), вуглецевий слід (C). Шкоду пам\'яткам не згадано.',
            distractors: {
              A: { why_wrong: '"Local infrastructure... often struggles to cope" — згадано.', errorType: 'inattention' },
              B: { why_wrong: '"Rising cost of basic goods" — згадано.', errorType: 'inattention' },
              C: { why_wrong: '"Carbon footprint of intercontinental travel" — згадано.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Питання "NOT mentioned" — пройдись по 4 опціях, відмічай, які можна знайти в тексті. Решта — відповідь.'
          },
          {
            prompt: 'The writer\'s overall view in the last paragraph is:',
            choices: [
              { id: 'A', text: 'worried — the boom is about to collapse' },
              { id: 'B', text: 'balanced — recognises problems but expects continued growth' },
              { id: 'C', text: 'enthusiastic — eclipse tourism solves all problems' },
              { id: 'D', text: 'angry at intercontinental tourists' }
            ],
            correct: 'B',
            explanation: 'Автор перелічує проблеми (інфраструктура, ціни, вуглецевий слід), але закінчує: "the global eclipse-chasing economy shows no sign of slowing down" — баланс між критикою і прогнозом росту.',
            distractors: {
              A: { why_wrong: 'Прямо протилежне: "shows no sign of slowing down" — індустрія росте, не падає.', errorType: 'inattention' },
              C: { why_wrong: 'Автор сам перелічує проблеми — це не безмежний оптимізм.', errorType: 'inattention' },
              D: { why_wrong: 'Тон спокійно-аналітичний, без емоційного звинувачення.', errorType: 'inattention' }
            },
            errorType: 'concept',
            lifehack: 'Якщо текст подає мінуси + плюси з підсумком "trend continues" — тон збалансований (balanced).'
          }
        ]
      },

      /* ===== Cloze (19 пропусків у 2 текстах) ===== */
      {
        id: 'evi-eng-v4-q03',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'Public libraries in the twenty-first century {{1}} a different role from the one they played a hundred ' +
          'years ago. Although they {{2}} continue to lend books, many now offer free internet access, language ' +
          'courses, children\'s programmes and even three-dimensional printing. {{3}} the digital revolution made ' +
          'libraries obsolete, as some critics predicted? On the contrary — visits to local branches in many ' +
          'European cities {{4}} actually increased over the past five years. Libraries have become important ' +
          'community spaces, particularly for people {{5}} cannot afford private tutoring or quiet places to study. ' +
          'For local authorities, this {{6}} that any decision to close a branch is now politically sensitive. ' +
          'A successful library, librarians say, {{7}} not survive on books alone — it must be a place where ' +
          'people want to spend time. {{8}} the right combination of services, the building can become as ' +
          'central to neighbourhood life {{9}} the school or the church once were. {{10}} this potential is fully ' +
          'realised, libraries will continue to face funding pressure year after year.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'play' },
              { id: 'B', text: 'plays' },
              { id: 'C', text: 'played' },
              { id: 'D', text: 'are played' }
            ],
            correct: 'A',
            explanation: 'Підмет "libraries" (plural) → play. Present Simple для загального стану.',
            distractors: {
              B: { why_wrong: 'plays — для singular.', errorType: 'inattention' },
              C: { why_wrong: 'played — Past, але "in the twenty-first century" — це теперішнє.', errorType: 'inattention' },
              D: { why_wrong: 'are played — passive, але бібліотеки самі грають роль.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: 'Множинний підмет + Present Simple → V (без -s). "Libraries play".'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'still' },
              { id: 'B', text: 'yet' },
              { id: 'C', text: 'already' },
              { id: 'D', text: 'just' }
            ],
            correct: 'A',
            explanation: '"Although they STILL continue to lend books" — "still" перед дієсловом означає "усе ще, як і раніше".',
            distractors: {
              B: { why_wrong: 'yet — у заперечних і питальних ("not yet", "have you yet?").', errorType: 'concept' },
              C: { why_wrong: 'already — "вже" (про щось виконане раніше очікуваного), не "як і раніше".', errorType: 'concept' },
              D: { why_wrong: 'just — "щойно", не пасує до тривалої дії.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Still — "усе ще, продовжує". Yet — "вже" у запереченнях/питаннях. Already — "вже" у стверджувальних.'
          },
          {
            key: '3',
            choices: [
              { id: 'A', text: 'Has' },
              { id: 'B', text: 'Have' },
              { id: 'C', text: 'Did' },
              { id: 'D', text: 'Does' }
            ],
            correct: 'A',
            explanation: '"Has the digital revolution made…" — Present Perfect, інверсія для питання. Підмет "revolution" — singular → has.',
            distractors: {
              B: { why_wrong: 'have — для plural; revolution — singular.', errorType: 'inattention' },
              C: { why_wrong: 'Did + V (інфінітив без to). "Did the revolution MADE" — невірно (V3 після did не вживається).', errorType: 'concept' },
              D: { why_wrong: 'Does + V. "Does the revolution MADE" — теж граматично хибно.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Питання у Present Perfect: Has/Have + subject + V3. "Has the revolution made?".'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'have' },
              { id: 'B', text: 'has' },
              { id: 'C', text: 'is' },
              { id: 'D', text: 'are' }
            ],
            correct: 'A',
            explanation: 'Підмет "visits" (plural) → have. Present Perfect: "have actually increased".',
            distractors: {
              B: { why_wrong: 'has — для singular.', errorType: 'inattention' },
              C: { why_wrong: 'is — present, не утворює Perfect.', errorType: 'concept' },
              D: { why_wrong: 'are — present, але "increased" вимагає have/has.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: 'Plural + Perfect → have + V3. "Visits have increased".'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'who' },
              { id: 'B', text: 'whose' },
              { id: 'C', text: 'which' },
              { id: 'D', text: 'where' }
            ],
            correct: 'A',
            explanation: '"People WHO cannot afford" — означальне підрядне для людей, who — суб\'єктна форма (people = підмет наступного речення).',
            distractors: {
              B: { why_wrong: 'whose — присвійне ("people whose books"). Тут не приналежність.', errorType: 'concept' },
              C: { why_wrong: 'which — для предметів, не людей.', errorType: 'concept' },
              D: { why_wrong: 'where — для місця.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'People → who/that. Things → which/that. Place → where. Time → when. Reason → why.'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'means' },
              { id: 'B', text: 'mean' },
              { id: 'C', text: 'meaning' },
              { id: 'D', text: 'meant' }
            ],
            correct: 'A',
            explanation: 'Підмет "this" (singular) + Present Simple → means.',
            distractors: {
              B: { why_wrong: 'mean — для I/you/we/they; this → singular.', errorType: 'inattention' },
              C: { why_wrong: 'meaning — Participle, не присудок без be.', errorType: 'concept' },
              D: { why_wrong: 'meant — Past; контекст про загальне твердження теперішнього.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'this/that/it → singular → -s у Present Simple.'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'cannot' },
              { id: 'B', text: 'must not' },
              { id: 'C', text: 'should not' },
              { id: 'D', text: 'will not' }
            ],
            correct: 'A',
            explanation: '"A library CANNOT survive on books alone" — модальне дієслово неможливості. "Не може виживати лише на книжках".',
            distractors: {
              B: { why_wrong: 'must not = заборона, тут не заборона, а неможливість.', errorType: 'concept' },
              C: { why_wrong: 'should not = не варто, але контекст про факт неможливості.', errorType: 'concept' },
              D: { why_wrong: 'will not = майбутнє заперечення; контекст про загальне правило.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Cannot = неможливість/відсутність здатності. Must not = заборона. Should not = непорада.'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'With' },
              { id: 'B', text: 'For' },
              { id: 'C', text: 'About' },
              { id: 'D', text: 'In' }
            ],
            correct: 'A',
            explanation: '"With the right combination of services" = "за наявності правильної комбінації", "з правильним поєднанням".',
            distractors: {
              B: { why_wrong: 'For + іменник = "для (чого/кого)" — інше значення.', errorType: 'concept' },
              C: { why_wrong: 'About — "про", не пасує.', errorType: 'concept' },
              D: { why_wrong: 'In — "у" — не пасує до сенсу "за наявності".', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"With + noun" на початку речення = "за наявності, з [умова]". Стандартна конструкція.'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'as' },
              { id: 'B', text: 'than' },
              { id: 'C', text: 'like' },
              { id: 'D', text: 'how' }
            ],
            correct: 'A',
            explanation: '"As central to neighbourhood life AS the school" — конструкція рівності "as X as Y" (так само X, як і Y).',
            distractors: {
              B: { why_wrong: 'than — для компаратива ("more central than"), але тут "as central as".', errorType: 'concept' },
              C: { why_wrong: 'like — порівняння ("like a school"), але тут стандартна "as…as".', errorType: 'concept' },
              D: { why_wrong: 'how — питальне.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Конструкція рівності: as + adj + as. "As tall as me", "as central as the school".'
          },
          {
            key: '10',
            choices: [
              { id: 'A', text: 'Unless' },
              { id: 'B', text: 'Although' },
              { id: 'C', text: 'Because' },
              { id: 'D', text: 'When' }
            ],
            correct: 'A',
            explanation: '"UNLESS this potential is fully realised, libraries will continue to face funding pressure" = "якщо НЕ реалізується, проблема триватиме". Unless = "if not".',
            distractors: {
              B: { why_wrong: 'Although — контраст. "Хоча реалізується — все одно проблема" — нелогічно.', errorType: 'logic' },
              C: { why_wrong: 'Because — причина. "Тому що реалізується — буде проблема" — нелогічно.', errorType: 'logic' },
              D: { why_wrong: 'When — час. "Коли реалізується — буде проблема" — теж нелогічно.', errorType: 'logic' }
            },
            errorType: 'logic',
            lifehack: 'Unless = if not. "Unless he comes, we leave" = "If he doesn\'t come, we leave".'
          }
        ]
      },

      {
        id: 'evi-eng-v4-q04',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'I have a friend {{1}} owns a small bookshop in our town. The store is barely larger than a living ' +
          'room, but its shelves {{2}} crammed with carefully chosen books — many of them old or unusual. ' +
          'When I {{3}} her last week, she told me {{4}} her landlord was planning to raise the rent ' +
          'by forty percent. Without enough customers willing to {{5}} more for books than they pay online, ' +
          'she will have no choice but to close. {{6}} I were a wealthier person, I would simply pay the ' +
          'difference myself. As things {{7}}, all I can do is encourage friends to visit, buy gifts there ' +
          'and write about the shop on social media. Independent bookshops are an essential part of any city, ' +
          '{{8}} we forget how easily they can disappear. Convenience and price are powerful, but they {{9}} ' +
          'always be balanced against the quieter joys of browsing real shelves and chatting with someone who ' +
          'truly loves what she sells.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'who' },
              { id: 'B', text: 'whose' },
              { id: 'C', text: 'which' },
              { id: 'D', text: 'whom' }
            ],
            correct: 'A',
            explanation: '"Friend WHO owns" — означальне для людей, суб\'єктна форма (friend = підмет owns).',
            distractors: {
              B: { why_wrong: 'whose — присвійне.', errorType: 'concept' },
              C: { why_wrong: 'which — для предметів.', errorType: 'concept' },
              D: { why_wrong: 'whom — об\'єктна форма ("friend whom I met"); тут підмет.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Friend who [verb] (subject). Friend whom I [verb] (object).'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'are' },
              { id: 'B', text: 'is' },
              { id: 'C', text: 'were' },
              { id: 'D', text: 'be' }
            ],
            correct: 'A',
            explanation: '"Shelves" (plural) + present passive → are crammed.',
            distractors: {
              B: { why_wrong: 'is — singular.', errorType: 'inattention' },
              C: { why_wrong: 'were — Past, контекст теперішнього.', errorType: 'inattention' },
              D: { why_wrong: 'be — інфінітив, не утворює passive.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: 'Plural subject + passive → are + V3.'
          },
          {
            key: '3',
            choices: [
              { id: 'A', text: 'visited' },
              { id: 'B', text: 'visit' },
              { id: 'C', text: 'have visited' },
              { id: 'D', text: 'was visiting' }
            ],
            correct: 'A',
            explanation: '"When I visited her LAST WEEK" — Past Simple для конкретного моменту в минулому.',
            distractors: {
              B: { why_wrong: 'visit — Present, "last week" вимагає Past.', errorType: 'inattention' },
              C: { why_wrong: 'have visited — Present Perfect не вживається з "last week" (точна минула дата).', errorType: 'concept' },
              D: { why_wrong: 'was visiting — Continuous підкреслює тривалість, тут просто факт.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: 'Точний момент у минулому ("last week", "yesterday", "in 2020") → Past Simple.'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'that' },
              { id: 'B', text: 'what' },
              { id: 'C', text: 'about' },
              { id: 'D', text: 'how' }
            ],
            correct: 'A',
            explanation: '"Told me THAT…" — reporting verb + that + clause.',
            distractors: {
              B: { why_wrong: 'what — для непрямого питання.', errorType: 'concept' },
              C: { why_wrong: 'about — після "told me about" іде іменник, не підрядне.', errorType: 'concept' },
              D: { why_wrong: 'how — для способу/міри.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Tell + me + that + clause. "She told me that she was tired".'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'pay' },
              { id: 'B', text: 'paying' },
              { id: 'C', text: 'paid' },
              { id: 'D', text: 'to pay' }
            ],
            correct: 'A',
            explanation: '"Willing to PAY" — після "willing" іде інфінітив з to. "To pay" — стандартна форма.',
            distractors: {
              B: { why_wrong: 'paying — gerund, але після "willing to" — інфінітив.', errorType: 'concept' },
              C: { why_wrong: 'paid — V3, не пасує.', errorType: 'concept' },
              D: { why_wrong: '"to to pay" — подвійне to. Тут уже є to, тому просто "pay".', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Be willing TO + V (infinitive). "Willing to help", "willing to pay".'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'If' },
              { id: 'B', text: 'When' },
              { id: 'C', text: 'Although' },
              { id: 'D', text: 'Unless' }
            ],
            correct: 'A',
            explanation: 'Conditional Type 2: "IF I were a wealthier person, I would pay the difference". Subjunctive "were" + would.',
            distractors: {
              B: { why_wrong: 'When — час, тут гіпотетика.', errorType: 'concept' },
              C: { why_wrong: 'Although — контраст, тут гіпотетика з would.', errorType: 'concept' },
              D: { why_wrong: 'Unless = if not, але контекст позитивної гіпотетики.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Type 2: If + were + would + V. Гіпотетичне теперішнє/майбутнє.'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'are' },
              { id: 'B', text: 'is' },
              { id: 'C', text: 'were' },
              { id: 'D', text: 'be' }
            ],
            correct: 'A',
            explanation: '"As things ARE" — фіксована фраза "за теперішнього стану речей". Present, plural підмет "things".',
            distractors: {
              B: { why_wrong: 'is — singular.', errorType: 'inattention' },
              C: { why_wrong: 'were — Past, але "as things ARE" — стійка present-фраза.', errorType: 'concept' },
              D: { why_wrong: 'be — інфінітив, не присудок.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"As things are" / "as things stand" — стійкі фрази у present, означають "за теперішнього стану".'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'something' },
              { id: 'B', text: 'a thing' },
              { id: 'C', text: 'an idea' },
              { id: 'D', text: 'a story' }
            ],
            correct: 'A',
            explanation: '"Bookshops are essential, SOMETHING we forget" — невизначений займенник, що приєднує означальне підрядне.',
            distractors: {
              B: { why_wrong: '"a thing we forget" — теж можливо, але "something" звичайніше і ідіоматичніше.', errorType: 'concept' },
              C: { why_wrong: '"an idea we forget" — звужує до "ідеї", але контекст ширший (факт).', errorType: 'concept' },
              D: { why_wrong: '"a story" — про конкретну історію, не загальний факт.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"Something we forget" / "something we miss" — стійка ідіома.'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'must' },
              { id: 'B', text: 'can' },
              { id: 'C', text: 'will' },
              { id: 'D', text: 'might' }
            ],
            correct: 'A',
            explanation: '"They MUST always be balanced" — модальне обов\'язковості. "Завжди мають бути збалансовані".',
            distractors: {
              B: { why_wrong: 'can — можливість, не обов\'язок.', errorType: 'concept' },
              C: { why_wrong: 'will — майбутнє, не загальне правило.', errorType: 'concept' },
              D: { why_wrong: 'might — слабка ймовірність, не обов\'язок.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Must = strong obligation. Should = recommendation. Can = ability/possibility.'
          }
        ]
      }

    ]
  };
})();
