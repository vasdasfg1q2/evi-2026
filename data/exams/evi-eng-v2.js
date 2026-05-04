/* evi-eng-v2.js — ЄВІ Англійська, варіант 2 (30 завдань / 30 балів) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.exams = window.EVI_DATA.exams || {};
  window.EVI_DATA.exams['evi-eng'] = window.EVI_DATA.exams['evi-eng'] || {};
  window.EVI_DATA.exams['evi-eng']['v2'] = {
    id: 'evi-eng-v2',
    blueprintKey: 'evi-eng',
    questions: [

      /* ============ Reading: matching (1 завд., 6 пар, 6 балів) ============ */
      {
        id: 'evi-eng-v2-q01',
        type: 'matching',
        section: 'reading-headings',
        instruction:
          'Read the article about Marie Curie. Match each heading (A–G) with the paragraph (1–6) it best summarises. ' +
          'There is ONE extra heading you do not need.',
        leftItems: [
          { id: 'A', text: 'A scholarship that opened the door to Paris' },
          { id: 'B', text: 'A small laboratory in difficult conditions' },
          { id: 'C', text: 'Discovering an entirely new chemical element' },
          { id: 'D', text: 'Recognition with a unique double honour' },
          { id: 'E', text: 'A childhood under foreign rule' },
          { id: 'F', text: 'A wartime mission far from the laboratory' },
          { id: 'G', text: 'A growing tradition of female scientists' }
        ],
        rightItems: [
          {
            id: '1',
            text:
              'Maria Skłodowska was born in Warsaw in 1867, at a time when Poland did not exist as an independent ' +
              'state. The Russian Empire controlled the region, and Polish-language education was officially ' +
              'restricted. Her father, a teacher of mathematics and physics, secretly tutored his children at home, ' +
              'cultivating in young Maria a fascination with science that would never leave her.'
          },
          {
            id: '2',
            text:
              'After working for several years as a private tutor in Warsaw to save money, Maria finally ' +
              'travelled to Paris in 1891 thanks to her sister Bronisława, who was already studying medicine ' +
              'there. Maria enrolled at the Sorbonne to study physics. Living on bread, butter and tea, she ' +
              'graduated first in her class within three years.'
          },
          {
            id: '3',
            text:
              'Marie and her husband Pierre carried out their early research in a converted shed near the ' +
              'School of Industrial Physics. The roof leaked, the heating barely worked and chemical fumes ' +
              'often filled the room. Yet it was here, after years of laboriously processing pitchblende, that ' +
              'they isolated the new element they would name polonium, after Marie\'s homeland.'
          },
          {
            id: '4',
            text:
              'A few months later, the Curies announced the discovery of a second element, far more radioactive ' +
              'than uranium. They called it radium. The name itself comes from the Latin radius, meaning ray, ' +
              'because the substance emitted intense and previously unknown rays that could pass through almost ' +
              'any material.'
          },
          {
            id: '5',
            text:
              'In 1903 Marie became the first woman to receive a Nobel Prize, sharing the physics award with ' +
              'her husband and Henri Becquerel. Eight years later, she was awarded a second Nobel Prize, this ' +
              'time in chemistry, for her work on radium and polonium. To this day she remains the only person ' +
              'to have won Nobel Prizes in two different sciences.'
          },
          {
            id: '6',
            text:
              'During the First World War, Marie left her laboratory in Paris and devoted herself to a ' +
              'practical mission. She helped equip mobile X-ray units which were driven directly to the front ' +
              'lines so that surgeons could locate bullets and shrapnel inside wounded soldiers. She personally ' +
              'trained over a hundred women to operate the machines.'
          }
        ],
        correct: { '1': 'E', '2': 'A', '3': 'B', '4': 'C', '5': 'D', '6': 'F' },
        explanationPerPair: {
          '1': 'E — "Poland did not exist", "Russian Empire controlled" — це і є childhood under foreign rule.',
          '2': 'A — Маrія їде в Париж, "thanks to her sister", "enrolled at the Sorbonne" — нагода/підтримка, що відкрила двері.',
          '3': 'B — "converted shed", "roof leaked", "fumes filled the room" — small laboratory in difficult conditions.',
          '4': 'C — відкриття радію як нового елемента ("the discovery of a second element... they called it radium").',
          '5': 'D — два Нобелі = unique double honour ("only person to have won... in two different sciences").',
          '6': 'F — Перша світова, рентгенівські фургони на фронт = wartime mission far from the laboratory.'
        },
        pointsPerPair: 1,
        errorType: 'inattention',
        lifehack: 'Зайвий заголовок (G "tradition of female scientists") звучить переконливо, але прямо не описаний у жодному параграфі. Marie сама була піонеркою, не "продовжувачкою традиції".'
      },

      /* ============ Reading: 1 long text + 5 multiple-choice (5 балів) ============ */

      {
        id: 'evi-eng-v2-q02',
        type: 'case',
        section: 'reading-mc',
        caseText:
          'Read the article and answer the questions below.\n\n' +
          'Why vinyl records refuse to die\n\n' +
          'In 2007, when Steve Jobs introduced the iPhone, the vinyl record industry was almost forgotten. ' +
          'Compact discs were cheaper to produce, easier to store, and digital downloads promised to make ' +
          'physical media unnecessary altogether. Most of the world\'s record-pressing factories had closed by ' +
          'the early 2000s, and the few that survived served only collectors and a small number of older listeners. ' +
          'Then something unexpected happened.\n\n' +
          'Sales of vinyl records in the United States rose for fifteen years in a row, from a low point in 2007 ' +
          'to a level last seen in the 1980s. By 2022 vinyl was outselling CDs in revenue terms — a fact that would ' +
          'have astonished industry analysts only twenty years earlier. The pattern is similar in Britain, Germany ' +
          'and Japan. Even artists who began their careers entirely in the streaming era now consider it normal to ' +
          'release a vinyl edition alongside their digital tracks.\n\n' +
          'Several factors explain the comeback. Younger listeners, who grew up with playlists chosen by ' +
          'algorithms, increasingly value the deliberate act of picking a record, putting it on a turntable and ' +
          'listening to an album from start to finish. Vinyl also offers something streaming cannot: a physical, ' +
          'collectible object with large cover art and detailed sleeve notes. For many fans, owning a record is ' +
          'closer to owning a book than to subscribing to a service.\n\n' +
          'The revival has not come without difficulties. The factories that once pressed records were never built ' +
          'to handle today\'s volumes. Production lines run at full capacity, and waiting times for new releases can ' +
          'stretch to six months or more. Critics also point out that vinyl is environmentally costly: pressing a ' +
          'record requires both petroleum-based PVC and significant amounts of energy. Whether vinyl will continue ' +
          'to grow, or settle into a stable niche alongside streaming, is still an open question — but few in the ' +
          'industry now expect it to disappear again.',
        subQuestions: [
          {
            prompt: 'According to paragraph 1, by the early 2000s the vinyl industry was:',
            choices: [
              { id: 'A', text: 'flourishing in most countries' },
              { id: 'B', text: 'shrinking sharply but with a few specialised factories left' },
              { id: 'C', text: 'growing among young listeners' },
              { id: 'D', text: 'banned in most western markets' }
            ],
            correct: 'B',
            explanation: '"Most of the world\'s record-pressing factories had closed by the early 2000s, and the few that survived served only collectors and a small number of older listeners." — індустрія різко скоротилась, але деякі заводи вижили.',
            distractors: {
              A: { why_wrong: 'Пряма протилежність: "the vinyl record industry was almost forgotten".', errorType: 'inattention' },
              C: { why_wrong: 'Молоді слухачі повернулися до вінілу пізніше — у часи відродження, не в 2000-ті.', errorType: 'inattention' },
              D: { why_wrong: 'Жодної згадки про заборону немає — лише про ринковий занепад.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Detail-питання: шукай ключову фразу в потрібному параграфі. "Almost forgotten" + "few that survived" = майже зникла, але не повністю.'
          },
          {
            prompt: 'What does the writer mean by saying that vinyl now outsells CDs "in revenue terms"?',
            choices: [
              { id: 'A', text: 'More vinyl records than CDs are being sold' },
              { id: 'B', text: 'Vinyl generates more sales income than CDs, even if not necessarily more units' },
              { id: 'C', text: 'CDs are no longer being produced' },
              { id: 'D', text: 'Streaming services no longer pay for CD distribution' }
            ],
            correct: 'B',
            explanation: '"In revenue terms" означає "за обсягом виручки" — гроші, не обов\'язково кількість одиниць. Винил дорожчий за CD, тому може давати більший дохід при меншій кількості продажів.',
            distractors: {
              A: { why_wrong: 'Не обов\'язково більше одиниць — мова саме про дохід (revenue), а не одиниці (units).', errorType: 'concept' },
              C: { why_wrong: 'Текст не каже, що CD припинили виробництво — лише що вініл їх перевершує за виручкою.', errorType: 'inattention' },
              D: { why_wrong: 'Стримінг-сервіси не пов\'язані з фізичним розповсюдженням CD — це не те, про що йдеться.', errorType: 'inattention' }
            },
            errorType: 'concept',
            lifehack: '"Revenue terms" = у грошовому обчисленні. "Unit terms" = у штучному обчисленні. Це відмінність частий приклад на ЄВІ.'
          },
          {
            prompt: 'According to paragraph 3, younger vinyl buyers are mainly attracted by:',
            choices: [
              { id: 'A', text: 'lower prices than streaming subscriptions' },
              { id: 'B', text: 'a more deliberate, physical experience of music' },
              { id: 'C', text: 'better sound quality verified by scientific studies' },
              { id: 'D', text: 'the absence of any digital alternative' }
            ],
            correct: 'B',
            explanation: '"Younger listeners... value the deliberate act of picking a record, putting it on a turntable and listening to an album from start to finish" + "Vinyl also offers... a physical, collectible object" — свідома, фізична взаємодія з музикою.',
            distractors: {
              A: { why_wrong: 'Текст не порівнює ціни — навпаки, вініл традиційно дорожчий за стрімінг.', errorType: 'inattention' },
              C: { why_wrong: 'Жодних "scientific studies" про звук у тексті немає.', errorType: 'inattention' },
              D: { why_wrong: 'Молоді слухачі ВИРОСЛИ зі стрімінгом — цифрова альтернатива доступна.', errorType: 'logic' }
            },
            errorType: 'inattention',
            lifehack: 'Шукай прямі цитати, які описують МОТИВАЦІЮ. "Value the deliberate act" — мотивація, не ціна.'
          },
          {
            prompt: 'Which is identified as a problem of the vinyl revival?',
            choices: [
              { id: 'A', text: 'declining quality of recording artists' },
              { id: 'B', text: 'long production delays and environmental costs' },
              { id: 'C', text: 'illegal copying of records' },
              { id: 'D', text: 'lack of interest from the music industry' }
            ],
            correct: 'B',
            explanation: '"Production lines run at full capacity, and waiting times for new releases can stretch to six months" + "vinyl is environmentally costly: pressing a record requires both petroleum-based PVC and significant amounts of energy".',
            distractors: {
              A: { why_wrong: 'Якість виконавців у тексті не обговорюється.', errorType: 'inattention' },
              C: { why_wrong: 'Піратство не згадується — текст про виробничі і екологічні труднощі.', errorType: 'inattention' },
              D: { why_wrong: 'Навпаки: "few in the industry now expect it to disappear again" — індустрія зацікавлена.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: '"Problem / difficulty" — шукай у тексті слова "however", "but", "critics point out", "drawback". Тут — "has not come without difficulties".'
          },
          {
            prompt: 'The writer\'s overall view on the future of vinyl is:',
            choices: [
              { id: 'A', text: 'certain it will replace streaming entirely' },
              { id: 'B', text: 'cautious — uncertain whether growth will continue, but unlikely to vanish' },
              { id: 'C', text: 'confident vinyl will collapse within five years' },
              { id: 'D', text: 'completely indifferent to its future' }
            ],
            correct: 'B',
            explanation: '"Whether vinyl will continue to grow, or settle into a stable niche alongside streaming, is still an open question — but few in the industry now expect it to disappear again." — обережний, питання відкрите, але зникнення малоймовірне.',
            distractors: {
              A: { why_wrong: 'Автор НЕ робить таких сильних прогнозів — лише каже про зростання як відкрите питання.', errorType: 'concept' },
              C: { why_wrong: 'Прямо протилежне: "few... expect it to disappear again".', errorType: 'inattention' },
              D: { why_wrong: 'Автор детально аналізує тренд — це не байдужість.', errorType: 'inattention' }
            },
            errorType: 'concept',
            lifehack: 'Tone-question: шукай словосполучення з "but" — це місце, де автор балансує між двома можливостями (часто = "cautious / nuanced view").'
          }
        ]
      },

      /* ============ Use of English: cloze (19 балів) ============ */

      {
        id: 'evi-eng-v2-q03',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'Solar energy {{1}} one of the fastest-growing sources of electricity worldwide. Over the past ten years, ' +
          'the cost of photovoltaic panels {{2}} by roughly six times, making installation affordable even ' +
          'for ordinary households. If government subsidies {{3}} to support the sector, analysts predict that ' +
          'solar could become the dominant source of new generation by 2035. {{4}} the rapid progress, several ' +
          'challenges remain. The intermittency of sunshine means {{5}} batteries or other storage technologies ' +
          'are needed to provide power at night. {{6}}, the manufacture of panels {{7}} significant energy and ' +
          'specific minerals, including lithium and cobalt, the extraction of which has its own environmental ' +
          'cost. Most experts agree, {{8}}, that on balance solar offers a far smaller carbon footprint {{9}} ' +
          'fossil fuels, even when these factors {{10}} taken into account.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'is' },
              { id: 'B', text: 'are' },
              { id: 'C', text: 'be' },
              { id: 'D', text: 'were' }
            ],
            correct: 'A',
            explanation: '"Solar energy" — uncountable, singular → is.',
            distractors: {
              B: { why_wrong: 'are — для plural; energy — uncountable singular.', errorType: 'inattention' },
              C: { why_wrong: 'be — інфінітив, не утворює присудка без модального.', errorType: 'concept' },
              D: { why_wrong: 'were — Past, але контекст описує сучасний стан ("worldwide" + "fastest-growing").', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Energy/water/information/advice — uncountable. Узгоджуй як singular.'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'has fallen' },
              { id: 'B', text: 'fell' },
              { id: 'C', text: 'falls' },
              { id: 'D', text: 'is falling' }
            ],
            correct: 'A',
            explanation: '"Over the past ten years" — Present Perfect (дія від минулого до тепер з результатом). "Has fallen by six times".',
            distractors: {
              B: { why_wrong: 'Past Simple — для завершених дій з конкретним моментом ("in 2010"). "Over the past 10 years" вимагає Present Perfect.', errorType: 'concept' },
              C: { why_wrong: 'Falls — Present Simple, не пасує до тривалого процесу з результатом.', errorType: 'concept' },
              D: { why_wrong: 'Continuous підкреслює ТРИВАЛІСТЬ зараз, але "over the past 10 years" + результат "by six times" вимагає Perfect.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Маркери Present Perfect: "over the past X years", "since", "for", "recently", "already", "yet".'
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
            explanation: 'Conditional Type 1: if + Present, will + V. Тут if-clause → continue (Present Simple).',
            distractors: {
              B: { why_wrong: 'НІКОЛИ will в if-clause Type 1!', errorType: 'concept' },
              C: { why_wrong: 'continued — для Type 2, але головна частина "predict" — це Present.', errorType: 'concept' },
              D: { why_wrong: 'would — для Type 2/3 у головній, не if-clause.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Type 1: if + Present, will/may + V. Перше і головне правило.'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'Despite' },
              { id: 'B', text: 'Although' },
              { id: 'C', text: 'Because' },
              { id: 'D', text: 'Unless' }
            ],
            correct: 'A',
            explanation: '"Despite + noun phrase" = "незважаючи на" (тут "the rapid progress" — іменникова група). "Despite the rapid progress, several challenges remain" — контраст.',
            distractors: {
              B: { why_wrong: 'Although + clause (with subject + verb): "Although progress IS rapid". З іменником — Despite/In spite of.', errorType: 'concept' },
              C: { why_wrong: 'Because — причина, не контраст. "Тому що швидкий прогрес — challenges remain" не логічно.', errorType: 'logic' },
              D: { why_wrong: 'Unless = "якщо не", умовний сенс.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Despite + іменник; Although + ціле речення (підмет + присудок). Це різні частини мови, плутанина — топ-помилка.'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'that' },
              { id: 'B', text: 'what' },
              { id: 'C', text: 'when' },
              { id: 'D', text: 'which' }
            ],
            correct: 'A',
            explanation: '"means THAT" — підрядне з\'ясувальне після reporting verb. "Means that batteries are needed".',
            distractors: {
              B: { why_wrong: 'What — для непрямого питання, не для пояснення.', errorType: 'concept' },
              C: { why_wrong: 'When — час, тут пояснення. "Means when batteries..." — нелогічно.', errorType: 'concept' },
              D: { why_wrong: 'Which — для означальних після іменника, не для з\'ясувальних.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Після say/think/mean/believe/know → that + clause.'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'In addition' },
              { id: 'B', text: 'However' },
              { id: 'C', text: 'Therefore' },
              { id: 'D', text: 'On the contrary' }
            ],
            correct: 'A',
            explanation: 'Перша частина — про intermittency (виклик). Далі ще один виклик — manufacture. Це додавання → "In addition" (також, на додаток).',
            distractors: {
              B: { why_wrong: 'However — контраст. Тут не контраст, а додавання ще одного challenge до попереднього.', errorType: 'logic' },
              C: { why_wrong: 'Therefore — наслідок, не додавання.', errorType: 'logic' },
              D: { why_wrong: 'On the contrary — спростування, тут такого немає.', errorType: 'logic' }
            },
            errorType: 'logic',
            lifehack: 'Linkers додавання: in addition, moreover, furthermore, also. Якщо текст продовжує перелічувати — обирай їх.'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'requires' },
              { id: 'B', text: 'require' },
              { id: 'C', text: 'requiring' },
              { id: 'D', text: 'is required' }
            ],
            correct: 'A',
            explanation: 'Підмет "the manufacture" — singular → requires.',
            distractors: {
              B: { why_wrong: 'Require — для plural; "manufacture" — singular noun.', errorType: 'inattention' },
              C: { why_wrong: 'Requiring — Participle, не присудок без be.', errorType: 'concept' },
              D: { why_wrong: 'Is required — passive ("is required"). Але "manufacture requires energy" — активне.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: '"The manufacture/production/process" — singular noun. Узгоджуй з -s.'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'however' },
              { id: 'B', text: 'therefore' },
              { id: 'C', text: 'moreover' },
              { id: 'D', text: 'finally' }
            ],
            correct: 'A',
            explanation: 'Попереднє речення — про мінуси (intermittency, manufacture). Поточне — "experts agree, HOWEVER, that solar offers smaller footprint" — контраст з мінусами.',
            distractors: {
              B: { why_wrong: 'Therefore — наслідок, не контраст з мінусами.', errorType: 'logic' },
              C: { why_wrong: 'Moreover — додавання ще мінусу, але далі йде позитив.', errorType: 'logic' },
              D: { why_wrong: 'Finally — фінальний пункт, але контекст вимагає протиставлення.', errorType: 'logic' }
            },
            errorType: 'logic',
            lifehack: 'However як вставне слово — між комами. Зміна напрямку аргументації (від мінусів до позитиву).'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'than' },
              { id: 'B', text: 'as' },
              { id: 'C', text: 'from' },
              { id: 'D', text: 'of' }
            ],
            correct: 'A',
            explanation: 'Comparative "smaller carbon footprint THAN fossil fuels" — стандартний компаратив "smaller than".',
            distractors: {
              B: { why_wrong: 'As — для рівності ("as small AS"), але тут компаратив "smaller", не "as small".', errorType: 'concept' },
              C: { why_wrong: 'From — у "different from", але тут "smaller", не "different".', errorType: 'concept' },
              D: { why_wrong: 'Of — для приналежності, не для порівняння.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Comparative + than: "bigger than", "smaller than", "more interesting than".'
          },
          {
            key: '10',
            choices: [
              { id: 'A', text: 'are' },
              { id: 'B', text: 'is' },
              { id: 'C', text: 'were' },
              { id: 'D', text: 'be' }
            ],
            correct: 'A',
            explanation: '"These factors" — plural → are. Passive: "are taken into account".',
            distractors: {
              B: { why_wrong: 'Is — для singular; "factors" — plural.', errorType: 'inattention' },
              C: { why_wrong: 'Were — Past, але загальне твердження → Present.', errorType: 'inattention' },
              D: { why_wrong: 'Be — інфінітив без модального не утворює присудка.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: '"These/those + plural noun" → are/were. "This/that + singular" → is/was.'
          }
        ]
      },

      {
        id: 'evi-eng-v2-q04',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'I {{1}} my old neighbour Mr Petrenko ever since I moved into this building five years ago. He must ' +
          '{{2}} his eighty-fifth birthday by now, but you would never guess his age from his energy. Every ' +
          'morning he takes his small dog for a walk in the park, and on the way back he always stops to ' +
          '{{3}} the pigeons. If I {{4}} his routine, I would probably feel a great deal younger myself. ' +
          'Last week, when I asked him about his secret, he laughed and said that he {{5}} drunk a glass of ' +
          'wine before bed every night for sixty years. {{6}} I am not sure I would recommend that habit, ' +
          'his cheerfulness is undeniable. He is one of those people {{7}} you immediately feel comfortable ' +
          'with, the kind of neighbour you {{8}} call at midnight if your roof started leaking. The world ' +
          'would be a better place if there {{9}} more people like him.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'have known' },
              { id: 'B', text: 'know' },
              { id: 'C', text: 'knew' },
              { id: 'D', text: 'knowing' }
            ],
            correct: 'A',
            explanation: '"Ever since five years ago" — дія від минулого до тепер → Present Perfect ("have known").',
            distractors: {
              B: { why_wrong: 'Know (Present Simple) — без зв\'язку з минулим. Контекст вимагає Perfect.', errorType: 'concept' },
              C: { why_wrong: 'Knew (Past) — закінчена дія в минулому, але "ever since" вимагає сполуки з теперішнім.', errorType: 'concept' },
              D: { why_wrong: 'Knowing — Participle/Gerund, не присудок без be.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Маркери Present Perfect: ever since, for X years, since X. "I have lived here for 5 years".'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'have celebrated' },
              { id: 'B', text: 'celebrate' },
              { id: 'C', text: 'be celebrated' },
              { id: 'D', text: 'celebrating' }
            ],
            correct: 'A',
            explanation: '"Must have + V3" — модальне дієслово припущення про минулу дію ("must have celebrated" = напевно святкував).',
            distractors: {
              B: { why_wrong: 'Must + V (інфінітив) — припущення про теперішнє ("he must be tired"), але тут потрібне минуле.', errorType: 'concept' },
              C: { why_wrong: 'Be celebrated — passive, але "святкувати ДР" — активна дія.', errorType: 'concept' },
              D: { why_wrong: 'Celebrating — Participle, не пасує після must.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Must + have + V3 = припущення про МИНУЛЕ ("he must have left"). Must + V = припущення про ТЕПЕРІШНЄ.'
          },
          {
            key: '3',
            choices: [
              { id: 'A', text: 'feed' },
              { id: 'B', text: 'feeds' },
              { id: 'C', text: 'fed' },
              { id: 'D', text: 'feeding' }
            ],
            correct: 'A',
            explanation: 'Після "stops to + V" — інфінітив без to (вже є to). Тобто "stops to feed".',
            distractors: {
              B: { why_wrong: 'Feeds — після to НІКОЛИ -s. Завжди інфінітив базовий.', errorType: 'concept' },
              C: { why_wrong: 'Fed — Past, не пасує після to.', errorType: 'concept' },
              D: { why_wrong: '"Stop + Ving" і "stop + to + V" — РІЗНІ значення! "Stop feeding" = припинити годувати. "Stop to feed" = зупинитися щоб погодувати. Тут потрібне друге.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Stop + Ving = припинити робити X. Stop + to + V = зупинитися ЩОБ зробити X. Це різні значення!'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'followed' },
              { id: 'B', text: 'follow' },
              { id: 'C', text: 'will follow' },
              { id: 'D', text: 'would follow' }
            ],
            correct: 'A',
            explanation: 'Type 2 conditional: if + Past Simple, would + V. "If I FOLLOWED his routine, I would feel younger".',
            distractors: {
              B: { why_wrong: 'Follow (Present) — для Type 1, але головна частина "would feel" — Type 2.', errorType: 'concept' },
              C: { why_wrong: 'НІКОЛИ will/would в if-clause!', errorType: 'concept' },
              D: { why_wrong: 'Would — у головній частині, не в if-clause.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Якщо в головній частині WOULD → if-clause має Past Simple (Type 2). НІКОЛИ would в if.'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'has' },
              { id: 'B', text: 'have' },
              { id: 'C', text: 'had' },
              { id: 'D', text: 'is' }
            ],
            correct: 'C',
            explanation: 'Reported speech: пряма мова "I HAVE drunk every night for 60 years" → непряма "he HAD drunk every night for 60 years". Past Perfect для повідомленого Perfect.',
            distractors: {
              A: { why_wrong: 'Has — Present Perfect, але після "said" час зсувається в минулий.', errorType: 'concept' },
              B: { why_wrong: 'Have — для I/you/we/they; підмет he → has/had.', errorType: 'inattention' },
              D: { why_wrong: 'Is — не утворює Perfect.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Reported speech: Present Perfect → Past Perfect (had + V3). "He says he HAS done" → "He said he HAD done".'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'Although' },
              { id: 'B', text: 'Because' },
              { id: 'C', text: 'When' },
              { id: 'D', text: 'Unless' }
            ],
            correct: 'A',
            explanation: 'Контраст: "Хоча я не радив би цю звичку, його веселість безперечна". Контрастний linker → Although.',
            distractors: {
              B: { why_wrong: 'Because — причина, не контраст.', errorType: 'logic' },
              C: { why_wrong: 'When — час, не контраст.', errorType: 'concept' },
              D: { why_wrong: 'Unless — "якщо не", умовне.', errorType: 'concept' }
            },
            errorType: 'logic',
            lifehack: 'Although + ціле речення (підмет + присудок). Це сполучник, не прийменник. "Although I am not sure..." ✓'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'whom' },
              { id: 'B', text: 'who' },
              { id: 'C', text: 'which' },
              { id: 'D', text: 'whose' }
            ],
            correct: 'A',
            explanation: '"People [whom] you feel comfortable with" — займенник є додатком до feel comfortable WITH. Whom — об\'єктна форма для людей.',
            distractors: {
              B: { why_wrong: 'Who — суб\'єктна форма ("who said that"). Тут whom — об\'єкт прийменника with.', errorType: 'concept' },
              C: { why_wrong: 'Which — для речей, не людей.', errorType: 'concept' },
              D: { why_wrong: 'Whose — присвійне ("whose book"). Тут не приналежність.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Whom — об\'єкт (after preposition or as object). У сучасній розмовній мові часто заміняють на "who", але формально whom правильніше.'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'could' },
              { id: 'B', text: 'must' },
              { id: 'C', text: 'should' },
              { id: 'D', text: 'shall' }
            ],
            correct: 'A',
            explanation: 'Could — модальне дієслово ймовірності/можливості. "Сусід, якого ти МІГ БИ покликати о півночі" — можливість, гіпотетична.',
            distractors: {
              B: { why_wrong: 'Must — обов\'язково ("повинен покликати"), не пасує до гіпотетичного контексту.', errorType: 'concept' },
              C: { why_wrong: 'Should — порада, не гіпотетична можливість.', errorType: 'concept' },
              D: { why_wrong: 'Shall — формальний майбутній, не для гіпотетики.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Could — гіпотетична можливість, ввічливе припущення. "You could call me anytime" — варіант доступний.'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'were' },
              { id: 'B', text: 'was' },
              { id: 'C', text: 'are' },
              { id: 'D', text: 'is' }
            ],
            correct: 'A',
            explanation: 'Subjunctive у Type 2: "if there WERE more people". "If" + were для всіх осіб (а не was) — у книжному стилі.',
            distractors: {
              B: { why_wrong: 'Was у "if there was" — розмовно, але в нейтрально-формальному стилі — were.', errorType: 'concept' },
              C: { why_wrong: 'Are — Present, але контекст гіпотетичний (Type 2 conditional).', errorType: 'concept' },
              D: { why_wrong: 'Is — singular Present, не пасує.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Subjunctive у Type 2: завжди WERE (навіть для I/he/she/it). "If I WERE you", "If there WERE more time".'
          }
        ]
      }

    ]
  };
})();
