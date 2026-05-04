/* course/efvv-it/03-databases.js — Бази та сховища даних */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['databases'] = {
    key: 'databases',
    title: 'Бази даних та SQL',
    subtitle: '10-14% завдань (~17 з 140) — другий найбільший розділ після math',
    estimatedMinutes: 70,
    sections: [

      {
        type: 'intro',
        title: '1. Що це і навіщо',
        lead: 'База даних — структуроване сховище інформації. SQL — стандартна мова запитів до реляційних БД.',
        body: [
          { type: 'p', text: '<strong>Чому це важливо:</strong> 99% бізнес-додатків працюють з БД. Знання SQL — must-have для будь-якого розробника / аналітика / data scientist.' },
          { type: 'p', text: '<strong>Що тут перевіряють:</strong> 1) основи SQL (SELECT, JOIN, GROUP BY), 2) реляційну модель (PK, FK, нормалізацію), 3) транзакції і ACID, 4) NoSQL vs RDBMS, 5) індекси і їх вплив на performance.' },
          { type: 'p', text: '<strong>Стратегія:</strong> запам\'ятати 4 типи JOIN, 3 нормальні форми, ACID, основні SQL-команди. Прорішати ~20 SQL-запитів до різних схем.' }
        ],
        exam_relevance: '~17 завдань на варіант. Усі single-choice. Знання SQL гарантує мінімум 12-15 балів.'
      },

      {
        type: 'map',
        title: '2. Карта понять',
        items: [
          { name: 'SQL команди', short: 'SELECT, INSERT, UPDATE, DELETE, CREATE, DROP' },
          { name: 'JOIN', short: 'INNER, LEFT, RIGHT, FULL OUTER, CROSS' },
          { name: 'Ключі', short: 'PRIMARY, FOREIGN, UNIQUE, CHECK' },
          { name: 'Нормалізація', short: '1NF, 2NF, 3NF, BCNF' },
          { name: 'ACID', short: 'Atomicity, Consistency, Isolation, Durability' },
          { name: 'Реляційна алгебра', short: 'σ, π, ∪, ∩, ⋈' },
          { name: 'Індекси', short: 'B-tree, Hash, прискорення SELECT' },
          { name: 'NoSQL', short: 'Document, Key-Value, Graph, Column' }
        ]
      },

      {
        type: 'concepts',
        title: '3. Ключові концепції',
        concepts: [
          {
            name: 'Реляційна БД',
            def: 'БД з даних у вигляді таблиць (relations). Кожен рядок — запис, кожна колонка — атрибут. Стандарт з 1970-х (E.F. Codd).',
            example: 'Таблиця users: id (PK), name, email, age. Рядки — конкретні користувачі.',
            note: 'Приклади: PostgreSQL, MySQL, SQLite, Oracle, SQL Server. Усі підтримують SQL.'
          },
          {
            name: 'PRIMARY KEY (PK)',
            def: 'Унікально ідентифікує кожен рядок. NOT NULL і UNIQUE. Один на таблицю (може бути композитний з кількох колонок).',
            example: 'id INT PRIMARY KEY AUTO_INCREMENT. Або UUID. Або композитний: PRIMARY KEY (order_id, product_id).'
          },
          {
            name: 'FOREIGN KEY (FK)',
            def: 'Колонка, що посилається на PK іншої таблиці. Забезпечує посилальну цілісність — не можна вставити запис, що посилається на неіснуючий PK.',
            example: 'У orders колонка customer_id REFERENCES customers(id). Видалити customer без orders → залежить від ON DELETE правила.',
            note: 'ON DELETE CASCADE — автоматично видаляє пов\'язані записи. ON DELETE RESTRICT — забороняє видалення.'
          },
          {
            name: 'SELECT — запит даних',
            def: 'Найважливіша команда SQL. Структура: SELECT cols FROM table WHERE cond GROUP BY ... HAVING ... ORDER BY ... LIMIT n.',
            asciiInline:
              'SELECT name, age\n' +
              'FROM users\n' +
              'WHERE age > 18\n' +
              'ORDER BY age DESC\n' +
              'LIMIT 10;\n' +
              '\n' +
              '→ повертає 10 найстарших дорослих, відсортованих за віком (спадаюче)'
          },
          {
            name: 'JOIN — об\'єднання таблиць',
            def: '4 типи: INNER (тільки матчі), LEFT (всі ліві + матчі), RIGHT (всі праві + матчі), FULL OUTER (всі з обох).',
            asciiInline:
              'orders                  customers\n' +
              '┌────┬─────────┐        ┌────┬─────────┐\n' +
              '│ id │ cust_id │        │ id │ name    │\n' +
              '├────┼─────────┤        ├────┼─────────┤\n' +
              '│  1 │   10    │        │ 10 │ Alice   │\n' +
              '│  2 │   20    │        │ 20 │ Bob     │\n' +
              '│  3 │   99    │        │ 30 │ Carol   │\n' +
              '└────┴─────────┘        └────┴─────────┘\n' +
              '\n' +
              'INNER JOIN ON orders.cust_id = customers.id:\n' +
              '  (1, Alice), (2, Bob)              ← тільки матчі\n' +
              '\n' +
              'LEFT JOIN orders → customers:\n' +
              '  (1, Alice), (2, Bob), (3, NULL)   ← усі orders зберігаються\n' +
              '\n' +
              'RIGHT JOIN orders → customers:\n' +
              '  (1, Alice), (2, Bob), (NULL, Carol) ← усі customers зберігаються'
          },
          {
            name: 'GROUP BY + агрегатні функції',
            def: 'Групує рядки за значенням колонки. З агрегатами: COUNT, SUM, AVG, MIN, MAX. WHERE фільтрує до групування, HAVING — після.',
            example: 'SELECT department, AVG(salary) FROM employees GROUP BY department HAVING AVG(salary) > 50000;',
            note: 'WHERE — для рядків. HAVING — для груп. Не плутай.'
          },
          {
            name: 'Нормальні форми',
            def: '1NF: атомарні значення. 2NF: 1NF + жодне неключове не залежить від ЧАСТИНИ складеного PK. 3NF: 2NF + без транзитивних залежностей. BCNF: жорсткіше за 3NF.',
            asciiInline:
              '1NF: атомарні значення (немає списків/JSON у клітинці)\n' +
              '2NF: 1NF + повна залежність від PK\n' +
              '3NF: 2NF + без транзитивних (A→B, B→C → A→C через B)\n' +
              'BCNF: 3NF + кожна нетривіальна залежність — від кандидатного ключа',
            note: 'Більшість реальних схем зупиняються на 3NF або BCNF.'
          },
          {
            name: 'ACID — гарантії транзакцій',
            def: 'A — Atomicity (усе або нічого). C — Consistency (дані завжди валідні). I — Isolation (транзакції не бачать одна одну). D — Durability (після commit зберігаються).',
            example: 'Переказ грошей: списати з A і додати до B. Якщо одна частина впаде — ROLLBACK скасовує обидві. Гарантує Atomicity.',
            note: 'NoSQL часто жертвує ACID на користь BASE (Basically Available, Soft state, Eventual consistency).'
          },
          {
            name: 'INDEX — прискорення SELECT',
            def: 'B-tree структура для швидкого пошуку. SELECT WHERE age = 25 — без index O(n), з index O(log n).',
            example: 'CREATE INDEX idx_users_email ON users(email); — швидкий пошук за email.',
            note: 'Trade-off: швидший SELECT, повільніший INSERT/UPDATE (треба оновлювати index). Часто на колонки в WHERE/JOIN/ORDER BY.'
          },
          {
            name: 'Реляційна алгебра',
            def: 'Математична основа SQL. σ (selection — WHERE), π (projection — SELECT cols), ∪ (union), ∩ (intersect), × (cartesian), ⋈ (join).',
            asciiInline:
              'σ (selection)    ↔ WHERE\n' +
              'π (projection)   ↔ SELECT cols\n' +
              '∪ (union)        ↔ UNION\n' +
              '∩ (intersection) ↔ INTERSECT\n' +
              '− (difference)   ↔ EXCEPT / MINUS\n' +
              '× (Cartesian)    ↔ CROSS JOIN\n' +
              '⋈ (join)          ↔ INNER JOIN'
          },
          {
            name: 'NoSQL — типи',
            def: '1) Document (MongoDB) — JSON-подібні документи. 2) Key-Value (Redis) — пара ключ→значення. 3) Column (Cassandra) — для big data. 4) Graph (Neo4j) — вузли і зв\'язки.',
            example: 'MongoDB: { "name": "Alice", "age": 25, "tags": ["admin", "dev"] }. Гнучка схема.',
            note: 'NoSQL — для масштабування і гнучкості. RDBMS — для ACID і складних JOINs.'
          },
          {
            name: 'CAP теорема',
            def: 'Розподілена БД може гарантувати лише 2 з 3: Consistency, Availability, Partition tolerance. При network partition обираємо C або A.',
            example: 'CP: MongoDB, HBase. AP: Cassandra, DynamoDB. CA — рідкісне (без partitions).',
            note: 'Eric Brewer (2000). Базис для розуміння distributed systems.'
          },
          {
            name: 'Транзакції: BEGIN, COMMIT, ROLLBACK',
            def: 'BEGIN запускає транзакцію. COMMIT фіксує зміни. ROLLBACK скасовує. Дозволяє атомарну роботу з кількома операціями.',
            example: 'BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT;'
          },
          {
            name: 'Materialized View',
            def: 'Кешований результат запиту, фізично збережений. Швидкий SELECT, але потребує оновлення (REFRESH) при змінах даних.',
            example: 'CREATE MATERIALIZED VIEW sales_by_month AS SELECT month, SUM(amount) FROM orders GROUP BY month;',
            note: 'Звичайна VIEW виконує запит при кожному SELECT. Materialized — лише при REFRESH.'
          }
        ]
      },

      {
        type: 'examples',
        title: '4. Розв\'язані приклади',
        examples: [
          {
            title: 'INNER JOIN — що повертає',
            prompt: 'Що повертає INNER JOIN між orders і customers по customer_id?',
            steps: [
              'INNER JOIN об\'єднує лише ті рядки, де є матч у обох таблицях.',
              'Якщо order має cust_id, якого немає в customers → відкидається.',
              'Якщо customer без orders → також відкидається.'
            ],
            answer: '<strong>Тільки рядки з матчами в обох таблицях</strong>',
            lesson: 'INNER — перетин. LEFT — усі ліві + матчі. FULL OUTER — усе з обох.'
          },
          {
            title: 'Нормальна форма — приклад порушення',
            prompt: 'У таблиці students є колонка hobbies зі значеннями типу "swimming, reading, chess". Яка нормальна форма порушена?',
            steps: [
              'Перша нормальна форма (1NF) вимагає АТОМАРНИХ значень.',
              '"swimming, reading, chess" — НЕ атомарне (це список).',
              'Порушено 1NF.',
              'Розв\'язок: створити окрему таблицю student_hobbies (student_id, hobby) і робити JOIN.'
            ],
            answer: '<strong>1NF (перша нормальна форма)</strong>',
            lesson: 'Списки/JSON у клітинці = порушення 1NF. Завжди розбивай у окрему таблицю many-to-many.'
          },
          {
            title: 'ACID — Atomicity на прикладі',
            prompt: 'Переказ 100 грн з рахунку A на рахунок B. Що гарантує Atomicity?',
            steps: [
              'Atomicity = усе або нічого.',
              'Транзакція має 2 операції: списати з A, додати до B.',
              'Якщо одна впаде (наприклад, після списання, до додавання) — Rollback скасовує всі.',
              'Гроші не зникають і не дублюються.'
            ],
            answer: '<strong>Або обидва UPDATE виконуються, або жоден</strong>',
            lesson: 'Без Atomicity — фінансові БД були б катастрофою. ACID — не для забави.'
          },
          {
            title: 'WHERE vs HAVING',
            prompt: 'Знайти департаменти з середньою зарплатою > 50K. Що використати — WHERE чи HAVING?',
            steps: [
              'WHERE фільтрує РЯДКИ до GROUP BY.',
              'HAVING фільтрує ГРУПИ (з агрегатами) після GROUP BY.',
              'Тут "середня зарплата" — агрегат, отже HAVING.'
            ],
            answer: '<strong>HAVING AVG(salary) > 50000</strong>',
            lesson: 'WHERE — для рядків. HAVING — для груп з агрегатами. Запам\'ятай порядок: WHERE → GROUP BY → HAVING → ORDER BY.'
          },
          {
            title: 'Index — коли допомагає',
            prompt: 'Чи допоможе INDEX на колонці X для запиту SELECT * FROM t WHERE UPPER(X) = \'ABC\'?',
            steps: [
              'Index зберігає значення X у відсортованому B-tree.',
              'Але WHERE використовує UPPER(X) — функцію.',
              'БД не може використати index на оригінальному X, бо запит шукає UPPER(X).',
              'Result: full table scan.'
            ],
            answer: '<strong>Ні, бо функція в WHERE робить index непридатним</strong>',
            lesson: 'Уникай функцій у WHERE для indexed колонок. Або створюй functional index: CREATE INDEX ON t (UPPER(X)).'
          }
        ]
      },

      {
        type: 'models',
        title: '5. Ментальні моделі',
        models: [
          {
            name: 'Реляційна модель = математичні множини',
            description: 'Таблиця = множина рядків. JOIN = декартів добуток + selection. Це не випадково — Codd використовував set theory.',
            when_to_use: 'Розуміння JOIN і реляційної алгебри'
          },
          {
            name: 'Index = алфавітний показник',
            description: 'Index прискорює пошук, але треба підтримувати при змінах. Як алфавітний показник у книзі — корисний для пошуку, але треба оновлювати при додаванні розділів.',
            when_to_use: 'Питання про продуктивність'
          },
          {
            name: 'ACID = банківські гарантії',
            description: 'Уявляй БД як банк. Atomicity = переказ або весь, або жоден. Consistency = баланси правильні. Isolation = транзакції не бачать частково завершених. Durability = після commit гроші не зникнуть.',
            when_to_use: 'Питання про транзакції'
          },
          {
            name: 'NoSQL = когортний інструмент',
            description: 'NoSQL не "краще" RDBMS. Це інший інструмент для специфічних задач: масштаб, гнучка схема, графи. Для більшості бізнес-додатків — RDBMS.',
            when_to_use: 'Питання про вибір БД'
          },
          {
            name: 'CAP — обмеження природи',
            description: 'Не "вибір дизайну", а математичний факт. Якщо мережа розпадається на дві частини, мусиш обрати: показати неактуальні дані (sacrifice C) або не відповідати (sacrifice A).',
            when_to_use: 'Distributed systems'
          }
        ]
      },

      {
        type: 'mistakes',
        title: '6. Топ-10 типових помилок',
        mistakes: [
          { wrong: 'INNER JOIN повертає всі рядки', why: 'INNER — лише матчі. Решта відкидається.', correct: 'INNER → перетин. LEFT/RIGHT → асиметричний. FULL OUTER → усе з обох.' },
          { wrong: 'WHERE для агрегатних умов', why: 'WHERE до групування, не може містити COUNT/SUM/AVG.', correct: 'Для умов на агрегати — HAVING.' },
          { wrong: 'PK може бути NULL', why: 'PK = unique + NOT NULL. NULL не може ідентифікувати рядок.', correct: 'PK завжди NOT NULL і UNIQUE.' },
          { wrong: 'COUNT(*) і COUNT(col) однакові', why: 'COUNT(*) рахує всі рядки. COUNT(col) ігнорує NULL у col.', correct: 'COUNT(*) — усі. COUNT(col) — лише NOT NULL у col.' },
          { wrong: 'DELETE і TRUNCATE — те саме', why: 'DELETE — рядок-за-рядком, можна WHERE, можна ROLLBACK. TRUNCATE — швидке очищення без WHERE, часто без rollback.', correct: 'DELETE для частини. TRUNCATE — для повного очищення.' },
          { wrong: 'NoSQL завжди швидше', why: 'NoSQL швидше для специфічних задач. Для складних JOINs — повільніше за RDBMS.', correct: 'Залежить від задачі. RDBMS відмінні для transactional systems.' },
          { wrong: 'Index пришвидшує все', why: 'Тільки SELECT з indexed колонками. INSERT/UPDATE сповільнюються.', correct: 'Index = trade-off. Створюй на колонки для WHERE/JOIN/ORDER BY.' },
          { wrong: 'NULL = NULL → TRUE', why: 'NULL = NULL → NULL (не TRUE!). Це особливість SQL.', correct: 'Перевіряй через IS NULL, не = NULL.' },
          { wrong: 'Foreign key обов\'язковий', why: 'FK — опціональний для забезпечення цілісності. Можна обійтися без нього (але втратиш гарантії).', correct: 'FK рекомендований, але технічно не обов\'язковий.' },
          { wrong: 'JOIN без ON = INNER JOIN', why: 'JOIN/INNER JOIN без ON — це CROSS JOIN (декартів добуток).', correct: 'Завжди вказуй ON. Інакше отримаєш m·n рядків.' }
        ]
      },

      {
        type: 'reference',
        title: '7. Шпаргалка',
        formulas: [
          { name: 'Порядок виконання SELECT', eq: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT', notes: 'не порядок написання!' },
          { name: 'INNER JOIN', eq: 'тільки матчі', notes: 'a ∩ b' },
          { name: 'LEFT JOIN', eq: 'усі a + матчі b', notes: 'a + (a ∩ b)' },
          { name: 'CROSS JOIN', eq: 'm × n', notes: 'декартів добуток' },
          { name: 'PK', eq: 'UNIQUE + NOT NULL', notes: 'один на таблицю' },
          { name: 'FK', eq: 'REFERENCES other(pk)', notes: 'посилальна цілісність' },
          { name: 'ACID', eq: 'Atomicity, Consistency, Isolation, Durability', notes: 'транзакції' },
          { name: 'CAP', eq: 'Consistency, Availability, Partition (2 з 3)', notes: 'розподілені БД' }
        ],
        tables: [
          {
            title: 'JOIN-операції',
            headers: ['JOIN', 'Що повертає', 'Приклад'],
            rows: [
              ['INNER', 'Тільки рядки з матчами', 'orders + customers де є customer'],
              ['LEFT', 'Усі ліві + матчі правих (NULL)', 'усі orders, навіть без customer'],
              ['RIGHT', 'Усі праві + матчі лівих', 'усі customers, навіть без orders'],
              ['FULL OUTER', 'Усі з обох (NULL де немає)', 'усе разом'],
              ['CROSS', 'm × n', 'декартів']
            ]
          },
          {
            title: 'Реляційна алгебра ↔ SQL',
            headers: ['Алгебра', 'SQL', 'Приклад'],
            rows: [
              ['σ (selection)', 'WHERE', 'σ_age>18(users)'],
              ['π (projection)', 'SELECT cols', 'π_name(users)'],
              ['∪ (union)', 'UNION', 'A ∪ B'],
              ['∩ (intersect)', 'INTERSECT', 'A ∩ B'],
              ['− (difference)', 'EXCEPT / MINUS', 'A − B'],
              ['× (Cartesian)', 'CROSS JOIN', 'A × B'],
              ['⋈ (join)', 'INNER JOIN', 'A ⋈ B']
            ]
          },
          {
            title: 'NoSQL типи',
            headers: ['Тип', 'Приклад', 'Use case'],
            rows: [
              ['Document', 'MongoDB, CouchDB', 'Гнучка схема, JSON-дані'],
              ['Key-Value', 'Redis, DynamoDB', 'Кеш, session, real-time'],
              ['Column', 'Cassandra, HBase', 'Big data, analytics'],
              ['Graph', 'Neo4j, ArangoDB', 'Зв\'язки, social network']
            ]
          }
        ]
      },

      {
        type: 'practice',
        title: '8. Тренування (12 запитань)',
        questions: [
          { difficulty: 'легко', prompt: 'Що означає PK у SQL?', answer: '<strong>Primary Key</strong> — унікально ідентифікує рядок, NOT NULL', explanation: 'Один на таблицю. Може бути композитним.' },
          { difficulty: 'легко', prompt: 'Команда для додавання рядка в таблицю?', answer: '<strong>INSERT INTO</strong>', explanation: 'INSERT INTO table (cols) VALUES (...)' },
          { difficulty: 'легко', prompt: 'Якій нормальній формі відповідає атомарність значень?', answer: '<strong>1NF</strong>', explanation: 'Перша нормальна форма — атомарні значення, без списків у клітинці.' },
          { difficulty: 'середньо', prompt: 'INNER JOIN ON A.id = B.a_id повертає...', answer: '<strong>Лише рядки з матчами в обох таблицях</strong>', explanation: 'Інші рядки відкидаються. Для збереження "лівих" — LEFT JOIN.' },
          { difficulty: 'середньо', prompt: 'WHERE або HAVING для умови COUNT(*) > 10?', answer: '<strong>HAVING</strong>', explanation: 'HAVING — для агрегатів після GROUP BY. WHERE — для рядків до групування.' },
          { difficulty: 'середньо', prompt: 'Що означає C в ACID?', answer: '<strong>Consistency</strong> (узгодженість)', explanation: 'Дані завжди валідні згідно з constraints. Інші: Atomicity, Isolation, Durability.' },
          { difficulty: 'середньо', prompt: 'Index прискорює яку команду?', answer: '<strong>SELECT</strong> (з WHERE/JOIN/ORDER BY)', explanation: 'Сповільнює INSERT/UPDATE/DELETE (треба оновлювати index).' },
          { difficulty: 'середньо', prompt: 'NULL = NULL → ?', answer: '<strong>NULL</strong> (не TRUE!)', explanation: 'Особливість SQL. Для перевірки на NULL — IS NULL.' },
          { difficulty: 'середньо', prompt: 'COUNT(*) vs COUNT(col)?', answer: '<strong>COUNT(*) рахує всі рядки. COUNT(col) ігнорує NULL у col.</strong>', explanation: 'Різниця коли в col є NULLи.' },
          { difficulty: 'складно', prompt: 'CAP теорема: при partition, що жертвуємо?', answer: '<strong>Або Consistency, або Availability</strong>', explanation: 'Не можна мати C, A і P одночасно. CP бази (MongoDB) → дані актуальні, але можуть бути недоступні. AP бази (Cassandra) → завжди доступні, але можуть показати застарілі дані.' },
          { difficulty: 'складно', prompt: 'Materialized view проти звичайної view?', answer: '<strong>Materialized — фізично кешовано, швидке читання, потребує REFRESH. Звичайна — виконує запит при кожному SELECT.</strong>', explanation: 'Materialized view — для важких аналітичних запитів, які не мають бути актуальними щомиті.' },
          { difficulty: 'складно', prompt: 'Чи допоможе index на колонці X для WHERE LOWER(X) = \'abc\'?', answer: '<strong>Ні</strong>', explanation: 'Функція в WHERE робить звичайний index непридатним. Потрібен functional index: CREATE INDEX ON t (LOWER(X)).' }
        ]
      },

      /* ===== 9. РІВНІ ІЗОЛЯЦІЇ ТРАНЗАКЦІЙ ===== */
      {
        type: 'concepts',
        title: '9. Рівні ізоляції транзакцій (Transaction Isolation Levels)',
        lead: 'ANSI SQL визначає 4 рівні ізоляції з різним балансом між безпекою і продуктивністю. На іспиті — типове питання "який рівень допускає phantom reads?".',
        concepts: [
          {
            name: '3 типи проблем при паралельних транзакціях',
            def: 'Проблеми, які виникають коли кілька транзакцій працюють одночасно з одними даними.',
            asciiInline:
              '1. DIRTY READ (брудне читання)\n' +
              '   Транзакція T1 змінила X, ще НЕ commit-нула.\n' +
              '   T2 прочитала ці зміни. T1 robi rollback → T2 має\n' +
              '   неконсистентні дані.\n' +
              '\n' +
              '   T1: UPDATE X = 100   ──────┐\n' +
              '   T2:                          READ X (= 100, "брудно")\n' +
              '   T1: ROLLBACK           ──────────────┘\n' +
              '   T2 уже працює з вигаданими 100.\n' +
              '\n' +
              '2. NON-REPEATABLE READ (неповторюване читання)\n' +
              '   T1 читає X = 50. T2 update X на 70 і commit.\n' +
              '   T1 знову читає X у тій самій транзакції — = 70.\n' +
              '   "Той самий рядок дав різні значення".\n' +
              '\n' +
              '3. PHANTOM READ (фантомне читання)\n' +
              '   T1: SELECT * FROM users WHERE age > 30 → 5 рядків.\n' +
              '   T2: INSERT новий user (age=35) і commit.\n' +
              '   T1 повторює запит → 6 рядків.\n' +
              '   "Той самий запит дав різний НАБІР рядків".'
          },
          {
            name: '4 рівні ізоляції ANSI SQL',
            def: 'Рівні ізоляції — компроміс безпека ↔ продуктивність. Чим вищий — тим менше проблем, але повільніше.',
            asciiInline:
              '┌────────────────────┬──────────┬──────────────┬──────────┐\n' +
              '│ Рівень              │ Dirty    │ Non-rep.     │ Phantom  │\n' +
              '│                     │ Read     │ Read         │ Read     │\n' +
              '├────────────────────┼──────────┼──────────────┼──────────┤\n' +
              '│ READ UNCOMMITTED    │ − можливе │ − можливе    │ − можливе│\n' +
              '│ (найслабший)         │           │              │          │\n' +
              '├────────────────────┼──────────┼──────────────┼──────────┤\n' +
              '│ READ COMMITTED      │ + нема    │ − можливе    │ − можливе│\n' +
              '│ (за замовч. PG/Ora) │           │              │          │\n' +
              '├────────────────────┼──────────┼──────────────┼──────────┤\n' +
              '│ REPEATABLE READ     │ + нема    │ + нема       │ − можливе│\n' +
              '│ (за замовч. MySQL)  │           │              │          │\n' +
              '├────────────────────┼──────────┼──────────────┼──────────┤\n' +
              '│ SERIALIZABLE        │ + нема    │ + нема       │ + нема   │\n' +
              '│ (найсуворіший)      │           │              │          │\n' +
              '└────────────────────┴──────────┴──────────────┴──────────┘\n' +
              '\n' +
              'Принцип: чим вищий рівень — тим більше блокувань → повільніше,\n' +
              'але менше аномалій.',
            note: 'Postgres і Oracle дефолт — READ COMMITTED (баланс). MySQL дефолт — REPEATABLE READ. SERIALIZABLE — лише там, де data integrity критична (банки, медицина).'
          },
          {
            name: 'CTE — Common Table Expressions (WITH)',
            def: 'Іменоване підвибірне query, що використовується далі у головному. Полегшує читання складних запитів. Підтримує рекурсію (WITH RECURSIVE).',
            asciiInline:
              'Без CTE (вкладено):\n' +
              ' SELECT * FROM (\n' +
              '   SELECT user_id, SUM(amount) as total\n' +
              '   FROM orders\n' +
              '   GROUP BY user_id\n' +
              ' ) sub\n' +
              ' WHERE total > 1000;\n' +
              '\n' +
              'З CTE (читабельно):\n' +
              ' WITH user_totals AS (\n' +
              '   SELECT user_id, SUM(amount) as total\n' +
              '   FROM orders\n' +
              '   GROUP BY user_id\n' +
              ' )\n' +
              ' SELECT * FROM user_totals WHERE total > 1000;\n' +
              '\n' +
              'Рекурсивна CTE (обхід дерева, наприклад, ієрархія працівників):\n' +
              ' WITH RECURSIVE org AS (\n' +
              '   SELECT id, name, manager_id, 1 as level\n' +
              '   FROM employees WHERE manager_id IS NULL  -- база\n' +
              '   UNION ALL\n' +
              '   SELECT e.id, e.name, e.manager_id, o.level + 1\n' +
              '   FROM employees e JOIN org o ON e.manager_id = o.id\n' +
              ' )\n' +
              ' SELECT * FROM org;',
            note: 'CTE компілюється так само, як subquery, тому продуктивність ідентична. Різниця — у читабельності і можливості рекурсії.'
          },
          {
            name: 'Window functions — ROW_NUMBER, RANK, LAG, LEAD',
            def: 'Виконують обчислення над "вікном" рядків, не агрегуючи їх. На відміну від GROUP BY — зберігають усі рядки.',
            asciiInline:
              'Приклад: ROW_NUMBER для нумерації найкращих клієнтів:\n' +
              '\n' +
              ' SELECT name, total,\n' +
              '   ROW_NUMBER() OVER (ORDER BY total DESC) as rn\n' +
              ' FROM customers;\n' +
              '\n' +
              ' Результат:\n' +
              '  name      | total | rn\n' +
              '  ──────────────────────\n' +
              '  Анна       | 5000  | 1\n' +
              '  Богдан     | 4000  | 2\n' +
              '  Віктор     | 3000  | 3\n' +
              '\n' +
              'Без агрегації — усі рядки збережено!\n' +
              '\n' +
              'Інші window functions:\n' +
              ' ROW_NUMBER() — унікальний номер по порядку\n' +
              ' RANK()       — ранг (рівні значення → той же ранг, наступний пропуск)\n' +
              ' DENSE_RANK() — ранг без пропусків\n' +
              ' LAG(col, n)  — значення з n-го попереднього рядка\n' +
              ' LEAD(col, n) — значення з n-го наступного рядка\n' +
              ' SUM/AVG OVER — агрегати без втрати рядків (running total)\n' +
              '\n' +
              'PARTITION BY — групи всередині window:\n' +
              ' ROW_NUMBER() OVER (PARTITION BY country ORDER BY total DESC)\n' +
              ' → нумерує найкращих клієнтів ОКРЕМО ДЛЯ КОЖНОЇ КРАЇНИ.',
            note: 'Дуже потужні: дозволяють у одному запиті зробити те, для чого раніше потрібні були self-joins і subqueries. Стандарт для аналітики.'
          },
          {
            name: 'Subqueries: IN / EXISTS / correlated',
            def: '3 типи підзапитів. Різниця у продуктивності і поведінці.',
            asciiInline:
              '1. IN — чи є значення у списку\n' +
              ' SELECT * FROM products\n' +
              ' WHERE category_id IN (\n' +
              '   SELECT id FROM categories WHERE active = true\n' +
              ' );\n' +
              '\n' +
              '2. EXISTS — чи існує хоч один матч\n' +
              ' SELECT * FROM products p\n' +
              ' WHERE EXISTS (\n' +
              '   SELECT 1 FROM categories c\n' +
              '   WHERE c.id = p.category_id AND c.active = true\n' +
              ' );\n' +
              '\n' +
              '3. CORRELATED subquery — посилається на зовнішню\n' +
              ' SELECT name, salary,\n' +
              '   (SELECT AVG(salary) FROM employees e2\n' +
              '    WHERE e2.dept_id = e1.dept_id) as dept_avg\n' +
              ' FROM employees e1;\n' +
              '\n' +
              'Продуктивність: EXISTS зазвичай швидше за IN для великих наборів,\n' +
              'бо зупиняється на першому матчі. Correlated — найповільніше,\n' +
              'але іноді єдине рішення.'
          },
          {
            name: 'Sharding, replication, partitioning',
            def: '3 техніки масштабування БД. Часто плутають.',
            asciiInline:
              'PARTITIONING (партиціонування) — РОЗБИВКА однієї таблиці на частини\n' +
              'у МЕЖАХ ОДНОГО сервера. За датою, регіоном, hash.\n' +
              ' • Прискорює запити (сканує лише потрібну партицію)\n' +
              ' • НЕ масштабує далі однієї машини\n' +
              '\n' +
              'REPLICATION (реплікація) — КОПІЇ ТІЄЇ САМОЇ БД на кількох серверах.\n' +
              ' • Master-Slave: пишемо в master, читаємо з slaves (read scaling)\n' +
              ' • Master-Master: пишемо в обидва (складна синхронізація)\n' +
              ' • НЕ збільшує write capacity, лише доступність + read scaling\n' +
              '\n' +
              'SHARDING — РОЗБИВКА даних між кількома серверами\n' +
              '(різні шарди тримають РІЗНІ дані).\n' +
              ' • За user_id (наприклад, перші 1М на shard1, наступні на shard2)\n' +
              ' • Збільшує write capacity (кожен shard приймає писання)\n' +
              ' • Складність: cross-shard joins, ребалансування',
            note: 'Стартапи: 1) спочатку — vertical scaling (більший сервер); 2) потім — replication для read scaling; 3) лише при дуже великих обсягах — sharding.'
          },
          {
            name: 'BCNF, 4НФ, 5НФ — глибша нормалізація',
            def: 'Рідкісні випадки нормалізації, що ВИХОДЯТЬ за межі 3НФ.',
            asciiInline:
              'BCNF (Boyce-Codd Normal Form) — суворіша 3НФ.\n' +
              ' Кожна нетривіальна функціональна залежність має\n' +
              ' супер-ключ зліва. Усуває аномалії, які 3НФ ще лишає.\n' +
              ' \n' +
              ' Приклад порушення BCNF:\n' +
              '  Таблиця: (Студент, Курс, Викладач)\n' +
              '  Залежності: Студент+Курс → Викладач,\n' +
              '             Викладач → Курс (один викладач — один курс)\n' +
              '  Залежність "Викладач → Курс" має не-supkey зліва — порушення.\n' +
              '\n' +
              '4НФ (Fourth Normal Form) — усуває багатозначні залежності (MVD).\n' +
              ' Якщо одна сутність має два незалежних "багатозначних" атрибути.\n' +
              '\n' +
              '5НФ (Fifth Normal Form) — усуває join dependency.\n' +
              ' Інформація не може бути відновлена з менших проекцій.',
            note: 'У реальних проектах нормалізують до 3НФ або BCNF. 4НФ/5НФ — академічні. На іспиті — питають саме 3НФ і BCNF.'
          }
        ]
      },

      /* ===== 10. WORKED EXAMPLES — БД ===== */
      {
        type: 'examples',
        title: '10. Розбір типових SQL-задач',
        lead: '5 розборів запитів рівня ЄФВВ ІТ 2024-2025.',
        examples: [
          {
            title: 'Рівень ізоляції — діагностика',
            prompt: 'Транзакція T1 читає рядок (X = 10), потім T2 update X = 20 і commit. T1 знову читає X — отримує 20 у тій же транзакції. Який рівень ізоляції встановлено?',
            steps: [
              'Це Non-Repeatable Read.',
              'Допускається у READ UNCOMMITTED і READ COMMITTED.',
              'Не допускається у REPEATABLE READ і SERIALIZABLE.',
              'Тут проблема є → рівень READ COMMITTED або READ UNCOMMITTED.'
            ],
            answer: '<strong>READ COMMITTED (або READ UNCOMMITTED)</strong>',
            lesson: 'Якщо запит "побачив" зміни іншої транзакції під час свого виконання — рівень не вищий за READ COMMITTED.'
          },
          {
            title: 'Window function — нумерація ТОП-N у групах',
            prompt: 'Як знайти ТОП-3 продукти за продажами у КОЖНІЙ категорії?',
            steps: [
              'Без window functions — складно. З ROW_NUMBER + PARTITION — просто.',
              'Структура:',
              '  WITH ranked AS (',
              '    SELECT product, category, sales,',
              '      ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) as rn',
              '    FROM products',
              '  )',
              '  SELECT * FROM ranked WHERE rn <= 3;'
            ],
            answer: '<strong>ROW_NUMBER OVER (PARTITION BY category ORDER BY sales DESC) + WHERE rn ≤ 3</strong>',
            lesson: 'Класичний паттерн: PARTITION BY групує, ROW_NUMBER нумерує всередині групи, фільтр обрізає TOP-N.'
          },
          {
            title: 'CTE — рекурсивний обхід дерева',
            prompt: 'Таблиця employees з manager_id (вказує на ід керівника). Як отримати всіх підлеглих CEO (manager_id IS NULL) рекурсивно?',
            steps: [
              'WITH RECURSIVE — базовий випадок (CEO) + рекурсивний (підлеглі підлеглих).',
              'WITH RECURSIVE org AS (',
              '  SELECT id, name FROM employees WHERE manager_id IS NULL',
              '  UNION ALL',
              '  SELECT e.id, e.name FROM employees e',
              '  JOIN org o ON e.manager_id = o.id',
              ')',
              'SELECT * FROM org;'
            ],
            answer: '<strong>WITH RECURSIVE з UNION ALL</strong>',
            lesson: 'Рекурсивна CTE — стандартний спосіб обходу дерев і графів у SQL. База + крок через JOIN на саму CTE.'
          },
          {
            title: 'Sharding vs Replication',
            prompt: 'Twitter має 500M активних юзерів. Чому використовують sharding, а не лише replication?',
            steps: [
              'Replication: усі сервери мають копію БД. Може масштабувати читання, але запис іде в master — bottleneck.',
              'У Twitter — мільярди tweet/day. Один master не справиться з writes.',
              'Sharding: розбиваємо юзерів на групи (наприклад, за user_id), кожен shard приймає свої writes.',
              'Кожен shard може мати свою replication для read scaling всередині.'
            ],
            answer: '<strong>Replication масштабує лише читання. Sharding потрібен для масштабування ЗАПИСУ.</strong>',
            lesson: 'Спочатку replication (просто), при дуже великих writes — sharding (складно, бо cross-shard joins проблемні).'
          },
          {
            title: 'IN vs EXISTS — продуктивність',
            prompt: 'Який запит швидше для перевірки чи user має хоч одне замовлення?',
            steps: [
              'Варіант A: SELECT * FROM users WHERE id IN (SELECT user_id FROM orders);',
              'Варіант B: SELECT * FROM users u WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);',
              'EXISTS зупиняється на першому матчі — швидше.',
              'IN може будувати hash table з усіх user_id з orders.'
            ],
            answer: '<strong>EXISTS (зазвичай)</strong>',
            lesson: 'EXISTS краще для "чи є хоч один". IN краще для маленьких списків. Сучасні оптимізатори (PG, MySQL) часто конвертують одне в інше.'
          }
        ]
      }

    ]
  };
})();
