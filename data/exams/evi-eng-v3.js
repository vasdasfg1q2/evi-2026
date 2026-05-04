/* evi-eng-v3.js — ЄВІ Англійська, варіант 3 (30 завдань / 30 балів) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.exams = window.EVI_DATA.exams || {};
  window.EVI_DATA.exams['evi-eng'] = window.EVI_DATA.exams['evi-eng'] || {};
  window.EVI_DATA.exams['evi-eng']['v3'] = {
    id: 'evi-eng-v3',
    blueprintKey: 'evi-eng',
    questions: [

      /* ===== Matching (1 завд. × 6 пар) ===== */
      {
        id: 'evi-eng-v3-q01',
        type: 'matching',
        section: 'reading-headings',
        instruction:
          'Read the article about the history of coffee. Match each heading (A–G) to the paragraph (1–6) ' +
          'it best summarises. There is ONE extra heading.',
        leftItems: [
          { id: 'A', text: 'A surprising legend about goats' },
          { id: 'B', text: 'A drink that fuelled the Enlightenment' },
          { id: 'C', text: 'A long journey from Africa to Europe' },
          { id: 'D', text: 'How a single bean changed an empire' },
          { id: 'E', text: 'Modern producers and global trade' },
          { id: 'F', text: 'Health concerns and shifting research' },
          { id: 'G', text: 'A place where coffee is treated as art' }
        ],
        rightItems: [
          {
            id: '1',
            text:
              'According to a Yemeni story, coffee was discovered around the ninth century by an Ethiopian ' +
              'goat-herder named Kaldi. He noticed that his animals became unusually energetic after eating ' +
              'red berries from a particular shrub. Kaldi tried the berries himself, found that they kept ' +
              'him awake, and the news eventually reached a nearby monastery.'
          },
          {
            id: '2',
            text:
              'From the Ethiopian highlands, the cultivated plant slowly travelled to Yemen and across the ' +
              'Arabian Peninsula. By the sixteenth century, traders had carried it through the Ottoman Empire ' +
              'to Constantinople, and from there merchant ships brought the first beans to Venice and London. ' +
              'Each new city established its own coffee houses within decades.'
          },
          {
            id: '3',
            text:
              'In the cafés of eighteenth-century Paris, philosophers, writers and political reformers met to ' +
              'debate the ideas that would later shape the French Revolution. Unlike taverns, coffee houses ' +
              'kept their patrons clear-headed and talkative. It is no exaggeration to say that the modern ' +
              'public sphere of intellectual exchange was born around small wooden tables and pots of dark coffee.'
          },
          {
            id: '4',
            text:
              'Today, coffee is grown in more than fifty countries along the so-called bean belt — a band ' +
              'around the equator. Brazil produces almost a third of the world\'s supply, with Vietnam, ' +
              'Colombia and Ethiopia following. International trade in unroasted beans is now worth ' +
              'tens of billions of dollars annually.'
          },
          {
            id: '5',
            text:
              'For decades, doctors warned that coffee raised blood pressure and contributed to heart disease. ' +
              'More recent studies, however, suggest that moderate consumption — three to four cups a day for ' +
              'most adults — may actually reduce the risk of certain illnesses, including type 2 diabetes ' +
              'and some forms of liver disease.'
          },
          {
            id: '6',
            text:
              'In a small Tokyo neighbourhood, a single barista may spend twenty minutes preparing one cup, ' +
              'weighing the beans to the gram, controlling the water temperature within a degree, and pouring ' +
              'with the deliberation of a tea ceremony. Some of these establishments are booked weeks in advance.'
          }
        ],
        correct: { '1': 'A', '2': 'C', '3': 'B', '4': 'E', '5': 'F', '6': 'G' },
        explanationPerPair: {
          '1': 'A — легенда про пастуха кіз, ягоди → пробудження. "Surprising legend about goats".',
          '2': 'C — подорож з Ефіопії через Ємен, Стамбул до Венеції — long journey from Africa to Europe.',
          '3': 'B — кафе Просвітництва, "philosophers, writers, political reformers", "shape the French Revolution" — fuelled the Enlightenment.',
          '4': 'E — статистика виробництва (Бразилія, В\'єтнам), "tens of billions" — modern producers and global trade.',
          '5': 'F — дослідження зі здоров\'я, "older warnings vs more recent studies" — health concerns and shifting research.',
          '6': 'G — Tokyo, "twenty minutes preparing one cup", "tea ceremony" — coffee is treated as art.'
        },
        pointsPerPair: 1,
        errorType: 'inattention',
        lifehack: 'Зайвий заголовок (D "single bean changed an empire") звучить переконливо, але прямо в жодному параграфі немає історії "одного зерна, яке змінило імперію".'
      },

      /* ===== Reading: 1 long text + 5 multiple-choice (5 балів) ===== */

      {
        id: 'evi-eng-v3-q02',
        type: 'case',
        section: 'reading-mc',
        caseText:
          'Read the article and answer the questions below.\n\n' +
          'The hidden price of fast fashion\n\n' +
          'Twenty years ago, most major clothing chains released two collections per year — one for spring and ' +
          'summer, and another for autumn and winter. Today, the largest "fast-fashion" brands launch new ' +
          'designs every week, and some online retailers add hundreds of new items every single day. Prices have ' +
          'fallen so quickly that a teenager in Berlin or Kyiv can now afford a t-shirt for less than the cost of ' +
          'a sandwich. The model has expanded the global wardrobe to a level that would have seemed impossible ' +
          'in the 1990s.\n\n' +
          'The change is partly the result of new technology. Computer-aided design lets a sketch made on Monday ' +
          'become a finished prototype by Wednesday, and modern logistics can move a finished garment from a ' +
          'factory in southern Asia to a warehouse in Europe in under three weeks. But the real engine of the ' +
          'system is consumer behaviour: clothes that cost only a few euros are increasingly treated as ' +
          'short-term, almost disposable items, worn five or six times before being thrown away.\n\n' +
          'The environmental cost is now hard to ignore. The fashion industry is responsible for around eight ' +
          'per cent of global carbon emissions and produces vast quantities of textile waste — much of it ending ' +
          'up in landfills in low-income countries. Synthetic fabrics such as polyester release tiny plastic fibres ' +
          'into the water every time they are washed. Some of these fibres reach the ocean, where they enter the ' +
          'food chain and may eventually return to our plates.\n\n' +
          'A growing number of designers, NGOs and even some governments are searching for alternatives. The ' +
          'European Union has proposed rules requiring large clothing brands to take back their own products at ' +
          'end of life and to make garments more durable. Smaller brands experiment with rental schemes, recycled ' +
          'fibres or "buy-one-and-keep-it" lines that openly reject the rapid-collection model. None of these ' +
          'efforts has yet replaced fast fashion at scale, but together they suggest that the way we buy clothes ' +
          'in 2035 may look quite different from today.',
        subQuestions: [
          {
            prompt: 'According to paragraph 1, the most important change in the clothing industry is:',
            choices: [
              { id: 'A', text: 'the introduction of luxury collections in supermarkets' },
              { id: 'B', text: 'a much faster cycle of releasing new designs' },
              { id: 'C', text: 'the disappearance of online shopping' },
              { id: 'D', text: 'the return to handmade clothing' }
            ],
            correct: 'B',
            explanation: 'Параграф 1 порівнює минулі 2 колекції на рік з сучасними "every week" + "hundreds of new items every single day". Темп випуску — головна зміна.',
            distractors: {
              A: { why_wrong: 'Текст не згадує супермаркети — лише швидкість випуску брендів.', errorType: 'inattention' },
              C: { why_wrong: 'Текст ПЕРЕДБАЧАЄ онлайн-ритейл як один з рушіїв швидкої моди — він не зник.', errorType: 'inattention' },
              D: { why_wrong: 'Жодних згадок про повернення до ручної праці.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Шукай у тексті порівняння "before/after" — частий маркер головної зміни. "Twenty years ago... Today..." дає просту картину.'
          },
          {
            prompt: 'In paragraph 2, the writer suggests that consumer behaviour has changed because:',
            choices: [
              { id: 'A', text: 'people now save clothes for many decades' },
              { id: 'B', text: 'low prices encourage treating clothes as disposable items' },
              { id: 'C', text: 'modern fabrics last much longer than older ones' },
              { id: 'D', text: 'shoppers are unwilling to use online stores' }
            ],
            correct: 'B',
            explanation: '"Clothes that cost only a few euros are increasingly treated as short-term, almost disposable items, worn five or six times before being thrown away" — низькі ціни → одноразовість.',
            distractors: {
              A: { why_wrong: 'Прямо протилежне: одяг швидко викидають ("worn five or six times").', errorType: 'inattention' },
              C: { why_wrong: 'Текст не згадує тривалість тканин — лише ставлення до них.', errorType: 'inattention' },
              D: { why_wrong: 'Онлайн ретейл — частина системи, не її ворог.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Connect cause-effect: знайди формулу "X → Y". Тут "only a few euros" → "treated as disposable".'
          },
          {
            prompt: 'According to paragraph 3, microplastic fibres from polyester:',
            choices: [
              { id: 'A', text: 'remain harmless because they are too small' },
              { id: 'B', text: 'are released only during manufacturing, not washing' },
              { id: 'C', text: 'can enter the food chain and reach humans' },
              { id: 'D', text: 'are now banned in the European Union' }
            ],
            correct: 'C',
            explanation: '"Some of these fibres reach the ocean, where they enter the food chain and may eventually return to our plates" — пряма цитата.',
            distractors: {
              A: { why_wrong: 'Параграф 3 саме описує НЕБЕЗПЕКУ цих фрагментів — вони не "harmless".', errorType: 'inattention' },
              B: { why_wrong: 'Прямо протилежне: "every time they are washed" — звільняються при пранні.', errorType: 'inattention' },
              D: { why_wrong: 'EU обговорює загальні правила, а не специфічну заборону мікропластику.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: 'Detail-question: знайди ключове слово ("microplastic" / "fibres") і прочитай саме той абзац навколо.'
          },
          {
            prompt: 'Which is mentioned as an alternative to fast fashion?',
            choices: [
              { id: 'A', text: 'banning all online clothing sales' },
              { id: 'B', text: 'rental schemes and recycled-fibre clothing' },
              { id: 'C', text: 'returning to two collections per year' },
              { id: 'D', text: 'increasing prices to reduce demand' }
            ],
            correct: 'B',
            explanation: '"Smaller brands experiment with rental schemes, recycled fibres or buy-one-and-keep-it lines" — пряма цитата.',
            distractors: {
              A: { why_wrong: 'Жодного закону про заборону онлайн-магазинів не згадано.', errorType: 'inattention' },
              C: { why_wrong: 'Текст не пропонує повернення до 2 колекцій — це опис минулого.', errorType: 'inattention' },
              D: { why_wrong: 'Збільшення цін як стратегія в тексті не пропонується.', errorType: 'inattention' }
            },
            errorType: 'inattention',
            lifehack: '"Alternative": шукай у тексті дієслова "experiment with", "propose", "search for". Часто йде в передостанньому абзаці.'
          },
          {
            prompt: 'The writer\'s overall view in the last paragraph is:',
            choices: [
              { id: 'A', text: 'change is impossible — fast fashion will dominate forever' },
              { id: 'B', text: 'cautiously hopeful that the industry will look different in 10+ years' },
              { id: 'C', text: 'angry at consumers for ignoring the problem' },
              { id: 'D', text: 'satisfied that the problem has already been solved' }
            ],
            correct: 'B',
            explanation: '"None of these efforts has yet replaced fast fashion at scale, but together they suggest that the way we buy clothes in 2035 may look quite different" — обережна надія, прогноз на майбутнє.',
            distractors: {
              A: { why_wrong: 'Текст наводить численні альтернативи (ЄС, бренди, NGO) — не "impossible".', errorType: 'inattention' },
              C: { why_wrong: 'Тон спокійно-аналітичний, немає емоційного звинувачення споживачів.', errorType: 'inattention' },
              D: { why_wrong: 'Прямо навпаки: "none of these efforts has yet replaced fast fashion".', errorType: 'inattention' }
            },
            errorType: 'concept',
            lifehack: 'Якщо текст балансує "не вирішено зараз" + "буде краще згодом" — тон обережно оптимістичний (cautiously hopeful).'
          }
        ]
      },

      /* ===== Cloze (19 пропусків у 2 текстах) ===== */

      {
        id: 'evi-eng-v3-q03',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'Modern medicine {{1}} substantial progress in treating diseases that were once considered hopeless. ' +
          'Many cancers, for example, {{2}} now treated with combinations of surgery, chemotherapy and targeted ' +
          'molecular drugs. {{3}} the fact that survival rates have improved dramatically, the cost of new ' +
          'therapies remains a serious concern. {{4}} a treatment proves effective, the question of whether ' +
          'national health systems can {{5}} for it is far from straightforward. Research continues, however, ' +
          'and patient advocacy groups argue {{6}} the right to access exists alongside the right to research. ' +
          'Recent advances {{7}} immunotherapy, in which the patient\'s own immune system is trained to ' +
          'recognise tumour cells, {{8}} given new hope to people with previously incurable conditions. ' +
          'Most experts agree {{9}} the next decade will see further improvements, {{10}} the pace of ' +
          'change makes long-term planning challenging.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'has made' },
              { id: 'B', text: 'have made' },
              { id: 'C', text: 'is making' },
              { id: 'D', text: 'made' }
            ],
            correct: 'A',
            explanation: '"Modern medicine" — singular noun, Present Perfect для досягнень з результатом ("has made progress").',
            distractors: {
              B: { why_wrong: 'have — для plural; medicine — uncountable singular.', errorType: 'inattention' },
              C: { why_wrong: 'Continuous — поточна тривала дія, але "progress" — це досягнення (Perfect).', errorType: 'concept' },
              D: { why_wrong: 'Past Simple — закінчена в минулому без зв\'язку з тепер; контекст вимагає Perfect.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"Have/has made progress" — стійка фраза. Завжди Perfect для досягнень з результатом у теперішньому.'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'is' },
              { id: 'B', text: 'are' },
              { id: 'C', text: 'were' },
              { id: 'D', text: 'be' }
            ],
            correct: 'B',
            explanation: '"Many cancers" — plural → are. Passive: "are now treated".',
            distractors: {
              A: { why_wrong: 'is — для singular; cancers (plural) → are.', errorType: 'inattention' },
              C: { why_wrong: 'were — Past, але контекст про теперішнє ("now").', errorType: 'inattention' },
              D: { why_wrong: 'be — інфінітив без модального не присудок.', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: 'Множина + Present Passive → are + V3. "Cancers are treated".'
          },
          {
            key: '3',
            choices: [
              { id: 'A', text: 'Despite' },
              { id: 'B', text: 'Although' },
              { id: 'C', text: 'Because of' },
              { id: 'D', text: 'In addition to' }
            ],
            correct: 'A',
            explanation: '"Despite the fact that" — стандартна конструкція контрасту з іменниковою групою. "The fact" — іменник.',
            distractors: {
              B: { why_wrong: '"Although the fact" — нелітературне; правильно "despite the fact" або "although + clause".', errorType: 'concept' },
              C: { why_wrong: '"Because of" — причина, не контраст. Тут протиставлення.', errorType: 'logic' },
              D: { why_wrong: '"In addition to" — додавання, не контраст.', errorType: 'logic' }
            },
            errorType: 'concept',
            lifehack: '"Despite + noun phrase" / "Although + clause". Стандартна конструкція з "the fact" — Despite.'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'Even when' },
              { id: 'B', text: 'Because' },
              { id: 'C', text: 'Unless' },
              { id: 'D', text: 'Until' }
            ],
            correct: 'A',
            explanation: '"Even when a treatment proves effective, the question… is far from straightforward" — конструкція контрасту: "навіть коли X — все одно Y є проблемою".',
            distractors: {
              B: { why_wrong: 'Because — причина; тут не "тому що ефективно — питання складне", а "навіть якщо ефективно".', errorType: 'logic' },
              C: { why_wrong: 'Unless = "якщо не"; протилежне за змістом.', errorType: 'logic' },
              D: { why_wrong: 'Until = "до того як"; не часовий контекст тут.', errorType: 'concept' }
            },
            errorType: 'logic',
            lifehack: '"Even when/if" → контрастне припущення. "Навіть якщо X, все одно Y".'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'pay' },
              { id: 'B', text: 'paid' },
              { id: 'C', text: 'paying' },
              { id: 'D', text: 'to pay' }
            ],
            correct: 'A',
            explanation: '"Whether… can pay" — після can — інфінітив без to ("can pay").',
            distractors: {
              B: { why_wrong: 'paid — Past Participle, не пасує після can.', errorType: 'concept' },
              C: { why_wrong: 'paying — gerund/participle, після can не йде.', errorType: 'concept' },
              D: { why_wrong: '"to pay" — після can ніколи не з to. "Can pay" / "can do" / "can run".', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Після модальних (can/should/must/will) — інфінітив без to. "Can do", не "can to do".'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'that' },
              { id: 'B', text: 'what' },
              { id: 'C', text: 'who' },
              { id: 'D', text: 'which' }
            ],
            correct: 'A',
            explanation: '"Argue THAT…" — підрядне з\'ясувальне з reporting verb. "Argue that the right to access exists".',
            distractors: {
              B: { why_wrong: 'what — для непрямого питання, не для пояснення.', errorType: 'concept' },
              C: { why_wrong: 'who — для людей у означальних, не для з\'ясувальних після reporting verb.', errorType: 'concept' },
              D: { why_wrong: 'which — для означальних.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Argue/say/think/believe/know + that + clause. Стандартна конструкція з reporting verb.'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'in' },
              { id: 'B', text: 'on' },
              { id: 'C', text: 'at' },
              { id: 'D', text: 'with' }
            ],
            correct: 'A',
            explanation: '"Advances IN [field]" — стандартна колокація. Advances in immunotherapy / in technology / in medicine.',
            distractors: {
              B: { why_wrong: '"on" — для тем виступів ("a lecture on chemistry"), але не для досягнень у галузі.', errorType: 'concept' },
              C: { why_wrong: '"at" — для конкретних місць/моментів.', errorType: 'concept' },
              D: { why_wrong: '"with" — для інструменту, не для галузі прогресу.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Прийменники з науковими термінами: research IN, advances IN, work ON [project].'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'have' },
              { id: 'B', text: 'has' },
              { id: 'C', text: 'is' },
              { id: 'D', text: 'are' }
            ],
            correct: 'A',
            explanation: 'Підмет "Recent advances" (plural) → have. Present Perfect: "have given new hope".',
            distractors: {
              B: { why_wrong: 'has — для singular; advances (plural) → have.', errorType: 'inattention' },
              C: { why_wrong: 'is — singular present, не утворює Perfect.', errorType: 'concept' },
              D: { why_wrong: 'are — present, але "given" вимагає Perfect (have/had).', errorType: 'concept' }
            },
            errorType: 'inattention',
            lifehack: 'Plural subject + Perfect → have + V3. "Advances have given hope".'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'that' },
              { id: 'B', text: 'what' },
              { id: 'C', text: 'how' },
              { id: 'D', text: 'why' }
            ],
            correct: 'A',
            explanation: '"Agree that…" — стандартна конструкція. Підрядне з\'ясувальне з that.',
            distractors: {
              B: { why_wrong: 'what — для питання ("agree on what to do"), не для пояснення.', errorType: 'concept' },
              C: { why_wrong: 'how — для способу.', errorType: 'concept' },
              D: { why_wrong: 'why — для причини.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Reporting verbs + that + clause. Agree that, say that, believe that.'
          },
          {
            key: '10',
            choices: [
              { id: 'A', text: 'although' },
              { id: 'B', text: 'because' },
              { id: 'C', text: 'so' },
              { id: 'D', text: 'unless' }
            ],
            correct: 'A',
            explanation: 'Контраст: "next decade will see further improvements, ALTHOUGH the pace makes planning challenging". Очікування покращень + проблема (швидкість змін). Сполучник контрасту.',
            distractors: {
              B: { why_wrong: 'because — причина, не контраст.', errorType: 'logic' },
              C: { why_wrong: 'so — наслідок ("тому"), а тут протиставлення.', errorType: 'logic' },
              D: { why_wrong: 'unless = "якщо не", умовне.', errorType: 'concept' }
            },
            errorType: 'logic',
            lifehack: '"Although + clause" — контраст. Якщо обидві частини мають підмет + присудок → це сполучник, не прийменник.'
          }
        ]
      },

      {
        id: 'evi-eng-v3-q04',
        type: 'cloze',
        section: 'use-of-english',
        passage:
          'When I was a teenager, I {{1}} dream of becoming a journalist. I imagined myself travelling the world, ' +
          'interviewing fascinating people and writing stories that {{2}} change minds. After university, ' +
          'however, I took a job in finance — partly because of the salary, partly because my parents convinced ' +
          'me {{3}} it was the safer choice. For ten years I worked long hours and earned good money, but ' +
          'something always felt missing. If I {{4}} continued in journalism, perhaps I would have been ' +
          'happier, even if poorer. Last year, I finally took an unpaid internship at a small online magazine. ' +
          'I am writing this from a café in Lisbon, {{5}} I am preparing my first feature about migrant workers ' +
          'in southern Europe. The pay is laughable, but I have not felt this {{6}} in a decade. My old finance ' +
          'colleagues think I am crazy. {{7}}, I would rather be a poor reporter chasing real stories ' +
          '{{8}} a wealthy banker who knows that something important is missing. Life is short, ' +
          '{{9}} we forget too easily.',
        gaps: [
          {
            key: '1',
            choices: [
              { id: 'A', text: 'used to' },
              { id: 'B', text: 'use to' },
              { id: 'C', text: 'was used to' },
              { id: 'D', text: 'am used to' }
            ],
            correct: 'A',
            explanation: '"Used to + V" — повторювана дія/стан у минулому. "I used to dream" = я колись мріяв (зараз — вже ні).',
            distractors: {
              B: { why_wrong: '"use to" без -d — лише в питаннях/запереченнях ("Did he USE to dream?").', errorType: 'concept' },
              C: { why_wrong: '"was used to + Ving" — стан звиклості: "was used to dreaming". Тут — повторювана дія.', errorType: 'concept' },
              D: { why_wrong: '"am used to" — теперішній стан звиклості, але мова про минуле.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"used to + V (інфінітив)" = минула звичка. "be used to + Ving" = стан звиклості.'
          },
          {
            key: '2',
            choices: [
              { id: 'A', text: 'would' },
              { id: 'B', text: 'will' },
              { id: 'C', text: 'shall' },
              { id: 'D', text: 'should' }
            ],
            correct: 'A',
            explanation: '"Stories that WOULD change minds" — would як майбутнє в минулому. У минулому я думав, що ці історії будуть змінювати думку.',
            distractors: {
              B: { why_wrong: 'will — майбутнє в теперішньому. У контексті минулого ("imagined") треба would.', errorType: 'concept' },
              C: { why_wrong: 'shall — формальний майбутній.', errorType: 'concept' },
              D: { why_wrong: 'should — порада/обов\'язок, не майбутнє в минулому.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Майбутнє в минулому: would. "I thought he would come" = я думав, що він прийде.'
          },
          {
            key: '3',
            choices: [
              { id: 'A', text: 'that' },
              { id: 'B', text: 'what' },
              { id: 'C', text: 'about' },
              { id: 'D', text: 'of' }
            ],
            correct: 'A',
            explanation: '"Convinced me THAT…" — після reporting verb "convince" іде підрядне з that.',
            distractors: {
              B: { why_wrong: 'what — для непрямого питання.', errorType: 'concept' },
              C: { why_wrong: '"convinced me about" — рідкісно і неприродно.', errorType: 'concept' },
              D: { why_wrong: '"convinced me of" — теж можливо, але після цього іде іменник, не клауза.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Convince me + that + clause. Не плутай з "convince me of + noun".'
          },
          {
            key: '4',
            choices: [
              { id: 'A', text: 'had' },
              { id: 'B', text: 'have' },
              { id: 'C', text: 'would have' },
              { id: 'D', text: 'should have' }
            ],
            correct: 'A',
            explanation: 'Conditional Type 3 (unreal past): "If I HAD continued, I WOULD HAVE been happier". У if-clause — Past Perfect ("had continued"), у головній — would have + V3.',
            distractors: {
              B: { why_wrong: 'have continued — Present Perfect, але контекст ясно про минуле (Past Perfect for Type 3).', errorType: 'concept' },
              C: { why_wrong: 'would have — у головній частині, не в if-clause! НІКОЛИ would в if.', errorType: 'concept' },
              D: { why_wrong: 'should have — у головній, не в if. Рідко вживається в conditionals.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Type 3: if + had + V3 → would have + V3. "If I had known, I would have told".'
          },
          {
            key: '5',
            choices: [
              { id: 'A', text: 'where' },
              { id: 'B', text: 'when' },
              { id: 'C', text: 'which' },
              { id: 'D', text: 'that' }
            ],
            correct: 'A',
            explanation: '"A café in Lisbon, WHERE I am preparing…" — означальне підрядне місця: where = в якому/де.',
            distractors: {
              B: { why_wrong: 'when — час, не місце. "У кафе в Лісабоні, КОЛИ я готую" — нелогічно.', errorType: 'concept' },
              C: { why_wrong: 'which — для предметів у означальних, але без прийменника не пасує до місця.', errorType: 'concept' },
              D: { why_wrong: 'that — універсальне, але після іменника-місця природніше "where".', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Місце → where; час → when; причина → why; предмет → which/that.'
          },
          {
            key: '6',
            choices: [
              { id: 'A', text: 'alive' },
              { id: 'B', text: 'live' },
              { id: 'C', text: 'lively' },
              { id: 'D', text: 'living' }
            ],
            correct: 'A',
            explanation: '"Felt this ALIVE" — прикметник "alive" (живий, повний життя) використовується предикативно з дієсловами стану (feel, look).',
            distractors: {
              B: { why_wrong: 'live (прикметник /laɪv/) — для того, що транслюється наживо ("a live concert"), не для людей.', errorType: 'concept' },
              C: { why_wrong: 'lively — енергійний, веселий, але після "felt" — alive звучить точніше для емоційного стану.', errorType: 'concept' },
              D: { why_wrong: 'living — Participle/Adjective, але "felt living" не природно англ.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Alive — про "живий емоційно/духовно". Feel alive = почуватися живим.'
          },
          {
            key: '7',
            choices: [
              { id: 'A', text: 'However' },
              { id: 'B', text: 'Therefore' },
              { id: 'C', text: 'Because' },
              { id: 'D', text: 'In addition' }
            ],
            correct: 'A',
            explanation: 'Контраст з попереднім реченням ("колеги думають, що я божевільний"). However — "однак, втім".',
            distractors: {
              B: { why_wrong: 'Therefore — наслідок, але тут протиставлення думки колег і авторської.', errorType: 'logic' },
              C: { why_wrong: 'Because — причина, не контраст; а ще не може стояти на початку речення без головного.', errorType: 'concept' },
              D: { why_wrong: 'In addition — додавання, не контраст.', errorType: 'logic' }
            },
            errorType: 'logic',
            lifehack: 'However на початку речення + кома — типовий контрастний linker.'
          },
          {
            key: '8',
            choices: [
              { id: 'A', text: 'than' },
              { id: 'B', text: 'as' },
              { id: 'C', text: 'that' },
              { id: 'D', text: 'to' }
            ],
            correct: 'A',
            explanation: '"Would rather X THAN Y" — стандартна конструкція переваги. "I would rather be a reporter than a banker".',
            distractors: {
              B: { why_wrong: 'as — для рівності ("as good as"), не переваги.', errorType: 'concept' },
              C: { why_wrong: 'that — підрядне, не порівняння.', errorType: 'concept' },
              D: { why_wrong: 'to — для prefer ("prefer X to Y"), але would rather → than.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: 'Would rather X than Y. Prefer X to Y. Різні конструкції — не плутай.'
          },
          {
            key: '9',
            choices: [
              { id: 'A', text: 'something' },
              { id: 'B', text: 'a thing' },
              { id: 'C', text: 'an issue' },
              { id: 'D', text: 'a fact' }
            ],
            correct: 'A',
            explanation: '"Life is short, SOMETHING we forget too easily" — "щось", невизначений займенник, що приєднує означальне підрядне.',
            distractors: {
              B: { why_wrong: '"a thing we forget" — теж граматично можливо, але "something" звичайніше у такому контексті.', errorType: 'concept' },
              C: { why_wrong: '"an issue we forget" — issue = "проблема, питання". Тут факт життя, не проблема.', errorType: 'concept' },
              D: { why_wrong: '"a fact we forget" — теж добре, але у наведених варіантах "something" більш типове для розмовно-есеїстичного стилю.', errorType: 'concept' }
            },
            errorType: 'concept',
            lifehack: '"Something we forget" — стійка ідіоматична фраза для висновкового речення.'
          }
        ]
      }

    ]
  };
})();
