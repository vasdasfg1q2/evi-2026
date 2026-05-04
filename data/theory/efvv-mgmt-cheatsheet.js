/* theory/efvv-mgmt-cheatsheet.js — компактна шпаргалка для ЄФВВ Управління та адміністрування.
   Картки: формули, класифікації, мнемоніки, маркери. Для друку (Ctrl+P) і швидкого огляду перед іспитом.
   Структура картки: { section, kind, title, ... }
   kind ∈ { 'list', 'kvp', 'formula', 'ascii', 'note' }
*/
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.cheatsheet = window.EVI_DATA.cheatsheet || {};
  window.EVI_DATA.cheatsheet['efvv-mgmt'] = {
    title: 'Шпаргалка ЄФВВ Управління та адміністрування',
    subtitle: 'Усе ключове для швидкого огляду перед іспитом. Друк на 2 A4 — Ctrl+P.',
    sectionLabels: {
      'management':   'Менеджмент',
      'marketing':    'Маркетинг',
      'entrepreneur': 'Підприємництво'
    },
    cards: [

      // ---------- МЕНЕДЖМЕНТ ----------
      { section: 'management', kind: 'list', title: '4 функції менеджменту (Мескон)',
        items: ['Планування', 'Організація', 'Мотивація', 'Контроль'],
        note: 'Мнемоніка: ПОМК. Сучасний підручник.' },

      { section: 'management', kind: 'list', title: '5 функцій (Файоль, 1916)',
        items: ['Передбачення', 'Організація', 'Розпорядництво', 'Координація', 'Контроль'],
        note: 'Класика. + 14 принципів управління.' },

      { section: 'management', kind: 'kvp', title: 'Класичні школи',
        pairs: [
          ['Тейлор (1911)', 'Наукова організація праці'],
          ['Файоль (1916)', '14 принципів, 5 функцій'],
          ['Вебер', 'Бюрократична організація'],
          ['Мейо (1924-32)', 'Школа людських відносин (Хоторн)'],
          ['Мескон', '4 функції, сучасна школа']
        ] },

      { section: 'management', kind: 'list', title: '5 рівнів Маслоу (ФБСПС)',
        items: ['Фізіологія', 'Безпека', 'Соціум', 'Повага', 'Самоактуалізація'],
        note: 'Нижні рівні "тримають" верхні — піраміда.' },

      { section: 'management', kind: 'kvp', title: 'Теорії мотивації',
        pairs: [
          ['Маслоу', '5 рівнів потреб'],
          ['Герцберг', 'Гігієнічні vs мотиватори'],
          ['Мак-Грегор', 'X (контроль) vs Y (амбіція)'],
          ['Врум', 'Теорія очікувань'],
          ['Адамс', 'Теорія справедливості']
        ] },

      { section: 'management', kind: 'list', title: 'Стилі лідерства за Левіним',
        items: ['Авторитарний (директивний)', 'Демократичний (співучасний)', 'Ліберальний (вільний)'] },

      { section: 'management', kind: 'kvp', title: 'Орг-структури',
        pairs: [
          ['Лінійна', '1 безпосередній начальник'],
          ['Функціональна', 'За функціями (фінанси, HR, маркетинг)'],
          ['Лінійно-функціональна', 'Гібрид'],
          ['Дивізіональна', 'За продуктами/регіонами'],
          ['Матрична', 'Подвійне підпорядкування (функ+проект)']
        ] },

      { section: 'management', kind: 'list', title: 'SMART (5 фільтрів цілі)',
        items: ['Specific (конкретна)', 'Measurable (вимірна)', 'Achievable (досяжна)', 'Relevant (доречна)', 'Time-bound (терміни)'] },

      { section: 'management', kind: 'kvp', title: 'SWOT — 4 квадрати',
        pairs: [
          ['S — Strengths', 'Сильні сторони (внутрішнє)'],
          ['W — Weaknesses', 'Слабкі сторони (внутрішнє)'],
          ['O — Opportunities', 'Можливості (зовнішнє)'],
          ['T — Threats', 'Загрози (зовнішнє)']
        ],
        note: '"Команда" — внутрішнє (S/W), не threat.' },

      { section: 'management', kind: 'list', title: 'PESTEL (макросередовище)',
        items: ['P — Political', 'E — Economic', 'S — Social', 'T — Technological', 'E — Environmental', 'L — Legal'] },

      { section: 'management', kind: 'kvp', title: 'Горизонти планування',
        pairs: [
          ['Стратегічне', '3-5+ років'],
          ['Тактичне', '1-3 роки'],
          ['Оперативне', '≤ 1 рік (квартал, місяць)']
        ] },

      { section: 'management', kind: 'list', title: 'Lean: 7 видів waste (TIM WOOD)',
        items: ['T — Transport', 'I — Inventory', 'M — Motion', 'W — Waiting', 'O — Overproduction', 'O — Overprocessing', 'D — Defects'] },

      { section: 'management', kind: 'list', title: 'RACI (4 ролі у проекті)',
        items: ['R — Responsible (виконує)', 'A — Accountable (відповідає, рівно 1!)', 'C — Consulted (радить)', 'I — Informed (повідомляють)'] },

      { section: 'management', kind: 'formula', title: 'Ключові формули менеджменту',
        formulas: [
          'ROI = (Прибуток / Інвестиція) × 100%',
          'Span of control: 5-9 (інтелект.) / 15-30 (рутина)',
          'Решітка Блейка-Моутон: 9×9 = 81 стиль'
        ] },

      { section: 'management', kind: 'ascii', title: 'Файоль vs Мескон', asciiKey: 'fayolMeskon' },

      // ---------- МАРКЕТИНГ ----------
      { section: 'marketing', kind: 'list', title: '4P (для товарів)',
        items: ['Product', 'Price', 'Place', 'Promotion'] },

      { section: 'marketing', kind: 'list', title: '7P (для послуг)',
        items: ['Product', 'Price', 'Place', 'Promotion', 'People', 'Process', 'Physical evidence'],
        note: 'Маркер: ресторан, готель, банк, тренер → 7P.' },

      { section: 'marketing', kind: 'list', title: '4C (клієнто-орієнтоване)',
        items: ['Customer needs (замість Product)', 'Cost (замість Price)', 'Convenience (замість Place)', 'Communication (замість Promotion)'] },

      { section: 'marketing', kind: 'list', title: 'AIDA (воронка комунікації)',
        items: ['A — Attention (увага)', 'I — Interest (інтерес)', 'D — Desire (бажання)', 'A — Action (дія)'] },

      { section: 'marketing', kind: 'list', title: 'STP (стратегія ринку)',
        items: ['S — Segmentation (поділ ринку)', 'T — Targeting (вибір сегмента)', 'P — Positioning (себе у голові споживача)'] },

      { section: 'marketing', kind: 'list', title: 'Сегментація — 4 типи',
        items: ['Географічна (регіон, місто)', 'Демографічна (вік, стать, дохід)', 'Психографічна (стиль життя, цінності)', 'Поведінкова (звички, лояльність)'] },

      { section: 'marketing', kind: 'kvp', title: 'Цінові стратегії',
        pairs: [
          ['Skimming', 'Висока ціна → знижуємо (новинки)'],
          ['Penetration', 'Низька ціна → захоплюємо ринок'],
          ['Charm pricing', '9.99 — психологія'],
          ['Premium pricing', 'Висока ціна як ознака якості'],
          ['Cost-plus', 'Собівартість + націнка']
        ] },

      { section: 'marketing', kind: 'kvp', title: 'BCG-матриця (4 квадранти)',
        pairs: [
          ['Зорі', 'Висока частка + високий ріст → інвестуй'],
          ['Дійні корови', 'Висока частка + низький ріст → дій (доїти прибуток)'],
          ['Знаки питання', 'Низька частка + високий ріст → ризикни/позбудься'],
          ['Собаки', 'Низька частка + низький ріст → закривай']
        ] },

      { section: 'marketing', kind: 'list', title: 'Матриця Ансоффа (драбина ризику)',
        items: ['Старе×Старе — Проникнення (найбезпечніше)', 'Старе×Нове — Розвиток ринку', 'Нове×Старе — Розвиток продукту', 'Нове×Нове — Диверсифікація (найризикованіше)'] },

      { section: 'marketing', kind: 'list', title: '5 сил Портера',
        items: ['Загроза нових гравців', 'Загроза замінників', 'Влада постачальників', 'Влада покупців', 'Конкуренція в галузі'] },

      { section: 'marketing', kind: 'formula', title: 'Цифровий маркетинг — формули',
        formulas: [
          'CTR = clicks / impressions × 100%',
          'Conversion rate = conversions / visitors × 100%',
          'CAC = (маркетинг + sales) / нові клієнти',
          'LTV = середній прибуток × тривалість співпраці',
          'Здорова модель: LTV ≥ 3 × CAC',
          'NPS = % промоутерів (9-10) − % детракторів (0-6)'
        ] },

      { section: 'marketing', kind: 'list', title: 'Воронка вмісту (TOFU/MOFU/BOFU)',
        items: ['TOFU (awareness): загальний контент, реклама', 'MOFU (consideration): кейси, порівняння, демо', 'BOFU (decision): пробний період, знижка, sales-дзвінок'] },

      { section: 'marketing', kind: 'list', title: 'Життєвий цикл товару (4 стадії)',
        items: ['Виведення (introduction)', 'Зростання (growth)', 'Зрілість (maturity)', 'Спад (decline)'] },

      { section: 'marketing', kind: 'kvp', title: 'B2B vs B2C',
        pairs: [
          ['Цикл продажу', 'B2B довгий / B2C короткий'],
          ['Прийняття рішення', 'B2B група (DMU) / B2C індивід'],
          ['Середній чек', 'B2B високий / B2C низький'],
          ['Маркетинг', 'B2B контент, ROI / B2C емоції, бренд']
        ] },

      { section: 'marketing', kind: 'ascii', title: '4P маркетинг-міксу', asciiKey: 'marketingP4' },

      // ---------- ПІДПРИЄМНИЦТВО ----------
      { section: 'entrepreneur', kind: 'kvp', title: 'ФОП — 3 групи (Україна, на 2026)',
        pairs: [
          ['1 група', 'до 167 МЗП (~1,44 млн грн), без працівників, рітейл/побут'],
          ['2 група', 'до 834 МЗП (~7,21 млн грн), до 10 працівників, рітейл/послуги'],
          ['3 група', 'до 1167 МЗП (~10,1 млн грн), без обмежень за персоналом — найгнучкіша'],
          ['МЗП 2026', '8647 грн (з 1 січня)']
        ] },

      { section: 'entrepreneur', kind: 'list', title: 'Бізнес-план — 7 розділів',
        items: ['Резюме', 'Опис бізнесу', 'Аналіз ринку', 'Маркетинг-план', 'Виробничий план', 'Фінансовий план', 'Аналіз ризиків'] },

      { section: 'entrepreneur', kind: 'list', title: 'AARRR — 5R пірата (метрики стартапу)',
        items: ['A — Acquisition (залучили)', 'A — Activation (попробували)', 'R — Retention (повернулися)', 'R — Revenue (заплатили)', 'R — Referral (порекомендували)'] },

      { section: 'entrepreneur', kind: 'list', title: 'BMC — Business Model Canvas (9 блоків)',
        items: ['Customer Segments', 'Value Propositions', 'Channels', 'Customer Relationships', 'Revenue Streams', 'Key Resources', 'Key Activities', 'Key Partnerships', 'Cost Structure'] },

      { section: 'entrepreneur', kind: 'list', title: 'Стадії венчуру',
        items: ['Pre-seed (ідея, $50K-500K)', 'Seed (MVP, $500K-3M)', 'Series A (PMF, $3M-15M)', 'Series B (масштаб, $15M-50M)', 'Series C+ (ринок)', 'Exit (M&A або IPO)'] },

      { section: 'entrepreneur', kind: 'formula', title: 'Ключові формули підприємця',
        formulas: [
          'Q беззбитковості = FC / (P − VC)',
          'Runway (місяці) = Cash / Burn rate',
          'Маржа = (P − VC) / P',
          'Маркап = (P − VC) / VC',
          'NPV = Σ CFt / (1+r)^t − I0',
          'NWC = CA − CL',
          'IRR = ставка, де NPV = 0'
        ] },

      { section: 'entrepreneur', kind: 'kvp', title: '3 фінансові звіти — "три мови"',
        pairs: [
          ['P&L (Income Statement)', 'Прибутковість за період'],
          ['Balance Sheet', 'Багатство на дату (активи, пасиви)'],
          ['Cash Flow', 'Живі гроші (надходження-видачі)']
        ] },

      { section: 'entrepreneur', kind: 'kvp', title: 'Стартап vs Малий бізнес',
        pairs: [
          ['Стартап', 'Шукає МАСШТАБОВАНУ модель (10×, 100×)'],
          ['Малий бізнес', 'Стабільний дохід для власника'],
          ['Фінансування', 'Стартап → VC, ангели. Малий → банк, свої'],
          ['Exit', 'Стартап → IPO/M&A. Малий → продаж власності']
        ] },

      { section: 'entrepreneur', kind: 'kvp', title: 'Класифікація приватних стартапів за оцінкою',
        pairs: [
          ['Unicorn', '$1+ млрд (термін Айлін Лі, 2013)'],
          ['Decacorn', '$10+ млрд (Stripe, OpenAI)'],
          ['Hectocorn', '$100+ млрд (приватні: ByteDance, SpaceX)'],
          ['Не плутай', 'Apple, Aramco — публічні, не hectocorn']
        ] },

      { section: 'entrepreneur', kind: 'list', title: 'Юридичні форми бізнесу (Україна)',
        items: ['ФОП (фізична особа-підприємець)', 'ТОВ (товариство з обмеженою відповідальністю)', 'АТ (акціонерне товариство)', 'ПрАТ / ПАТ (приватне / публічне)', 'ПП (приватне підприємство)', 'Кооператив'] },

      { section: 'entrepreneur', kind: 'note', title: 'Антипастка: Cash > Profit',
        text: 'Можна мати "прибуток" по P&L, але збанкрутувати без cash. У короткому горизонті cash flow важливіший за прибуток. Класична причина смерті прибуткових компаній.' },

      { section: 'entrepreneur', kind: 'note', title: 'PMF (Product-Market Fit)',
        text: 'Якщо клієнти самі рекомендують і retention росте без реклами — є PMF. Якщо доводиться "тягнути" кожного — ще ні. До PMF не масштабуй.' }

    ]
  };
})();
