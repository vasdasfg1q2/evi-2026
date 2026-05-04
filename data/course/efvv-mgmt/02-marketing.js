/* course/efvv-mgmt/02-marketing.js — Маркетинг (32-34%, ~47 завдань) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-mgmt'] = window.EVI_DATA.course['efvv-mgmt'] || {};
  window.EVI_DATA.course['efvv-mgmt']['marketing'] = {
    key: 'marketing',
    title: 'Маркетинг — основи з нуля',
    subtitle: '32-34% (~47 завдань) — другий найбільший розділ після менеджменту',
    estimatedMinutes: 70,
    sections: [
      { type: 'intro', title: '1. Що таке маркетинг', lead: 'Маркетинг — задовольняти потреби клієнтів з вигодою. НЕ просто реклама.', body: [{ type: 'p', text: '<strong>Що тут:</strong> 4P/7P/4C, сегментація, позиціонування, ЖЦТ, AIDA, BCG/Ansoff, бренд, digital metrics (CTR, CAC, LTV).' }, { type: 'p', text: '<strong>Стратегія:</strong> запам\'ятай 4P, AIDA, SWOT/BCG, базові метрики. ~80% запитань.' }], exam_relevance: '~47 завдань. Велике поле — фокус на основних фреймворках.' },
      { type: 'map', title: '2. Карта', items: [
        { name: '4P / 7P / 4C', short: 'маркетинг-мікс' },
        { name: 'Сегментація', short: 'гео, демо, психо, поведінкова' },
        { name: 'Позиціонування', short: 'USP, brand essence' },
        { name: 'ЖЦТ', short: 'introduction → growth → maturity → decline' },
        { name: 'AIDA', short: 'воронка комунікації' },
        { name: 'BCG / Ansoff', short: 'стратегічні матриці' },
        { name: 'Бренд', short: 'awareness, equity, loyalty' },
        { name: 'Digital metrics', short: 'CTR, CAC, LTV, NPS, ROI' }
      ]},
      { type: 'concepts', title: '3. Концепції', concepts: [
        { name: 'Маркетинг визначення (Котлер)', def: 'Задоволення потреб з вигодою (satisfying needs profitably).', note: 'Філіп Котлер — головний теоретик сучасного маркетингу. "Marketing Management" — біблія.' },
        { name: '4P маркетинг-міксу', def: 'Product (товар), Price (ціна), Place (місце/канали), Promotion (просування). Класика McCarthy 1960.', example: 'Apple iPhone: Product (інновація), Price (преміум), Place (Apple Store, Amazon), Promotion (cinematic ads).', note: '4P виходить з компанії. Сучасний 4C — з клієнта.' },
        { name: '7P для послуг', def: '4P + People (персонал), Process (як надається), Physical evidence (матеріальні докази якості).', example: 'Готель: 4P + персонал на ресепшн + check-in process + дизайн лоббі.', note: 'Послуги — невідчутні, нероздільні (з людиною), мінливі. Тому ще 3 P.' },
        { name: '4C — клієнто-орієнтований', def: 'Customer needs, Cost (для клієнта, не лише ціна), Convenience (зручність), Communication (двостороння). Lauterborn 1990.', note: 'Сучасний підхід: спочатку клієнт, потім продукт.' },
        { name: 'Сегментація', def: 'Розбиття ринку на однорідні групи. 4 типи: географічна (регіон), демографічна (вік/стать), психографічна (стиль життя), поведінкова (звички купівлі).', example: 'McDonald\'s: різне меню в Україні / Індії / США (geo). Різна реклама для дітей / дорослих (demo).' },
        { name: 'Targeting', def: 'Вибір цільових сегментів. 3 стратегії: undifferentiated (mass), differentiated (multiple), concentrated (niche).', example: 'Coca-Cola — mass. Toyota — diff (Toyota, Lexus). Ferrari — concentrated на rich customers.' },
        { name: 'Позиціонування', def: 'Місце бренду в умах ЦА відносно конкурентів. USP (Unique Selling Proposition).', example: 'Volvo = безпека. Apple = інновація. Lidl = дешеві ціни. Нішеве, чітке.' },
        { name: 'ЖЦТ — життєвий цикл товару', def: '4 стадії: Introduction (запуск, низькі продажі), Growth (зростання), Maturity (плато), Decline (спад).', asciiInline: 'Sales\n  ▲              ╱──╲\n  │            ╱      ╲\n  │          ╱          ╲___\n  │        ╱                  ╲\n  │      ╱\n  │    ╱\n  │__╱___________________________→ Time\n  Intro  Growth  Maturity  Decline', note: 'На кожній стадії — інша стратегія. Maturity — cash cow. Decline — harvest або зняття.' },
        { name: 'AIDA — воронка', def: 'Attention → Interest → Desire → Action. Класика реклами (1898).', example: 'Реклама: 1) яскраве зображення (увага), 2) проблема, яку вирішує (інтерес), 3) переваги (бажання), 4) "купити зараз" (дія).' },
        { name: 'Promotion mix', def: '5 елементів просування: Advertising (реклама), Personal selling (продавці), Sales promotion (короткі акції), PR (зв\'язки з громадськістю), Direct marketing (email, SMS).' },
        { name: 'Цінові стратегії', def: 'Skimming (висока на старті, потім знижується) — iPhone. Penetration (низька для захоплення частки) — Walmart. Charm pricing (9.99) — психологічно сприймається меншою.' },
        { name: 'BCG матриця', def: 'Класифікація бізнесів за частка ринку × темп зростання. 4 квадранти: Stars (high/high) — інвестувати. Cash Cows (high/low) — доїти. Question Marks (low/high) — вибір. Dogs (low/low) — закривати.', asciiInline: 'High  ┌────────┬────────┐\nрост  │ Stars  │ Question│\n      │  ?     │ Marks   │\n      ├────────┼────────┤\nLow   │ Cash   │ Dogs    │\nрост  │ Cows   │         │\n      └────────┴────────┘\n      High      Low\n      market share' },
        { name: 'Матриця Ансоффа', def: 'Існуючий/новий продукт × існуючий/новий ринок. 4 стратегії: Penetration (existing/existing) — найбезпечніше. Product Dev (new product, existing market). Market Dev (existing product, new market). Diversification (new/new) — найризиковіше.' },
        { name: '5 сил Портера', def: 'Аналіз галузевої конкуренції: 1) competitors, 2) suppliers (сила постачальників), 3) buyers (сила покупців), 4) new entrants (загроза нових), 5) substitutes (замінники).' },
        { name: 'PESTEL', def: 'Макросередовище: Political, Economic, Social, Technological, Environmental, Legal.' },
        { name: 'Brand equity', def: 'Додана цінність бренду. Apple iPhone vs китайський NoName з тими самими специфікаціями — різниця ціни = brand equity.', note: 'Aaker: 5 компонентів — awareness, perceived quality, associations, loyalty, інші активи.' },
        { name: 'Ключові метрики digital-маркетингу', def: 'CTR — click-through rate (відсоток кліків від показів); Conversion rate — частка відвідувачів, що виконали цільову дію; CAC — Customer Acquisition Cost (вартість залучення клієнта); LTV — Lifetime Value (сумарний прибуток від клієнта за весь час співпраці); NPS — Net Promoter Score (індекс лояльності); ROI — Return on Investment (повернення на інвестицію).', example: 'CTR Google Ads ~3-5%. NPS > 50 — добре. LTV/CAC > 3 — здорова unit economics.' },
        { name: 'AARRR — стартап-метрики', def: 'Pirate metrics: Acquisition, Activation, Retention, Revenue, Referral.', note: 'Дейв МакКлюр. Воронка стартапу. Оптимізуй слабкі ланки.' }
      ]},
      { type: 'examples', title: '4. Приклади', examples: [
        { prompt: '4P маркетинг-міксу — це?', steps: ['Product, Price, Place, Promotion.'], answer: '<strong>Product, Price, Place, Promotion</strong>', lesson: 'Класика McCarthy 1960. Для послуг — 7P (+ People, Process, Physical evidence).' },
        { prompt: 'У BCG матриці Cash Cow — це?', steps: ['Висока частка ринку, низький темп зростання.', 'Зрілий ринок, лідер.'], answer: '<strong>Висока частка ринку + низький темп зростання</strong>', lesson: 'Доїти для фінансування Stars.' },
        { prompt: 'AIDA — розшифровка?', steps: ['Attention → Interest → Desire → Action.'], answer: '<strong>Attention → Interest → Desire → Action</strong>', lesson: 'Класична воронка реклами. 1898 рік.' },
        { prompt: 'CTR — формула?', steps: ['Clicks divided by Impressions, × 100%.'], answer: '<strong>(clicks / impressions) × 100%</strong>', lesson: 'Базова метрика digital advertising.' },
        { prompt: 'Здорова економіка стартапу — LTV/CAC?', steps: ['LTV = lifetime value. CAC = customer acquisition cost.', 'Якщо LTV/CAC > 3 — здорово.'], answer: '<strong>LTV > CAC × 3</strong>', lesson: 'Якщо клієнт коштує дорожче, ніж приносить — бізнес неприбутковий.' }
      ]},
      { type: 'models', title: '5. Моделі', models: [
        { name: '4P для товарів, 7P для послуг', description: 'Якщо ресторан/готель/банк → 7P. Якщо телефон/одяг → 4P.', when_to_use: 'Маркетинг-мікс' },
        { name: 'BCG: Stars/Cash Cows/?/Dogs — куди інвестувати', description: 'Stars — інвестувати. Cash Cows — доїти. Question Marks — вибір. Dogs — закривати.', when_to_use: 'Продуктовий портфель' },
        { name: 'AIDA — кожному рівню свій контент', description: 'Attention — реклама. Interest — content. Desire — кейси/відгуки. Action — CTA.', when_to_use: 'Контент-стратегія' },
        { name: 'Brand = асоціації, не лого', description: 'Brand — те, що в голові клієнта. Logo — лише видимий маркер.', when_to_use: 'Branding' }
      ]},
      { type: 'mistakes', title: '6. Помилки', mistakes: [
        { wrong: 'Marketing = реклама', why: 'Реклама — лише один елемент Promotion. Маркетинг — це 4P + ринкова стратегія.', correct: 'Marketing = research + 4P + brand. Реклама — частина.' },
        { wrong: 'Cash Cow = слабкий бізнес', why: 'Cash Cow — лідер у зрілому ринку, генерує найбільше прибутку.', correct: 'Cash Cow — найприбутковіший. Stars — потенційні Cash Cows.' },
        { wrong: 'BCG: Stars завжди прибуткові', why: 'Stars вимагають великих інвестицій (швидке зростання). Прибуток — у Cash Cows.', correct: 'Stars — інвестиційний фокус. Cash Cows — джерело cash.' },
        { wrong: 'NPS = середня оцінка 1-10', why: 'NPS = % промоутерів − % детракторів. Не середнє.', correct: 'NPS: 9-10 promoters, 0-6 detractors. Різниця у %.' },
        { wrong: 'Більше CTR = краще завжди', why: 'Високий CTR + низька conversion = клік-baits. Правильна метрика — conversion.', correct: 'CTR — для оголошень. Conversion — для результату.' },
        { wrong: 'CAC включає лише рекламу', why: 'CAC = усі sales+marketing витрати на залучення нового клієнта.', correct: 'CAC = (S+M витрати) / нові клієнти.' }
      ]},
      { type: 'reference', title: '7. Шпаргалка', formulas: [
        { name: '4P', eq: 'Product, Price, Place, Promotion', notes: 'товари' },
        { name: '7P', eq: '4P + People, Process, Physical', notes: 'послуги' },
        { name: '4C', eq: 'Customer needs, Cost, Convenience, Communication', notes: 'клієнто-орієнтоване' },
        { name: 'AIDA', eq: 'Attention → Interest → Desire → Action', notes: 'воронка' },
        { name: 'CTR', eq: 'clicks / impressions × 100%', notes: 'якість оголошень' },
        { name: 'Conversion rate', eq: 'conversions / visitors × 100%', notes: 'якість сторінок' },
        { name: 'LTV/CAC', eq: '> 3 = здорово', notes: 'unit economics' },
        { name: 'NPS', eq: '% promoters − % detractors', notes: '> 50 добре' }
      ], tables: [
        { title: 'BCG матриця', headers: ['', 'High share', 'Low share'], rows: [['High growth', '<strong>Stars</strong> — інвестувати', '<strong>Question Marks</strong> — вибір'], ['Low growth', '<strong>Cash Cows</strong> — доїти', '<strong>Dogs</strong> — закривати']] },
        { title: 'Матриця Ансоффа', headers: ['', 'Existing market', 'New market'], rows: [['Existing product', 'Penetration (низький ризик)', 'Market Development'], ['New product', 'Product Development', 'Diversification (високий ризик)']] }
      ]},
      { type: 'practice', title: '8. Тренування (12)', questions: [
        { difficulty: 'легко', prompt: '4P маркетинг-міксу?', answer: '<strong>Product, Price, Place, Promotion</strong>', explanation: 'McCarthy 1960. Класика.' },
        { difficulty: 'легко', prompt: '7P додає до 4P?', answer: '<strong>People, Process, Physical evidence</strong>', explanation: 'Для послуг.' },
        { difficulty: 'легко', prompt: 'AIDA — розшифровка?', answer: '<strong>Attention → Interest → Desire → Action</strong>', explanation: 'Класична воронка з 1898.' },
        { difficulty: 'легко', prompt: 'BCG: 4 квадранти?', answer: '<strong>Stars / Cash Cows / Question Marks / Dogs</strong>', explanation: 'Частка ринку × темп зростання.' },
        { difficulty: 'середньо', prompt: 'Cash Cow у BCG — характеристики?', answer: '<strong>Висока частка + низький темп зростання</strong>', explanation: 'Зрілий ринок, лідер. Доїти для фінансування Stars.' },
        { difficulty: 'середньо', prompt: 'Скимінг (skimming pricing) — це?', answer: '<strong>Висока ціна на старті, поступово знижується</strong>', explanation: 'iPhone, нові ліки. Penetration — навпаки, низька ціна.' },
        { difficulty: 'середньо', prompt: 'CTR формула?', answer: '<strong>(clicks / impressions) × 100%</strong>', explanation: 'Якість оголошення для аудиторії.' },
        { difficulty: 'середньо', prompt: 'Conversion rate?', answer: '<strong>(conversions / visitors) × 100%</strong>', explanation: 'Якість сторінки/UX. CRO — оптимізація.' },
        { difficulty: 'середньо', prompt: 'NPS формула?', answer: '<strong>% промоутерів (9-10) − % детракторів (0-6)</strong>', explanation: '> 50 добре. > 70 світовий клас.' },
        { difficulty: 'середньо', prompt: 'Здорова економіка: LTV vs CAC?', answer: '<strong>LTV > CAC × 3</strong>', explanation: 'Якщо менше — бізнес неприбутковий.' },
        { difficulty: 'складно', prompt: 'Diversification у Ансоффі — який ризик?', answer: '<strong>Найбільший</strong>', explanation: 'Новий продукт + новий ринок = подвійна невідомість.' },
        { difficulty: 'складно', prompt: '5 сил Портера — для чого?', answer: '<strong>Аналіз галузевої конкуренції</strong>', explanation: 'Постачальники, покупці, нові гравці, замінники, конкуренти.' }
      ]},

      /* ===== 9. 5 КОНЦЕПЦІЙ МАРКЕТИНГУ + ДОСЛІДЖЕННЯ РИНКУ ===== */
      {
        type: 'concepts',
        title: '9. 5 еволюційних концепцій маркетингу + дослідження ринку',
        lead: 'Програма МОН №157 явно вимагає знання 5 концепцій маркетингу і методів дослідження ринку.',
        concepts: [
          {
            name: '5 еволюційних концепцій маркетингу',
            def: 'Маркетинг розвивався історично. Кожна концепція — відповідь на ринкову ситуацію свого часу.',
            asciiInline:
              'Концепція         Епоха           Девіз                    Фокус\n' +
              '────────────────  ─────────────  ────────────────────────  ──────────────\n' +
              '1. Виробнича      1900-1920-і    "Виробляй більше і         Ефективність\n' +
              '   (production)                   дешевше"                  виробництва\n' +
              '\n' +
              '2. Продуктова      1920-1950-і    "Робіть кращий              Якість продукту\n' +
              '   (product)                      продукт — і клієнт\n' +
              '                                  знайдеться"\n' +
              '\n' +
              '3. Збутова         1950-1960-і    "Активний sales —          Агресивний sales\n' +
              '   (selling)                       Купить будь-що"            (push-стратегія)\n' +
              '\n' +
              '4. Маркетингова    1960-1990-і    "Зрозумій клієнта —        Потреби клієнта\n' +
              '   (marketing)                     задовольни його\n' +
              '                                  потреби"\n' +
              '\n' +
              '5. Соціально-      з 1990-х       "Задоволення клієнта +      Інтереси суспільства\n' +
              '   етична                         довгостроке благо\n' +
              '   (societal)                     суспільства"\n' +
              '                                                              (стійкість, ESG)',
            note: 'Сучасні компанії — на 4-5 концепції. Виробнича/збутова — раритети або кризові заходи. Тест часто питає: "Яка з 5 концепцій сьогодні домінує?"'
          },
          {
            name: 'Методи дослідження ринку — 4 виміри',
            def: 'Дані поділяються за 2 осями: <strong>джерело</strong> (первинні vs вторинні) і <strong>тип</strong> (кількісні vs якісні).',
            asciiInline:
              '              КІЛЬКІСНІ                ЯКІСНІ\n' +
              '         (числа, статистика)    (думки, мотиви, історії)\n' +
              '         ┌────────────────────┬────────────────────────┐\n' +
              '         │                     │                          │\n' +
              ' ПЕРВИННІ │ Опитування          │ Focus group              │\n' +
              ' (ми       │ (анкета на 1000     │ (8-12 людей,             │\n' +
              '  збираємо)│  респондентів)     │  модератор веде дискусію)│\n' +
              '         │                     │                          │\n' +
              '         │ Експеримент          │ Глибинні інтерв\'ю       │\n' +
              '         │ (A/B тест на сайті) │ (1-2 години 1-на-1)      │\n' +
              '         │                     │                          │\n' +
              '         │ Спостереження        │ Етнографія               │\n' +
              '         │ (підрахунок          │ (спостерігати клієнта    │\n' +
              '         │  відвідувачів)       │  у його середовищі)      │\n' +
              '         ├────────────────────┼────────────────────────┤\n' +
              ' ВТОРИННІ │ Держстат, Nielsen,  │ Звіти McKinsey, Kantar  │\n' +
              ' (вже        │ Statista, дані       │ TGI, кейси конкурентів  │\n' +
              '  існують)  │ галузевих асоц.    │ у пресі, дослідження    │\n' +
              '         │                     │ університетів            │\n' +
              '         └────────────────────┴────────────────────────┘',
            note: 'Стартуй з ВТОРИННИХ (швидко, дешево). Якщо не вистачає — переходь до первинних. Кількісні відповідають "СКІЛЬКИ?". Якісні — "ЧОМУ?".'
          },
          {
            name: 'AIDA + AIDAS + AISDALSLove — еволюція моделі',
            def: 'AIDA (St. Elmo Lewis, 1898) — класична модель купівельної поведінки. У digital-епоху розширили на post-purchase етапи.',
            asciiInline:
              'AIDA (класика):\n' +
              '  ┌──────────┐\n' +
              '  │ Awareness │  ←── рекламний показ\n' +
              '  └─────┬────┘\n' +
              '        ▼\n' +
              '  ┌──────────┐\n' +
              '  │ Interest  │  ←── читає опис, відео\n' +
              '  └─────┬────┘\n' +
              '        ▼\n' +
              '  ┌──────────┐\n' +
              '  │ Desire    │  ←── уявляє себе власником\n' +
              '  └─────┬────┘\n' +
              '        ▼\n' +
              '  ┌──────────┐\n' +
              '  │ Action    │  ←── купує\n' +
              '  └──────────┘\n' +
              '\n' +
              'Сучасне розширення:  AIDAS = AIDA + Satisfaction\n' +
              '                     AISDALSLove = + Search + Like/dislike + Share + Love/hate\n' +
              '\n' +
              'Класична воронка → "тунель", де частина людей "відсіюється" на кожному кроці:\n' +
              '\n' +
              ' Awareness:    ████████████████ 100%\n' +
              ' Interest:     ████████████      75%\n' +
              ' Desire:       ████████          50%\n' +
              ' Action:       ███               20%\n' +
              ' Loyalty:      █                  5%',
            note: 'Conversion rate — це частка, що дійшла до Action. Маркетолог оптимізує найвужчий "горлечко" воронки."'
          },
          {
            name: 'STP-процес: Segmentation → Targeting → Positioning',
            def: 'Класична послідовність побудови маркетингової стратегії. <strong>S</strong>egmentation — розбити ринок на сегменти. <strong>T</strong>argeting — обрати, на які. <strong>P</strong>ositioning — створити унікальне сприйняття.',
            asciiInline:
              '┌─ 1. SEGMENTATION ─────────────────────────────┐\n' +
              '│ За критеріями: географія, демографія,           │\n' +
              '│ психографія, поведінка → розбити ринок          │\n' +
              '│                                                  │\n' +
              '│ ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐  │\n' +
              '│ │ S1  │  │ S2  │  │ S3  │  │ S4  │  │ S5  │  │\n' +
              '│ └─────┘  └─────┘  └─────┘  └─────┘  └─────┘  │\n' +
              '└─────────────────┬─────────────────────────────────┘\n' +
              '                   ▼\n' +
              '┌─ 2. TARGETING ───────────────────────────────────┐\n' +
              '│ Обрати:                                          │\n' +
              '│  • mass marketing (всі)                          │\n' +
              '│  • differentiated (кілька сегментів зі своїм mix)│\n' +
              '│  • concentrated/niche (один сегмент)             │\n' +
              '│  • micro/personalized (1:1)                      │\n' +
              '└─────────────────┬─────────────────────────────────┘\n' +
              '                   ▼\n' +
              '┌─ 3. POSITIONING ──────────────────────────────────┐\n' +
              '│ "Чим ми унікальні для цього сегменту?"              │\n' +
              '│ Positioning statement:                              │\n' +
              '│ "For [target customer]                              │\n' +
              '│  who [need/problem],                                │\n' +
              '│  our [product] is a [category]                      │\n' +
              '│  that [unique benefit]                              │\n' +
              '│  unlike [main competitor]."                         │\n' +
              '└─────────────────────────────────────────────────────┘',
            note: 'Volvo positioning: "For families that value safety, Volvo is a car brand that offers world-leading crash protection, unlike sportier competitors that prioritize design."'
          },
          {
            name: 'Brand archetypes — 12 архетипів за Юнгом',
            def: 'Маргарет Марк і Керол Пірсон (2001) адаптували Юнгові архетипи для брендів. Сильний бренд має ОДИН чіткий архетип.',
            asciiInline:
              'Архетип        Бажання            Бренди-приклади\n' +
              '──────────────  ────────────────  ─────────────────────\n' +
              '1. Innocent    спокій, простота   Coca-Cola, Dove\n' +
              '2. Sage        мудрість, правда   Google, BBC, Discovery\n' +
              '3. Explorer    свобода, відкриття  North Face, Jeep, NASA\n' +
              '4. Outlaw      бунт, революція    Harley-Davidson, Diesel\n' +
              '5. Magician    трансформація       Disney, Apple, Tesla\n' +
              '6. Hero         перемога, виклик   Nike, FedEx, ЗСУ\n' +
              '7. Lover        пристрасть         Chanel, Victoria\'s Secret\n' +
              '8. Jester       радість, гумор     Old Spice, M&M\'s\n' +
              '9. Everyman     приналежність     IKEA, Levi\'s\n' +
              '10. Caregiver   піклування         Johnson&Johnson, UNICEF\n' +
              '11. Ruler       контроль, статус   Rolex, Mercedes-Benz\n' +
              '12. Creator     творчість          Lego, Adobe, Crayola',
            note: 'Бренди, що "ламаються між архетипами" (наприклад, Innocent + Outlaw) — заплутують клієнта і втрачають силу. ОБИРАЙ ОДИН.'
          },
          {
            name: 'Aaker — 5 компонентів brand equity',
            def: 'Девід Аакер ("Managing Brand Equity", 1991). Brand equity = додана цінність, що бренд приносить продукту понад функції.',
            asciiInline:
              '┌─ Brand Equity (за Aaker) ─────────────────────┐\n' +
              '│                                                  │\n' +
              '│ 1. Brand Awareness — впізнаваність                │\n' +
              '│    (Знаєте Coca-Cola? Так → +awareness)            │\n' +
              '│                                                    │\n' +
              '│ 2. Perceived Quality — сприйнята якість           │\n' +
              '│    (Mercedes — преміум, навіть якщо не їздили)    │\n' +
              '│                                                    │\n' +
              '│ 3. Brand Associations — асоціації                 │\n' +
              '│    (Volvo = безпека, Apple = простота)            │\n' +
              '│                                                    │\n' +
              '│ 4. Brand Loyalty — лояльність                     │\n' +
              '│    (купують лише цей бренд незалежно від ціни)    │\n' +
              '│                                                    │\n' +
              '│ 5. Other proprietary assets — патенти, торгові    │\n' +
              '│    марки, дистриб. канали                          │\n' +
              '└────────────────────────────────────────────────────┘',
            note: 'Найдорожчий компонент — loyalty: загублений лояльний клієнт коштує 5-10× нового.'
          },
          {
            name: 'Customer journey і AARRR-воронка',
            def: 'Customer journey — повний шлях клієнта від першого контакту до advocacy. AARRR (Dave McClure, 500 Startups) — стартап-метрики цієї воронки.',
            asciiInline:
              'Customer Journey (загальний):\n' +
              ' Awareness → Consideration → Decision → Retention → Advocacy\n' +
              '\n' +
              'AARRR (для стартапів):\n' +
              '┌──────────────────────────────────────────────┐\n' +
              '│ A — Acquisition (як знайшли) ───── ad, SEO    │\n' +
              '│      ↓                                          │\n' +
              '│ A — Activation (перший wow-момент) ── onboard.  │\n' +
              '│      ↓                                          │\n' +
              '│ R — Retention (повертаються) ── DAU/MAU         │\n' +
              '│      ↓                                          │\n' +
              '│ R — Revenue (платять) ── ARPU, LTV              │\n' +
              '│      ↓                                          │\n' +
              '│ R — Referral (рекомендують) ── NPS, virality    │\n' +
              '└────────────────────────────────────────────────────┘\n' +
              '\n' +
              'Воронка з % "виживання":\n' +
              ' Acquisition  ████████████████████  10000\n' +
              ' Activation   █████████████          7000\n' +
              ' Retention    █████████              4500\n' +
              ' Revenue      ████                   2000\n' +
              ' Referral     ██                     1000',
            note: 'Стартапи фокусуються на "найгіршому" етапі. Якщо retention = 5% — нема сенсу збільшувати acquisition (купуєш дірявий бакет).'
          },
          {
            name: 'Розширені digital-метрики',
            def: 'Окрім CTR/CAC/LTV/NPS — список метрик, які гарантовано є на ЄФВВ.',
            asciiInline:
              'CPC   = Cost Per Click          ($)\n' +
              'CPM   = Cost Per Mille (1000 impressions)  ($)\n' +
              'CPA   = Cost Per Action          (= CPL, Cost Per Lead)\n' +
              'CAC   = Customer Acquisition Cost (вкл. усі витрати)\n' +
              'LTV   = Lifetime Value           (=ARPU × життєвий цикл)\n' +
              'ARPU  = Average Revenue Per User\n' +
              'ROAS  = Return on Ad Spend       = revenue/ad spend\n' +
              'ROI   = Return on Investment     = (gain−cost)/cost\n' +
              'MRR   = Monthly Recurring Revenue (для SaaS)\n' +
              'ARR   = Annual Recurring Revenue = MRR × 12\n' +
              'Churn rate     = % втрачених клієнтів за період\n' +
              'Retention rate = 1 − Churn rate\n' +
              'NPS   = % промоутерів (9-10) − % детракторів (0-6)\n' +
              'CSAT  = Customer Satisfaction Score (1-5 шкала)',
            note: 'LTV/CAC > 3 — здорова unit economics. Churn > 5%/міс для B2C, > 2%/міс для B2B SaaS — тривожно.'
          },
          {
            name: 'Канали збуту: B2B / B2C / B2B2C / D2C',
            def: 'Хто кінцевий покупець і скільки рівнів між виробником і ним.',
            asciiInline:
              'B2C (Business-to-Consumer):\n' +
              ' Виробник → Клієнт\n' +
              ' Приклад: продуктовий магазин\n' +
              '\n' +
              'B2B (Business-to-Business):\n' +
              ' Виробник → Інша компанія\n' +
              ' Приклад: SaaS для бізнесу (Salesforce)\n' +
              '\n' +
              'B2B2C:\n' +
              ' Виробник → Партнер-бізнес → Клієнт\n' +
              ' Приклад: Booking.com (готелі бронюють через них)\n' +
              '\n' +
              'D2C (Direct-to-Consumer):\n' +
              ' Виробник → Клієнт (без посередників-ритейлерів)\n' +
              ' Приклад: Tesla (продаж напряму, без дилерів)\n' +
              '\n' +
              'C2C (Consumer-to-Consumer):\n' +
              ' Клієнт ↔ Клієнт (платформа лише посередник)\n' +
              ' Приклад: OLX, eBay\n' +
              '\n' +
              'Дистрибуція:\n' +
              ' Intensive — у максимум торгових точок (Coca-Cola)\n' +
              ' Selective — обрані ритейлери (Sony Hi-Fi)\n' +
              ' Exclusive — один partner у регіоні (Lamborghini)'
          },
          {
            name: 'Promotion mix — 6 інструментів',
            def: 'Маркетолог комбінує 6 типів комунікації. Кожен має свої сильні і слабкі сторони.',
            asciiInline:
              'Інструмент           Що це                  Коли використовувати\n' +
              '─────────────────  ──────────────────────  ────────────────────────\n' +
              '1. Advertising      платний неперсональний  масовий awareness\n' +
              '                    (TV, OOH, digital ads)\n' +
              '\n' +
              '2. PR (Public        безкоштовні згадки     кризові комунікації,\n' +
              '   Relations)         у медіа                trust building\n' +
              '\n' +
              '3. Sales promotion   знижки, акції           короткостроковий sales spike\n' +
              '                                              (Black Friday)\n' +
              '\n' +
              '4. Personal selling  1-на-1 продаж           складні B2B-продажі,\n' +
              '                                              дорогі товари\n' +
              '\n' +
              '5. Direct marketing  email/SMS/тарг.реклама  таргетоване, вимірюване\n' +
              '\n' +
              '6. Digital / SMM     соцмережі, content,    сучасний MUST для всіх\n' +
              '                    influencer, SEO/SEM',
            note: 'Сучасні бренди роблять INTEGRATED marketing communications (IMC) — узгоджене повідомлення через ВСІ канали.'
          }
        ]
      },

      /* ===== 10. WORKED EXAMPLES — РЕАЛЬНІ ЗАДАЧІ МАРКЕТИНГ ===== */
      {
        type: 'examples',
        title: '10. Розбір типових задач маркетингу',
        lead: '6 розборів задач рівня ЄФВВ Mgmt 2024-2025.',
        examples: [
          {
            title: 'Концепції маркетингу — діагностика',
            prompt: 'Компанія: "Ми робимо найкращий продукт на ринку. Якщо клієнти не купують — вони не розуміють, наскільки він класний". Яка концепція маркетингу?',
            steps: [
              'Маркер: "найкращий продукт", "клієнти не розуміють".',
              'Це продуктова концепція (їй характерне "marketing myopia" — короткозорість).',
              'НЕ маркетингова, бо не починаються з потреб клієнта.'
            ],
            answer: '<strong>Продуктова</strong>',
            lesson: 'Маркер продуктової — "ми знаємо краще, що добре". Маркетингової — "почнемо з вивчення клієнта".'
          },
          {
            title: 'CAC + LTV — діагностика unit-economics',
            prompt: 'Компанія: CAC = $300, LTV = $750. Чи здорова unit-economics?',
            steps: [
              'LTV/CAC = 750/300 = 2,5.',
              'Норма: ≥ 3. Менше — бізнес близько до неприбутковості.',
              'Висновок: на межі, треба або знизити CAC, або підвищити LTV (retention, upsell).'
            ],
            answer: '<strong>На межі — нездорово (2,5 < 3)</strong>',
            lesson: 'LTV/CAC — головна формула unit-economics. < 3 — тривожно. > 3 — здорово. > 5 — possibly under-investing in growth.'
          },
          {
            title: 'AIDA — який етап?',
            prompt: 'Користувач читає опис продукту на вашому сайті, переглядає фото, але не клікає "купити". Який етап AIDA?',
            steps: [
              'Awareness — побачив рекламу. Interest — клікнув і вивчає. Desire — хоче, але вагається. Action — купує.',
              'Користувач уже на сайті, активно вивчає → Interest, рухається до Desire.'
            ],
            answer: '<strong>Interest → Desire (треба підштовхнути далі)</strong>',
            lesson: 'CRO (Conversion Rate Optimization) — оптимізація переходу Desire → Action: соц.докази, обмеження часу, простий checkout.'
          },
          {
            title: 'BCG-стратегія для Cash Cow',
            prompt: 'Coca-Cola Classic: висока частка ринку, низький темп зростання. Яка стратегія BCG?',
            steps: [
              'Висока частка + низький темп = Cash Cow.',
              'Стратегія: ДОЇТИ (мінімальні інвестиції в зростання, максимум витрат у Stars і Question Marks).'
            ],
            answer: '<strong>Cash Cow → strategy "harvest/milk"</strong>',
            lesson: 'Cash Cow дає кеш для фінансування Stars і Question Marks. Помилка — інвестувати багато в Cash Cow (вже зрілий ринок, growth limited).'
          },
          {
            title: 'NPS — обчислення',
            prompt: 'Опитано 100 клієнтів: 60 поставили 9-10, 25 — 7-8, 15 — 0-6. NPS?',
            steps: [
              'Промоутери (9-10): 60 → 60%.',
              'Пасивні (7-8): 25 → НЕ враховуються у NPS.',
              'Детрактори (0-6): 15 → 15%.',
              'NPS = 60% − 15% = 45.'
            ],
            answer: '<strong>NPS = 45</strong>',
            lesson: 'NPS = % promoters − % detractors. > 50 добре. > 70 світовий клас (Apple, Tesla). 0-30 — у середньому ринок.'
          },
          {
            title: 'Brand archetype — діагностика',
            prompt: 'Бренд позиціонує себе як "виклик статус-кво", "для бунтарів", "ламаємо правила". Який архетип?',
            steps: [
              'Маркери: бунт, виклик, ламати правила.',
              'Це Outlaw (бунтар).',
              'Приклади: Harley-Davidson, Diesel, Virgin.'
            ],
            answer: '<strong>Outlaw (бунтар)</strong>',
            lesson: 'Не плутай Outlaw (бунтар проти системи) з Hero (виклик через перемогу).'
          }
        ]
      }

    ]
  };
})();
