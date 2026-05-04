/* theory/efvv-it.js — playbook + теорія для ЄФВВ Інформаційні технології */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.theory = window.EVI_DATA.theory || {};

  window.EVI_DATA.theory['efvv-it'] = {
    title: 'ЄФВВ ІТ — playbook і теорія',
    sections: [

      {
        key: 'algorithms',
        title: 'Алгоритми та обчислювальна складність',
        summary: [
          { type: 'p', text: '<strong>8-12% завдань (~14 шт.)</strong> Основа основ ІТ-магістерського іспиту.' },
          { type: 'h', text: ' Big-O — швидкодовідник' },
          { type: 'ascii', key: 'bigOChart' },
          { type: 'h', text: ' Маркери в задачах' },
          { type: 'ul', items: [
            '"Найшвидший пошук у відсортованому" → <strong>O(log n)</strong> (binary search)',
            '"Сортування злиттям/купою" → <strong>O(n log n)</strong>',
            '"Перевірка усіх пар" → <strong>O(n²)</strong>',
            '"Усі підмножини" → <strong>O(2ⁿ)</strong>',
            '"Перестановки" → <strong>O(n!)</strong>'
          ]},
          { type: 'h', text: 'Алгоритми на графах' },
          { type: 'ul', items: [
            'BFS/DFS → <strong>O(V+E)</strong>',
            'Dijkstra (з купою) → <strong>O((V+E) log V)</strong>',
            'Floyd-Warshall (всі пари) → <strong>O(V³)</strong>',
            'Топологічне сортування → <strong>O(V+E)</strong>'
          ]}
        ],
        glossary: [
          { term: 'Big-O', def: 'Асимптотична оцінка часу/пам\'яті залежно від розміру входу n.' },
          { term: 'Бінарний пошук', def: 'Пошук у відсортованому масиві шляхом ділення навпіл. O(log n).' },
          { term: 'BFS / DFS', def: 'Обхід графа в ширину / глибину. Обидва O(V+E).' },
          { term: 'Dijkstra', def: 'Алгоритм найкоротших шляхів від однієї вершини. Тільки невід\'ємні ваги.' },
          { term: 'Динамічне програмування', def: 'Метод розв\'язання задач через мемоізацію підзадач.' },
          { term: 'Greedy', def: 'Жадібний підхід — локальний оптимум на кожному кроці.' },
          { term: 'BST (Binary Search Tree)', def: 'Бінарне дерево пошуку. У збалансованому глибина O(log n).' }
        ],
        cards: [
          { front: 'Бінарний пошук — складність?', back: '<strong>O(log n)</strong>. Ключова умова — масив відсортований.' },
          { front: 'Bubble sort — найгірша?', back: '<strong>O(n²)</strong>. На вже відсортованому з оптимізацією — O(n).' },
          { front: 'Merge sort — гарантована?', back: '<strong>O(n log n)</strong>. На відміну від quick — без поганих випадків.' },
          { front: 'Quick sort — average vs worst?', back: 'Average <strong>O(n log n)</strong>, worst <strong>O(n²)</strong> (поганий pivot).' },
          { front: 'Dijkstra (з heap) — складність?', back: '<strong>O((V+E) log V)</strong>. Тільки для невід\'ємних ваг.' },
          { front: 'Stack vs Queue?', back: 'Stack = LIFO (тарілки). Queue = FIFO (черга в магазині).' },
          { front: 'Hash table — average lookup?', back: '<strong>O(1)</strong>. Worst (усі колізії в одному bucket) — O(n).' },
          { front: 'BFS vs DFS — структура даних?', back: 'BFS — черга. DFS — стек (або рекурсія).' },
          { front: 'BFS / DFS — складність?', back: 'Обидва <strong>O(V + E)</strong>. Кожна вершина і ребро відвідуються один раз.' },
          { front: 'Балансоване BST — глибина?', back: '<strong>O(log n)</strong>. Незбалансоване (виродився в список) — O(n).' },
          { front: 'Heap (купа) — для чого?', back: 'Priority queue. Insert і extract-min/max — <strong>O(log n)</strong>.' },
          { front: 'Динамічне програмування — суть?', back: 'Запам\'ятати розв\'язки підзадач, аби не рахувати двічі. Bottom-up або memoization.' },
          { front: 'Greedy працює завжди?', back: 'Ні. Лише якщо локальний оптимум веде до глобального (наприклад, MST, Хаффман).' },
          { front: 'Рекурсія без базового випадку?', back: 'Нескінченна → переповнення стека (stack overflow).' }
        ],
        lifehacks: [
          { title: 'Маркер log n у відповідях', text: 'Бачиш O(log n) у варіантах — питання майже завжди про "ділення навпіл" (binary search, BST, heap).' },
          { title: 'Прості сортування → O(n²)', text: 'Bubble, selection, insertion — усі O(n²). Quick/Merge/Heap → O(n log n). Запам\'ятай по групах.' },
          { title: 'Графи: BFS і DFS — обидва O(V+E)', text: 'Найпопулярніший trap — обрати лише O(V) або O(E). Правильно — сума.' },
          { title: 'Не плутай stack і queue', text: 'Stack = тарілки (LIFO, push/pop). Queue = черга (FIFO, enqueue/dequeue). Образ важливіший за термін.' },
          { title: 'Сортування: який обрати?', text: 'Малі n → insertion. Стабільність → merge. Memory-tight → heap. Швидкість на практиці → quick. Для майже відсортованого → insertion або timsort.' },
          { title: 'Формула O для одного циклу = O(n)', text: 'Один цикл по n → O(n). Два вкладені → O(n²). Логарифмічне ділення → O(log n). Ділення з обходом усіх → O(n log n).' },
          { title: 'Recursion → стек, iteration → heap', text: 'Рекурсивне рішення займає глибину стека = глибину виклику. Якщо боїшся stack overflow — переписуй на цикл.' },
          { title: 'DP: чи варто?', text: 'Якщо підзадачі повторюються (Фібоначчі) — DP економить час. Якщо унікальні — DP не дає виграшу, тільки ускладнює.' }
        ]
      },

      {
        key: 'databases',
        title: 'Бази та сховища даних',
        summary: [
          { type: 'p', text: '<strong>10-14% завдань (~17 шт.)</strong> SQL, JOIN, нормальні форми, транзакції.' },
          { type: 'h', text: ' SQL JOIN-довідник' },
          { type: 'ascii', key: 'joinInnerLeft' },
          { type: 'h', text: ' Нормальні форми' },
          { type: 'ascii', key: 'normalForms' },
          { type: 'h', text: ' ACID' },
          { type: 'ul', items: [
            '<strong>Atomicity</strong>: усе або нічого (rollback при помилці)',
            '<strong>Consistency</strong>: дані завжди валідні',
            '<strong>Isolation</strong>: транзакції не бачать одна одну',
            '<strong>Durability</strong>: після commit зміни зберігаються'
          ]},
          { type: 'h', text: ' Реляційна алгебра ↔ SQL' },
          { type: 'ul', items: [
            'σ (selection) ↔ <strong>WHERE</strong>',
            'π (projection) ↔ <strong>SELECT cols</strong>',
            '∪ (union) ↔ <strong>UNION</strong>',
            '∩ (intersection) ↔ <strong>INTERSECT</strong>',
            '× (Cartesian) ↔ <strong>CROSS JOIN</strong>',
            '⋈ (join) ↔ <strong>INNER JOIN</strong>'
          ]}
        ],
        glossary: [
          { term: 'PRIMARY KEY', def: 'Первинний ключ — унікально ідентифікує рядок таблиці. Властивості: NOT NULL і UNIQUE. Один на таблицю; може бути композитним (з кількох колонок).' },
          { term: 'FOREIGN KEY', def: 'Зовнішній ключ — посилається на PK іншої таблиці. Забезпечує посилальну цілісність (referential integrity): неможливо вставити рядок з посиланням на неіснуючий батьківський запис.' },
          { term: 'INDEX', def: 'Допоміжна структура для швидкого пошуку рядків (найчастіше — B-tree або B+tree; також bitmap, hash, GIN, GiST для специфічних випадків). Прискорює SELECT по колонці, уповільнює INSERT/UPDATE/DELETE.' },
          { term: 'JOIN', def: 'Об\'єднання рядків двох (або більше) таблиць за умовою. Типи: INNER (тільки збіги), LEFT/RIGHT (зберігає одну зі сторін), FULL OUTER (зберігає обидві), CROSS (декартів добуток).' },
          { term: 'ACID', def: 'Чотири властивості транзакцій: Atomicity (атомарність — усе або нічого), Consistency (узгодженість інваріантів), Isolation (ізоляція паралельних транзакцій), Durability (стійкість після commit).' },
          { term: 'Нормальна форма', def: 'Стандарт нормалізації реляційної БД для уникнення аномалій оновлення/вставки/видалення. Послідовність: 1НФ → 2НФ → 3НФ → BCNF (Boyce-Codd) → 4НФ (без багатозначних залежностей) → 5НФ (без залежностей з\'єднання). На іспиті типово до BCNF.' },
          { term: 'NoSQL', def: '"Not only SQL" — БД без жорсткої реляційної схеми. Класи: документні (MongoDB), key-value (Redis), графові (Neo4j), wide-column / стовпцеві (Cassandra).' },
          { term: 'CAP-теорема', def: 'У розподіленій системі неможливо одночасно гарантувати усі три: Consistency (узгодженість), Availability (доступність), Partition tolerance (стійкість до розриву мережі). Реальні системи обирають CP або AP, бо P завжди потрібно.' }
        ],
        cards: [
          { front: 'INNER JOIN повертає?', back: 'Тільки рядки з матчем у обох таблицях (перетин).' },
          { front: 'LEFT JOIN?', back: 'Усі з лівої + матчі з правої (NULL, якщо матчу немає).' },
          { front: 'FULL OUTER JOIN?', back: 'Усі рядки обох таблиць; неспівпадіння заповнюються NULL.' },
          { front: 'CROSS JOIN?', back: 'Декартів добуток: m × n. Часто помилка коли забули умову ON.' },
          { front: 'PRIMARY KEY — властивості?', back: 'Унікальний + NOT NULL. Ідентифікує рядок. Один на таблицю.' },
          { front: 'FOREIGN KEY — для чого?', back: 'Посилання на PK іншої таблиці. Гарантує посилальну цілісність.' },
          { front: 'GROUP BY + які функції?', back: 'Агрегати: COUNT, SUM, AVG, MIN, MAX.' },
          { front: 'HAVING vs WHERE?', back: 'WHERE — фільтр до GROUP BY (рядків). HAVING — після (груп з агрегатами).' },
          { front: 'ACID: A?', back: '<strong>Atomicity</strong> — усе або нічого; помилка → rollback повного стану.' },
          { front: 'ACID: C?', back: '<strong>Consistency</strong> — після транзакції всі інваріанти БД дотримані.' },
          { front: 'ACID: I?', back: '<strong>Isolation</strong> — паралельні транзакції не бачать проміжних станів одна одної.' },
          { front: 'ACID: D?', back: '<strong>Durability</strong> — після commit зміни переживуть аварію (записані на диск).' },
          { front: '1NF?', back: 'Атомарні значення в клітинці; немає масивів і повторюваних груп.' },
          { front: '3NF?', back: 'Кожен неключовий атрибут залежить тільки від PK, без транзитивних залежностей.' },
          { front: 'INDEX — trade-off?', back: 'Швидший SELECT, повільніший INSERT/UPDATE. Більше місця.' }
        ],
        lifehacks: [
          { title: 'JOIN — мнемоніка через кола', text: 'Малюй 2 кола: INNER = перетин, LEFT = ліве коло цілком, RIGHT = праве, FULL = обидва, CROSS = усе×усе. Замислюйся над зоною — і відповідь очевидна.' },
          { title: 'ACID — образ "сейфа з банку"', text: 'A — сейф або відкривається повністю, або не відкривається. C — баланси завжди сходяться. I — поки касир рахує, інші не лізуть. D — навіть якщо світло вимкнули, запис у журналі є.' },
          { title: 'Нормальні форми — драбина', text: '1NF атомарність → 2NF повна залежність від ключа → 3NF без транзитивів → BCNF лише кандидатні. Кожен наступний рівень суворіший.' },
          { title: 'WHERE → GROUP → HAVING — порядок', text: 'SQL читає так: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. Запам\'ятай порядок — і не плутатимеш HAVING і WHERE.' },
          { title: 'INDEX — куди ставити?', text: 'На колонки в WHERE, JOIN, ORDER BY. Не ставити на колонки з малою кардинальністю (стать, бул) — індекс марний.' },
          { title: 'NULL — це не значення, а "невідомо"', text: 'NULL = NULL дає UNKNOWN. Завжди порівнюй через IS NULL / IS NOT NULL, не через = NULL.' },
          { title: 'NoSQL ≠ "без SQL"', text: 'Це "не лише реляційна". Документні (Mongo), KV (Redis), графові (Neo4j), wide-column (Cassandra). Виправдане при гнучкій схемі чи горизонтальному масштабі.' },
          { title: 'CAP — оберіть 2 з 3', text: 'Consistency, Availability, Partition tolerance. Реальні системи P гарантують завжди → вибір між C і A. Postgres = CP, Cassandra = AP.' }
        ]
      },

      {
        key: 'networks',
        title: 'Комп\'ютерні мережі',
        summary: [
          { type: 'p', text: '<strong>5-7% завдань (~8 шт.)</strong> OSI, TCP/IP, протоколи.' },
          { type: 'h', text: ' OSI 7 рівнів' },
          { type: 'ascii', key: 'osiStack' },
          { type: 'h', text: ' TCP 3-way handshake' },
          { type: 'ascii', key: 'tcpHandshake' },
          { type: 'h', text: 'TCP vs UDP' },
          { type: 'ul', items: [
            '<strong>TCP</strong>: connection-oriented, надійний, повільніший. Для HTTP, FTP, SSH.',
            '<strong>UDP</strong>: connectionless, швидкий, без гарантій. Для DNS, video, games.'
          ]}
        ],
        glossary: [
          { term: 'OSI', def: 'Open Systems Interconnection — 7-рівнева еталонна модель мережевої взаємодії: Physical (1), Data Link (2), Network (3), Transport (4), Session (5), Presentation (6), Application (7). Мнемоніка згори донизу: "All People Seem To Need Data Processing".' },
          { term: 'TCP', def: 'Transmission Control Protocol (L4) — надійний (reliable), connection-oriented (з установкою з\'єднання) протокол із гарантованою доставкою через 3-way handshake (SYN → SYN-ACK → ACK), послідовну нумерацію і ACK.' },
          { term: 'UDP', def: 'User Datagram Protocol (L4) — швидкий, connectionless (без установки з\'єднання), без гарантій доставки. Використовується для DNS, відео-стрімінгу, ігор.' },
          { term: 'IP', def: 'Internet Protocol — протокол мережевого рівня (L3) для маршрутизації пакетів між мережами. IPv4 — 32-бітна адреса (~4,3 млрд адрес); IPv6 — 128-бітна (~3,4×10³⁸). Без установлення з\'єднання, без гарантій (надійність дає TCP вище).' },
          { term: 'DNS', def: 'Domain Name System — служба перетворення доменних імен (google.com) у IP-адреси. UDP/53 для більшості запитів; TCP/53 для великих відповідей (>512 байт) і zone transfer (передача зони між DNS-серверами).' },
          { term: 'HTTP/HTTPS', def: 'HyperText Transfer Protocol (L7) — протокол передачі гіпертексту, ports 80/443. HTTPS = HTTP поверх TLS (Transport Layer Security) — забезпечує шифрування і автентифікацію сервера.' },
          { term: 'NAT', def: 'Network Address Translation — перетворення приватних IP внутрішньої мережі на один публічний IP при виході в Інтернет. Економить дефіцитний IPv4-простір.' },
          { term: 'DHCP', def: 'Dynamic Host Configuration Protocol — автоматично видає клієнту IP-адресу, маску, шлюз і DNS-сервери при підключенні до мережі.' }
        ],
        cards: [
          { front: 'TCP — який рівень OSI?', back: 'Layer 4 (Transport). Надійний, з handshake і ACK.' },
          { front: 'UDP — який рівень?', back: 'Теж Layer 4. Швидкий, без гарантій доставки.' },
          { front: 'IP — який рівень?', back: 'Layer 3 (Network). Маршрутизація між мережами.' },
          { front: 'Ethernet / MAC — який рівень?', back: 'Layer 2 (Data Link). Адреса картки в межах мережі.' },
          { front: 'HTTP / DNS / SMTP — який рівень?', back: 'Layer 7 (Application).' },
          { front: 'IPv4 — скільки біт?', back: '<strong>32 біти</strong> (~4.3 млрд адрес). IPv6 — 128 біт.' },
          { front: 'Маска /24?', back: '24 біти мережа, 8 хост = 256 адрес (254 хости + network + broadcast).' },
          { front: 'TCP handshake?', back: '3 кроки: SYN → SYN-ACK → ACK. Тільки після цього передаються дані.' },
          { front: 'TCP teardown?', back: '4 кроки: FIN → ACK → FIN → ACK. Кожна сторона закриває окремо.' },
          { front: 'Стандартні порти?', back: 'HTTP 80, HTTPS 443, SSH 22, DNS 53, SMTP 25, FTP 21, POP3 110, IMAP 143.' },
          { front: 'NAT — для чого?', back: 'Перетворює приватні IP на публічний при виході в Інтернет. Економить адреси.' },
          { front: 'DHCP — для чого?', back: 'Автоматично видає IP, маску, шлюз і DNS клієнту при підключенні.' }
        ],
        lifehacks: [
          { title: 'OSI — мнемоніка зверху вниз', text: '<strong>A</strong>ll <strong>P</strong>eople <strong>S</strong>eem <strong>T</strong>o <strong>N</strong>eed <strong>D</strong>ata <strong>P</strong>rocessing — Application, Presentation, Session, Transport, Network, Data Link, Physical.' },
          { title: 'OSI — мнемоніка знизу вгору', text: '<strong>P</strong>lease <strong>D</strong>o <strong>N</strong>ot <strong>T</strong>hrow <strong>S</strong>ausage <strong>P</strong>izza <strong>A</strong>way — Physical → Application.' },
          { title: 'TCP — для важливого, UDP — для швидкого', text: 'HTTP, email, SSH, FTP, БД → TCP (треба гарантія). DNS, VoIP, ігри, стриминг → UDP (швидкість важливіша за втрати).' },
          { title: 'Порти — топ-7 пам\'ятай напам\'ять', text: '22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS. Питання про порти — буде про ці.' },
          { title: 'IP-класи (старе) → CIDR (нове)', text: 'Сьогодні мережі описують через CIDR (/24, /16). Класи A/B/C — для теорії, але в питаннях ще трапляються.' },
          { title: 'Маска /N — швидко: 32-N біт хоста', text: '/24 → 32-24=8 біт хоста → 2⁸=256 адрес. /28 → 4 біти → 16 адрес. Запам\'ятай степені 2.' },
          { title: 'TCP проти UDP — таблиця заголовків', text: 'TCP має sequence#, ACK#, флаги, window — звідси reliability. UDP — лише port src/dst і checksum. Тому й швидший.' }
        ]
      },

      {
        key: 'cybersecurity',
        title: 'Кібербезпека',
        summary: [
          { type: 'p', text: '<strong>8-10% завдань (~12 шт.)</strong> CIA, OWASP, шифрування.' },
          { type: 'h', text: ' CIA-тріада' },
          { type: 'ul', items: [
            '<strong>C</strong>onfidentiality (конфіденційність) — лише авторизовані бачать',
            '<strong>I</strong>ntegrity (цілісність) — дані не змінено',
            '<strong>A</strong>vailability (доступність) — сервіс працює'
          ]},
          { type: 'h', text: ' OWASP Top 10 (2021)' },
          { type: 'ul', items: [
            'A01 Broken Access Control',
            'A02 Cryptographic Failures',
            'A03 Injection (включно з SQLi)',
            'A04 Insecure Design',
            'A05 Security Misconfiguration',
            'A06 Vulnerable Components',
            'A07 Authentication Failures',
            'A08 Software/Data Integrity Failures',
            'A09 Logging Failures',
            'A10 SSRF'
          ]},
          { type: 'h', text: ' Шифрування' },
          { type: 'ul', items: [
            '<strong>Симетричне</strong> (AES): один ключ, швидке',
            '<strong>Асиметричне</strong> (RSA, ECC): пара ключів (public + private), повільне',
            '<strong>Hash</strong> (SHA-256): однонаправлене, для цілісності і паролів',
            '<strong>TLS</strong> = асиметричне для обміну ключем + симетричне для даних'
          ]}
        ],
        glossary: [
          { term: 'CIA', def: 'Confidentiality, Integrity, Availability — три фундаментальні цілі безпеки.' },
          { term: 'SQL Injection', def: 'Атака через невалідований SQL у користувацькому вводі. Захист: prepared statements.' },
          { term: 'XSS', def: 'Cross-Site Scripting — впровадження зловмисного JavaScript-коду у вебсторінку, який виконується у браузері жертви. Захист: HTML-encoding виводу, Content Security Policy (CSP — заголовок HTTP, що обмежує джерела виконуваних скриптів).' },
          { term: 'CSRF', def: 'Cross-Site Request Forgery — атака, у якій сторонній сайт використовує активну сесію жертви для виконання небажаних дій. Захист: CSRF-token у формах, cookies з атрибутом SameSite.' },
          { term: 'OWASP', def: 'Open Worldwide Application Security Project — некомерційна організація, що публікує OWASP Top 10 — рейтинг 10 найпоширеніших вебвразливостей (поточна версія — 2021).' },
          { term: '2FA', def: 'Two-Factor Authentication — двофакторна автентифікація: вимагає 2 з 3 фактори: щось ЗНАЮ (пароль), щось МАЮ (телефон/токен), щось Є (біометрія).' },
          { term: 'AES / RSA', def: 'AES (Advanced Encryption Standard) — симетричне шифрування блоковим алгоритмом (один ключ для шифрування і дешифрування). RSA (Rivest-Shamir-Adleman) — асиметричне (пара public + private).' },
          { term: 'WAF', def: 'Web Application Firewall — фаєрвол прикладного рівня, що інспектує HTTP-трафік і блокує типові атаки (SQLi, XSS, RCE) до того, як вони досягнуть бекенду.' },
          { term: 'MAC (повідомлення)', def: 'Message Authentication Code — короткий тег, обчислений з повідомлення і секретного ключа. Гарантує цілісність і автентичність. НЕ плутати з MAC-адресою (Media Access Control — апаратна адреса мережевої карти на L2).' },
          { term: 'JWT', def: 'JSON Web Token — стандарт стейтлес-токенів формату header.payload.signature (кодування base64url). Підпис перевіряється на сервері без звернення до БД сесій.' }
        ],
        cards: [
          { front: 'CIA-тріада?', back: '<strong>C</strong>onfidentiality (секрет), <strong>I</strong>ntegrity (не змінено), <strong>A</strong>vailability (доступно).' },
          { front: 'Захист від SQL injection?', back: 'Prepared statements / параметризовані запити. Ніколи не конкатенуй ввід у SQL.' },
          { front: 'Захист від XSS?', back: 'HTML-encoding виводу + Content-Security-Policy. Не довіряй вводу.' },
          { front: 'Захист від CSRF?', back: 'CSRF-token у формах + SameSite cookies. Перевіряти Origin/Referer для важливих дій.' },
          { front: 'Хешування паролів?', back: '<strong>bcrypt / Argon2 / scrypt</strong> + унікальна сіль на користувача. MD5/SHA-1 — категорично ні.' },
          { front: 'AES — симетричне чи асиметричне?', back: '<strong>Симетричне</strong> (один ключ для шифрування і дешифрування). Швидке.' },
          { front: 'RSA?', back: '<strong>Асиметричне</strong>: пара public + private. Шифрують публічним, читають приватним. Повільне.' },
          { front: 'TLS — як працює гібрид?', back: 'Асиметричне для обміну сесійним ключем + симетричне (AES) для самих даних.' },
          { front: '2FA — два фактори?', back: '"Знаю" (пароль) + "маю" (телефон/токен) або "є" (відбиток).' },
          { front: 'OWASP A03 — що це?', back: 'Injection (SQL, command, LDAP). Завжди валідуй і параметризуй ввід.' },
          { front: 'Salt — навіщо?', back: 'Унікальна сіль на користувача робить rainbow tables марними. Однакові паролі дадуть різні хеші.' },
          { front: 'JWT — стейтлес токен', back: 'header.payload.signature, base64. Перевіряєш підпис на сервері — не треба сесій у БД.' }
        ],
        lifehacks: [
          { title: 'CIA — три питання для будь-якої атаки', text: 'Що порушено: секретність, цілісність чи доступність? Ransomware → CIA усе. DDoS → A. SQL leak → C. Підміна → I.' },
          { title: 'STRIDE — таксономія загроз', text: '<strong>S</strong>poofing, <strong>T</strong>ampering, <strong>R</strong>epudiation, <strong>I</strong>nformation disclosure, <strong>D</strong>oS, <strong>E</strong>levation of privilege. Mnem від Microsoft.' },
          { title: 'НІКОЛИ не зберігай паролі в plain text', text: 'Завжди bcrypt/Argon2/scrypt + сіль. MD5 і SHA-1 — навіть з сіллю — небезпечні через швидкість і колізії.' },
          { title: 'Симетричне швидке, асиметричне повільне', text: 'Тому в TLS асиметричне використовують лише на handshake (обмін ключем), а далі — швидке симетричне.' },
          { title: 'OWASP A01 — Broken Access Control', text: '#1 у 2021. Перевіряй авторизацію на сервері для кожного запиту. Тільки клієнтська перевірка не рахується.' },
          { title: 'HTTPS — це не лише шифрування', text: '3 гарантії: конфіденційність (шифрування), цілісність (MAC), автентичність (сертифікат). Без HTTPS усе три губляться.' },
          { title: 'Принцип найменших привілеїв', text: 'Користувачу/процесу/сервісу — мінімум прав, потрібний для роботи. Якщо зламали — обмеження пошкоджень.' },
          { title: 'Defense in depth', text: 'Не покладайся на 1 шар. Файрвол + WAF + валідація + параметризація + найменші привілеї + моніторинг — кожен ловить, що інші пропустили.' }
        ]
      },

      {
        key: 'math',
        title: 'Прикладна математика',
        summary: [
          { type: 'p', text: '<strong>16-18% — найбільший розділ (~24 шт.)</strong> Дискретна математика, ймовірність, комбінаторика.' },
          { type: 'h', text: ' Комбінаторика' },
          { type: 'ul', items: [
            'Перестановки: <strong>P(n) = n!</strong>',
            'Розміщення: <strong>P(n,k) = n!/(n-k)!</strong>',
            'Сполучення: <strong>C(n,k) = n!/(k!(n-k)!)</strong>'
          ]},
          { type: 'h', text: ' Ймовірність' },
          { type: 'ul', items: [
            '<strong>P(A∩B)</strong> = P(A) × P(B|A) (загальна), = P(A)×P(B) (незалежні)',
            '<strong>P(A∪B)</strong> = P(A) + P(B) − P(A∩B)',
            '<strong>P(¬A)</strong> = 1 − P(A)'
          ]},
          { type: 'h', text: ' Логіка' },
          { type: 'ul', items: [
            '<strong>де Морган</strong>: ¬(A∧B) = ¬A ∨ ¬B',
            '<strong>де Морган 2</strong>: ¬(A∨B) = ¬A ∧ ¬B',
            'Контрапозиція: A → B ≡ ¬B → ¬A'
          ]},
          { type: 'h', text: ' Множини' },
          { type: 'ul', items: [
            '<strong>2ⁿ</strong> підмножин у множині з n елементів',
            'Включення-виключення: |A∪B| = |A| + |B| − |A∩B|'
          ]},
          { type: 'h', text: ' Двійкова система' },
          { type: 'ul', items: [
            'Степені 2: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024',
            '<strong>13</strong> = 8+4+1 = <strong>1101₂</strong>',
            '<strong>0xFF</strong> = 255'
          ]}
        ],
        glossary: [
          { term: 'Перестановка', def: 'Порядкове розміщення n різних елементів. Кількість = n!.' },
          { term: 'Сполучення', def: 'C(n,k) — вибір k з n без порядку. n!/(k!(n-k)!).' },
          { term: 'Незалежні події', def: 'P(A∩B) = P(A) × P(B). Одна не впливає на іншу.' },
          { term: 'де Морган', def: 'Закони логіки: ¬(A∧B) = ¬A∨¬B; ¬(A∨B) = ¬A∧¬B.' },
          { term: 'Контрапозиція', def: 'A → B ≡ ¬B → ¬A. Логічна еквівалентність.' },
          { term: 'Бітові операції', def: 'AND (&), OR (|), XOR (^), NOT (~), shift (<<, >>).' }
        ],
        cards: [
          { front: 'C(5,2) = ?', back: '<strong>10</strong>. n!/(k!(n-k)!) = 5·4/2 = 10. Без порядку.' },
          { front: 'P(5,2) = ?', back: '<strong>20</strong>. n!/(n-k)! = 5·4 = 20. З порядком (розміщення).' },
          { front: '5! = ?', back: '<strong>120</strong>. Ланцюжок: 5·4·3·2·1.' },
          { front: '|A∪B| формула?', back: '<strong>|A| + |B| − |A∩B|</strong>. Включення-виключення.' },
          { front: 'log₂(8) = ?', back: '<strong>3</strong>. 2³ = 8.' },
          { front: '2¹⁰ = ?', back: '<strong>1024</strong>. ≈ 10³ — звідси "1 КБ ≈ 1000 байт".' },
          { front: '2¹⁶ = ?', back: '<strong>65 536</strong>. Діапазон unsigned short.' },
          { front: '2³² ≈ ?', back: '<strong>4.3 млрд</strong>. Кількість IPv4 адрес.' },
          { front: '13 у двійковій?', back: '<strong>1101₂</strong>. Розклад: 8+4+1.' },
          { front: '0xFF = ?', back: '<strong>255</strong>. Один байт усі біти 1.' },
          { front: 'XOR з 0?', back: 'X ^ 0 = X. XOR із самим собою → 0. Звідси трюк swap без temp.' },
          { front: 'AND vs OR — образ', back: 'AND — тільки якщо обидва (перетин). OR — якщо хоча б один (об\'єднання).' },
          { front: '¬(A∧B) = ?', back: '<strong>¬A ∨ ¬B</strong>. Закон де Моргана.' },
          { front: 'Контрапозиція A→B', back: '≡ <strong>¬B → ¬A</strong>. Логічно еквівалентно вихідному.' },
          { front: 'P(¬A) = ?', back: '<strong>1 − P(A)</strong>. Доповнення.' }
        ],
        lifehacks: [
          { title: 'Степені 2 — ритм "1-2-4-8-16-32-64"', text: 'Промовляй ритмічно — і запам\'ятаєш. Орієнтири: 2¹⁰=1024, 2¹⁶=65536, 2³²≈4 млрд (IPv4).' },
          { title: 'C(n,k) = C(n,n-k)', text: 'Симетрія Паскаля. C(10,8) = C(10,2) = 45. Завжди рахуй з меншим k — менше множень.' },
          { title: 'Перестановка vs сполучення', text: 'З порядком (хто на якому місці) → P(n,k). Без порядку (просто хто увійшов) → C(n,k). "Команда з 3 людей" — без порядку, "перші 3 місця" — з порядком.' },
          { title: 'Незалежні → ПЕРЕМНОЖАЙ', text: 'P(A∩B) = P(A) × P(B). Сума — лише для НЕсумісних подій (не можуть статись разом). Не плутай.' },
          { title: 'P(¬A) = 1 − P(A) — рятує час', text: 'Якщо "хоча б один" складно → рахуй "жодного" і відніми від 1. Класичний трюк парадоксу днів народження.' },
          { title: 'Двійкове число — сума розрядів', text: '1101₂ = 1·8 + 1·4 + 0·2 + 1·1 = 13. Знай степені 2 — і будь-яке число читаєш миттєво.' },
          { title: 'Закони де Моргана', text: 'НЕ(A І B) = НЕ A АБО НЕ B. НЕ(A АБО B) = НЕ A І НЕ B. Запам\'ятай: НЕ "розриває" дужку і "перевертає" операцію.' },
          { title: '2ⁿ — кількість підмножин', text: 'Множина з n елементів має 2ⁿ підмножин (включно з пустою і всією). У логіці — 2ⁿ комбінацій вхідних значень.' },
          { title: 'Біти: 1 байт = 8 біт = 0..255', text: 'unsigned 8 біт = 0..255. signed 8 біт = -128..127. unsigned 16 = 0..65535. unsigned 32 ≈ 4.3 млрд.' }
        ]
      },

      {
        key: 'programming',
        title: 'Основи мов програмування (псевдокод)',
        summary: [
          { type: 'p', text: '<strong>8-10% (~14 шт.)</strong> Вимога програми МОН №552: <strong>лише псевдокод</strong>, без синтаксису конкретних мов!' },
          { type: 'h', text: ' Базові концепції' },
          { type: 'ul', items: [
            '<strong>Змінна</strong>: іменована комірка пам\'яті',
            '<strong>Тип даних</strong>: integer, float, string, boolean, array',
            '<strong>Функція</strong>: іменований блок коду з параметрами і поверненим значенням',
            '<strong>Цикл</strong>: for (фіксована к-сть), while (поки умова)',
            '<strong>Умова</strong>: if/else, switch'
          ]},
          { type: 'h', text: ' ООП — 4 принципи' },
          { type: 'ul', items: [
            '<strong>Інкапсуляція</strong>: приховування внутрішнього стану',
            '<strong>Спадковість</strong>: клас наслідує від батьківського',
            '<strong>Поліморфізм</strong>: один інтерфейс — багато реалізацій',
            '<strong>Абстракція</strong>: інтерфейси без реалізації'
          ]},
          { type: 'h', text: ' Парадигми' },
          { type: 'ul', items: [
            '<strong>Imperative</strong>: пошагові інструкції',
            '<strong>Object-Oriented</strong>: класи + об\'єкти',
            '<strong>Functional</strong>: чисті функції без побічних ефектів',
            '<strong>Declarative</strong>: ЩО (SQL), не ЯК'
          ]}
        ],
        glossary: [
          { term: 'Псевдокод', def: 'Неформальний опис алгоритму природною мовою з програмними конструкціями.' },
          { term: 'Рекурсія', def: 'Функція, що викликає сама себе. Має базовий випадок.' },
          { term: 'ООП', def: 'Об\'єктно-орієнтоване програмування: інкапсуляція, спадковість, поліморфізм, абстракція.' },
          { term: 'Виняток', def: 'Аномалія часу виконання. Обробка через try/catch.' },
          { term: 'Static vs Dynamic typing', def: 'Static: типи фіксуються (Java, C). Dynamic: можуть змінюватись (Python, JS).' },
          { term: 'Strong vs Weak typing', def: 'Strong: суворі правила перетворень. Weak: неявні перетворення дозволені.' }
        ],
        cards: [
          { front: '4 принципи ООП?', back: 'Інкапсуляція, спадковість, поліморфізм, абстракція. Мнемоніка <strong>ПІСА</strong>.' },
          { front: 'Рекурсія — без базового випадку?', back: 'Нескінченна → переповнення стека (stack overflow).' },
          { front: 'Pure function?', back: 'Однакові параметри → однаковий результат, без побічних ефектів. Безпечна для паралелізму.' },
          { front: 'Static vs Dynamic typing?', back: 'Static — типи на компіляції (раннє виявлення помилок). Dynamic — типи на виконанні (гнучкість).' },
          { front: 'Strong vs Weak typing?', back: 'Strong — без неявних перетворень (помилка типу). Weak — мова сама перетворює (іноді сюрпризи).' },
          { front: 'Інкапсуляція — суть?', back: 'Внутрішній стан прихований; зовні бачать тільки інтерфейс. Як капсула.' },
          { front: 'Спадковість — ризик?', back: 'Глибокі ієрархії крихкі. Сучасна порада: "композиція замість спадковості".' },
          { front: 'Поліморфізм — образ?', back: 'Один виклик — різна поведінка залежно від реального типу. Кнопка "грай" — і фільм, і пісня грають по-своєму.' },
          { front: 'Closure — образ?', back: 'Внутрішня функція бере "валізу зі змінними" зовнішньої і несе з собою.' },
          { front: 'Паттерн Singleton — навіщо?', back: 'Гарантує один екземпляр класу. Часто критикується — ускладнює тести.' },
          { front: 'Паттерн Factory?', back: 'Ховає логіку створення об\'єктів. Клієнт не знає конкретний клас.' },
          { front: 'Паттерн Observer?', back: 'Subject повідомляє підписників про зміни. Pub/sub. Event listeners — реалізація.' },
          { front: 'SOLID — S?', back: '<strong>Single Responsibility</strong> — одна причина для змін на клас.' },
          { front: 'SOLID — L?', back: '<strong>Liskov Substitution</strong> — підклас працює всюди, де очікується батьківський.' }
        ],
        lifehacks: [
          { title: 'У ЄФВВ ІТ — лише псевдокод!', text: 'Програма МОН №552 забороняє синтаксис конкретних мов. У завданнях — абстрактні конструкції на кшталт "for each item in list".' },
          { title: 'ООП — мнемоніка ПІСА', text: '<strong>П</strong>оліморфізм, <strong>І</strong>нкапсуляція, <strong>С</strong>падковість, <strong>А</strong>бстракція. Як італійська вежа — стояти будь-як, але впорядковано.' },
          { title: 'SOLID — 5 літер як ритм', text: '<strong>S</strong>ingle responsibility, <strong>O</strong>pen-closed, <strong>L</strong>iskov substitution, <strong>I</strong>nterface segregation, <strong>D</strong>ependency inversion.' },
          { title: 'Functional → ніяких побічних ефектів', text: 'Pure function: тільки вхід впливає на вихід. Не змінює зовнішнього стану. Безпечно паралелити.' },
          { title: 'Композиція > спадковість', text: 'Глибока ієрархія = крихкість. Краще: маленькі компоненти + збираєш ціле зі шматків. Сучасна best-practice.' },
          { title: 'Static vs Dynamic — швидкість і безпека', text: 'Static (рано ловить баги, IDE підказує) → enterprise. Dynamic (швидко прототипуєш) → скрипти, веб.' },
          { title: 'Закриття = функція з пам\'яттю', text: 'Лічильник-фабрика: викликаєш create_counter() кілька разів — кожен має власний внутрішній лічильник, не плутаються.' }
        ]
      },

      {
        key: 'os',
        title: 'Операційні системи',
        summary: [
          { type: 'p', text: '<strong>8-10% (~12 шт.)</strong> Процеси, потоки, синхронізація.' },
          { type: 'h', text: ' Процес vs Потік' },
          { type: 'ul', items: [
            '<strong>Процес</strong>: окремий address space',
            '<strong>Потік</strong>: всередині процесу, ділить пам\'ять',
            'Створення потоку швидше за процес',
            'Потоки ризикові через race conditions'
          ]},
          { type: 'h', text: ' Deadlock — 4 умови (одночасно):' },
          { type: 'ol', items: [
            'Mutual exclusion (взаємне виключення)',
            'Hold and wait (тримає і чекає)',
            'No preemption (без витіснення)',
            'Circular wait (кругове очікування)'
          ]},
          { type: 'h', text: ' Синхронізація' },
          { type: 'ul', items: [
            '<strong>Mutex</strong>: бінарний lock (один потік за раз)',
            '<strong>Semaphore</strong>: лічильник на N одночасних',
            '<strong>Monitor</strong>: висока абстракція з умовами'
          ]},
          { type: 'h', text: ' Файлові системи' },
          { type: 'ul', items: [
            'Windows — <strong>NTFS</strong>',
            'Linux — <strong>ext4</strong>, btrfs, xfs',
            'macOS — <strong>APFS</strong>',
            'Старі флешки — FAT32, exFAT'
          ]}
        ],
        glossary: [
          { term: 'Процес', def: 'Виконуваний екземпляр програми з власним адресним простором (address space), таблицею файлових дескрипторів і ідентифікатором PID. Створення коштує дорого.' },
          { term: 'Потік (thread)', def: 'Лінія виконання всередині процесу. Усі потоки одного процесу ділять його адресний простір (heap, глобальні змінні), але мають окремі стеки і регістри. Створення значно дешевше за процес.' },
          { term: 'Deadlock (взаємне блокування)', def: 'Кругове очікування ресурсів двома або більше процесами. 4 умови Коффмана (мають виконуватися всі одночасно): mutual exclusion (ексклюзивний доступ) + hold-and-wait (тримає+чекає) + no preemption (без витіснення) + circular wait (кругове очікування).' },
          { term: 'Семафор', def: 'Цілочисельний лічильник для контролю одночасного доступу до ресурсів. Бінарний семафор (0/1) еквівалентний м\'ютексу. Підтримує операції P (wait, decrement) і V (signal, increment).' },
          { term: 'Race condition (стан гонки)', def: 'Ситуація, у якій результат виконання залежить від випадкової послідовності планування потоків. Виникає, коли кілька потоків модифікують спільні дані без належної синхронізації.' },
          { term: 'Page fault (сторінкова помилка)', def: 'Звернення процесу до сторінки віртуальної пам\'яті, якої немає в RAM. Minor fault — сторінка є в page cache, треба лише оновити маппінг (швидко). Major fault — потрібно завантажити з диска (повільно).' },
          { term: 'TLB', def: 'Translation Lookaside Buffer — апаратний кеш перетворення віртуальних адрес у фізичні. Без TLB кожне звернення до пам\'яті потребувало б дорогого page-table walk.' },
          { term: 'Thrashing (пробуксовка)', def: 'Стан, у якому ОС витрачає більшу частину часу на підкачування сторінок з/на диск замість виконання корисної роботи. Виникає при сильному дефіциті RAM.' },
          { term: 'System call (системний виклик)', def: 'Запит програми (user space) до ядра ОС (kernel) на виконання привілейованої операції: read, write, open, fork, exec, mmap.' },
          { term: 'POSIX', def: 'Portable Operating System Interface — стандарт IEEE інтерфейсу між ОС і програмами. macOS офіційно сертифікований; Linux і BSD — сумісні (але не сертифіковані).' }
        ],
        cards: [
          { front: 'Процес ≠ потік. Чим?', back: 'Процес — окремий address space. Потік — у межах процесу, ділить пам\'ять.' },
          { front: '4 умови deadlock?', back: 'Mutual exclusion + Hold-and-wait + No preemption + Circular wait. Усі 4 одночасно.' },
          { front: 'Mutex vs Semaphore?', back: 'Mutex — бінарний (один потік за раз). Semaphore — лічильник на N.' },
          { front: 'Race condition — як виникає?', back: 'Кілька потоків змінюють спільну змінну без синхронізації. Результат залежить від таймінгу.' },
          { front: 'Page fault?', back: 'Звернення до сторінки, якої немає в RAM. ОС підкачує з диска.' },
          { front: 'TLB — для чого?', back: 'Кешує перетворення віртуальних адрес на фізичні. Без TLB — щоразу page table walk.' },
          { front: 'fork()?', back: 'Системний виклик: створює дочірній процес — копію батька. Повертає 0 у дитині, PID у батька.' },
          { front: 'I/O-bound vs CPU-bound?', back: 'I/O-bound: чекає на диск/мережу (web). CPU-bound: рахує (ML, обробка зображень).' },
          { front: 'Мнемоніка Linux директорій?', back: '/bin (binaries), /etc (config), /var (variable, логи), /home (users), /tmp (temp), /usr (user programs).' },
          { front: 'Файлова система Windows?', back: '<strong>NTFS</strong> (з Windows NT). Старі флешки — FAT32, exFAT.' },
          { front: 'Файлова система Linux/macOS?', back: 'Linux — ext4 (стандарт), btrfs, xfs. macOS — APFS.' },
          { front: 'Розмір сторінки в більшості ОС?', back: '<strong>4 КБ</strong> для x86/ARM. Huge pages — 2 МБ або 1 ГБ.' }
        ],
        lifehacks: [
          { title: 'Deadlock — 4 умови ВСІ одночасно', text: 'Усунь хоча б одну → deadlock неможливий. Тому стратегії: timeout (ламає wait), упорядкування ресурсів (ламає circular).' },
          { title: 'Мнемоніка deadlock — "<strong>МНТЦ</strong>"', text: '<strong>М</strong>\'ютекс, <strong>Н</strong>е віддаю, <strong>Т</strong>римаю-чекаю, <strong>Ц</strong>икл. Усі 4 = deadlock.' },
          { title: 'Linux директорії — фрази-підказки', text: '/bin "binaries", /etc "etcetera (configs)", /var "variable (логи ростуть)", /home "homes", /tmp "tempo".' },
          { title: 'Процес дорогий, потік дешевий', text: 'Створення процесу копіює стан, потоку — лише стек. У серверах — багатопотоковість, не багатопроцесність.' },
          { title: 'Async — для I/O, threads — для CPU', text: 'I/O-bound (web, БД) → async/event loop. CPU-bound (математика) → threads або multiprocessing.' },
          { title: 'Mutex для взаємного виключення, Semaphore для бронювань', text: 'Один stencil чи один файл → mutex. N паркомісць або N з\'єднань до пулу → semaphore.' },
          { title: 'Page fault — не страшно, якщо рідко', text: 'Перший доступ — page fault → ОС підвантажить. Якщо постійні — thrashing, треба більше RAM.' }
        ]
      },

      {
        key: 'architecture',
        title: 'Архітектура комп\'ютера',
        summary: [
          { type: 'p', text: '<strong>8-10% (~12 шт.)</strong> Як влаштований процесор, пам\'ять і периферія всередині.' },
          { type: 'h', text: 'Ієрархія пам\'яті (швидкість ↓, об\'єм ↑)' },
          { type: 'ul', items: [
            '<strong>Регістри</strong>: 1 такт, ~32 шт.',
            '<strong>L1 кеш</strong>: 3-4 такти, ~64 КБ на ядро',
            '<strong>L2 кеш</strong>: ~10 тактів, ~256 КБ на ядро',
            '<strong>L3 кеш</strong>: ~40 тактів, спільний для всіх ядер, ~8 МБ',
            '<strong>RAM</strong>: ~100 тактів, 8-64 ГБ',
            '<strong>SSD</strong>: 0.1-1 мс, сотні ГБ',
            '<strong>HDD</strong>: 10 мс (мех. рух), терабайти'
          ]},
          { type: 'h', text: 'Ключові концепції' },
          { type: 'ul', items: [
            '<strong>Фон Нейман</strong>: одна шина для коду+даних',
            '<strong>Гарвардська арх.</strong>: окремі шини для коду і даних (ARM Cortex-M)',
            '<strong>RISC</strong> (ARM): мало простих інструкцій, регулярні',
            '<strong>CISC</strong> (x86): багато складних інструкцій, всередині — micro-ops',
            '<strong>Pipelining</strong>: 5+ стадій виконання інструкції паралельно',
            '<strong>Branch prediction</strong>: CPU "вгадує" гілку умовного переходу',
            '<strong>SIMD</strong>: одна інструкція на багатьох даних (SSE/AVX)'
          ]},
          { type: 'h', text: 'Числові системи' },
          { type: 'ul', items: [
            'Біт: 0 або 1. Байт: 8 бітів = 256 значень',
            'Степені 2: 2¹⁰=1024, 2²⁰≈10⁶, 2³⁰≈10⁹',
            'Hex: 0-9, A-F (15). 2 hex-цифри = 1 байт',
            'IEEE 754: float = знак + експонента + мантиса'
          ]}
        ],
        glossary: [
          { term: 'CPU', def: 'Central Processing Unit — основний обчислювальний модуль. Складається з ALU (арифметика), CU (керування) і регістрів.' },
          { term: 'Register', def: 'Найшвидша пам\'ять, всередині CPU. Доступ за 1 такт. Кількість обмежена (десятки).' },
          { term: 'Cache hit / miss', def: 'Hit — дані знайшлися в кеші (швидко). Miss — потрібно йти в нижчий рівень (повільніше). Hit ratio 95%+ — добре.' },
          { term: 'MMU', def: 'Memory Management Unit — апаратний модуль перетворення віртуальних адрес у фізичні через page tables і TLB.' },
          { term: 'IEEE 754', def: 'Стандарт представлення float-чисел: знак (1 біт) + експонента (8 для float32, 11 для float64) + мантиса (23 для float32, 52 для float64).' },
          { term: 'Endianness', def: 'Порядок байтів числа в пам\'яті. Big-endian: старший байт першим (мережа). Little-endian: молодший байт першим (x86, ARM).' },
          { term: 'Pipelining', def: 'Конвеєр виконання інструкцій: поки одна декодується, друга виконується, третя зчитується. Збільшує throughput.' },
          { term: 'DMA', def: 'Direct Memory Access — контролер пересилає дані між пристроєм і RAM без участі CPU. Використовується для I/O.' },
          { term: 'GPU', def: 'Graphics Processing Unit — багато простих ядер (тисячі) для масово-паралельних задач: графіка, ML.' },
          { term: 'NVMe', def: 'Non-Volatile Memory Express — протокол для SSD через PCIe. ~10× швидше за SATA.' }
        ],
        cards: [
          { front: 'Регістр vs L1 кеш — який швидший?', back: 'Register: 1 такт. L1: 3-4 такти. Register — найшвидший.' },
          { front: 'RISC vs CISC?', back: 'RISC (ARM): мало простих регулярних інструкцій. CISC (x86): багато складних. Сучасні x86 всередині — micro-ops (RISC-стиль).' },
          { front: 'Фон Нейман vs Гарвард?', back: 'Фон Нейман: одна шина для коду і даних. Гарвард: окремі (ARM Cortex-M).' },
          { front: 'Cache hit ratio — це що?', back: 'Hits / (Hits + Misses). 95%+ — добре. Менше — вузьке місце.' },
          { front: 'Скільки байтів у float64?', back: '8 байтів (64 біти): 1 знак + 11 експонента + 52 мантиса.' },
          { front: '2¹⁰ = ?', back: '1024. КБ ≈ 10³, але точно 1024 байт.' },
          { front: 'SSD vs HDD — швидкість?', back: 'SSD ~500 МБ/с (SATA), 3-7 ГБ/с (NVMe). HDD 100-200 МБ/с + механічна затримка ~10 мс.' },
          { front: 'Branch prediction — що це?', back: 'CPU вгадує куди піде if-else у конвейєрі. Помилка = скидання конвейєра.' },
          { front: 'SIMD — для чого?', back: 'Single Instruction, Multiple Data: одна інструкція на векторі чисел. SSE/AVX (x86), NEON (ARM).' },
          { front: '0xFF у десятковій?', back: '255. F=15, 15·16+15 = 255.' },
          { front: 'Скільки бітів у MAC-адресі?', back: '48 бітів = 6 байтів.' },
          { front: 'IPv4 — скільки бітів?', back: '32 біти = 4 байти. Записується 4 числа 0-255 через крапку.' }
        ],
        lifehacks: [
          { title: 'Швидкий перерахунок степенів 2', text: '2¹⁰ ≈ 10³ (1024). 2²⁰ ≈ 10⁶ (МБ). 2³⁰ ≈ 10⁹ (ГБ). 2⁴⁰ ≈ 10¹² (ТБ). Використовуй ці аналогії для усного підрахунку.' },
          { title: 'Hex ↔ Binary за 4 біти', text: '1 hex-цифра = 4 біти. 0xFF = 0b11111111. Розглядай hex як "пакування" 4 бітів.' },
          { title: 'Binary AND/OR/XOR швидко', text: 'AND = "1 тільки якщо обидва 1". OR = "1 якщо хоч один". XOR = "1 якщо ріжуться". Працюй побітно.' },
          { title: 'Cache miss дорогий', text: 'L1 miss → L2 (~10× повільніше). L3 miss → RAM (~30× повільніше). Добре проєктований код працює "локально" з даними.' },
          { title: 'Endianness ловить тільки на низькому рівні', text: 'Якщо ти не пишеш драйвери чи мережевий протокол — endianness не побачиш. ASCII-текст ідентичний.' },
          { title: 'GPU vs CPU — паралелізм', text: 'GPU = тисячі простих ядер. CPU = десятки розумних. ML/графіка → GPU. Logic/IO → CPU.' }
        ]
      },

      {
        key: 'software-eng',
        title: 'Інженерія програмного забезпечення',
        summary: [
          { type: 'p', text: '<strong>10-14% (~17 шт.)</strong> Найбільший тематичний блок. Як організовувати роботу команди над великим проєктом.' },
          { type: 'h', text: 'SDLC — life cycle' },
          { type: 'ul', items: [
            '<strong>Waterfall</strong>: послідовно (вимоги → дизайн → реалізація → тести → запуск). Жорстко, але передбачувано.',
            '<strong>Agile</strong>: ітеративно. Невеликі цикли (sprint), постійний feedback.',
            '<strong>Scrum</strong>: фреймворк Agile. Sprint 2-4 тижні, daily standup, retrospective.',
            '<strong>Kanban</strong>: візуальна дошка зі статусами (TODO / In Progress / Done). Без обов\'язкового sprint.',
            '<strong>DevOps</strong>: усунення стіни між Dev і Ops. CI/CD, моніторинг, IaC.'
          ]},
          { type: 'h', text: 'SOLID (5 принципів ОО-дизайну)' },
          { type: 'ol', items: [
            '<strong>S</strong> — Single Responsibility: одна відповідальність на клас',
            '<strong>O</strong> — Open/Closed: відкрите для розширення, закрите для модифікації',
            '<strong>L</strong> — Liskov Substitution: підтип може замінити базовий тип без поломки',
            '<strong>I</strong> — Interface Segregation: багато спеціалізованих інтерфейсів краще за один великий',
            '<strong>D</strong> — Dependency Inversion: залеж від абстракцій, не від конкретних класів'
          ]},
          { type: 'h', text: 'Тестування — піраміда' },
          { type: 'ul', items: [
            '<strong>Unit</strong>: тест однієї функції/класу. Швидкі, багато (60-70%).',
            '<strong>Integration</strong>: тест компонентів разом. Середня кількість (20-30%).',
            '<strong>E2E</strong>: тест як користувач (UI). Повільні, мало (5-10%).',
            'TDD: спочатку тест → потім код'
          ]},
          { type: 'h', text: 'Git workflow' },
          { type: 'ul', items: [
            '<strong>git clone</strong>: копія репозиторію',
            '<strong>git branch</strong>: створити гілку',
            '<strong>git pull / push</strong>: синхронізація з remote',
            '<strong>git merge</strong> vs <strong>rebase</strong>: 2 стилі об\'єднання',
            '<strong>Pull Request (PR)</strong>: запит на review перед merge'
          ]}
        ],
        glossary: [
          { term: 'Agile', def: 'Парасолькова філософія: ітераційна розробка, постійний фідбек, гнучкість до змін. Маніфест 2001 року.' },
          { term: 'Scrum', def: 'Фреймворк Agile. Sprint 2-4 тижні. Ролі: Product Owner, Scrum Master, Development Team. Артефакти: Product Backlog, Sprint Backlog, Increment.' },
          { term: 'CI/CD', def: 'Continuous Integration (автозбірка і тести при кожному коміті) + Continuous Delivery/Deployment (автозапуск у staging/production).' },
          { term: 'TDD', def: 'Test-Driven Development. Цикл "Red-Green-Refactor": спочатку failing test, потім min код, потім рефакторинг.' },
          { term: 'DRY', def: 'Don\'t Repeat Yourself. Один шматок логіки — в одному місці. Дублювання → баги синхронізації.' },
          { term: 'KISS', def: 'Keep It Simple, Stupid. Не ускладнюй раніше, ніж потрібно. Прості рішення легше підтримувати.' },
          { term: 'YAGNI', def: 'You Aren\'t Gonna Need It. Не пиши код "про запас" — більшість фіч ніколи не знадобляться.' },
          { term: 'Refactoring', def: 'Зміна структури коду без зміни поведінки. Покращує читабельність і підтримку.' },
          { term: 'Technical debt', def: 'Накопичений компроміс — швидке "костильне" рішення, яке доведеться переробляти. Як фінансовий борг.' },
          { term: 'Code review', def: 'Перевірка коду колегами перед merge. Знаходить баги, поширює знання, утримує стандарт.' },
          { term: 'Pull request (PR)', def: 'Запит на злиття гілки. Включає diff, опис змін, тести, дискусію в коментарях.' },
          { term: 'Microservices', def: 'Архітектурний стиль: один великий додаток розбито на маленькі незалежні сервіси, що спілкуються через API.' },
          { term: 'Monolith', def: 'Один великий додаток з усім кодом. Простіше деплоїти, але складно масштабувати окремі частини.' },
          { term: 'API', def: 'Application Programming Interface — контракт, як одна програма звертається до іншої. REST, gRPC, GraphQL.' },
          { term: 'Pattern (Singleton)', def: 'Гарантує, що клас має лише один екземпляр. Приклад: глобальна конфігурація, логер.' },
          { term: 'Pattern (Observer)', def: 'Об\'єкт повідомляє підписників про зміну стану. Приклад: event listeners у браузері.' },
          { term: 'Pattern (Factory)', def: 'Метод створення об\'єктів без вказання конкретного класу. Гнучкість при розширенні.' },
          { term: 'DI (Dependency Injection)', def: 'Залежності передаються ззовні (через конструктор/setter), а не створюються всередині. Дозволяє mock-тестування.' }
        ],
        cards: [
          { front: 'Що означає Agile?', back: 'Ітераційна розробка з постійним фідбеком. Маніфест: люди > процеси, робочий код > документація, співпраця > контракт, адаптація > план.' },
          { front: 'Скільки триває Sprint у Scrum?', back: '2-4 тижні. Найчастіше 2. Незмінна тривалість.' },
          { front: 'CI vs CD?', back: 'CI — автозбірка/тести при коміті. CD — автодеплой у staging/production.' },
          { front: 'TDD цикл?', back: 'Red (failing test) → Green (мінімум коду щоб passed) → Refactor (поліпшити структуру).' },
          { front: 'SOLID — розшифрувати літери', back: 'S Single Responsibility, O Open/Closed, L Liskov Substitution, I Interface Segregation, D Dependency Inversion.' },
          { front: 'DRY vs WET?', back: 'DRY — Don\'t Repeat Yourself (добре). WET — Write Everything Twice (погано).' },
          { front: 'Unit vs Integration test?', back: 'Unit — одна функція ізольовано (mock залежностей). Integration — кілька компонентів разом, реальні залежності.' },
          { front: 'Що показує піраміда тестування?', back: 'Базис — багато швидких unit. Середина — менше integration. Вершина — мало повільних E2E. Так дешевше.' },
          { front: 'Merge vs Rebase?', back: 'Merge — створює merge commit, історія розгалужена. Rebase — переписує комити, лінійна історія.' },
          { front: 'Що таке PR?', back: 'Pull Request — запит на review перед merge. Колеги читають diff, коментують, схвалюють.' },
          { front: 'Microservices vs Monolith?', back: 'Microservices — багато малих сервісів через API. Monolith — один великий додаток. Trade-off: гнучкість vs простота.' },
          { front: 'Singleton — для чого?', back: 'Один екземпляр класу на додаток (логер, конфіг, кеш).' },
          { front: 'Dependency Injection — суть?', back: 'Залежності класу передаються ззовні (через конструктор), а не створюються всередині. Полегшує тести (mock).' },
          { front: 'YAGNI — що означає?', back: 'You Aren\'t Gonna Need It. Не додавай функціонал "про запас" — найчастіше він не знадобиться, але створить складність.' }
        ],
        lifehacks: [
          { title: 'SOLID мнемоніка', text: 'S-O-L-I-D = "СОЛІД". Від Single до Dependency Inversion. На іспиті часто питають саме розшифровку.' },
          { title: 'Agile != Scrum', text: 'Agile — філософія. Scrum — один з фреймворків Agile. Kanban теж Agile. Не плутай.' },
          { title: 'Тести: Unit > Integration > E2E', text: 'У реальних проєктах: 70% unit, 20% integration, 10% E2E. Якщо у тебе 80% E2E — повільно і нестабільно.' },
          { title: 'TDD початково повільно, потім швидше', text: 'Перші тижні TDD — здається повільніше. Через місяць — швидше, бо менше регресій і впевненіший рефакторинг.' },
          { title: 'Pattern — це не магія', text: 'Pattern — це назва вже відомого рішення. Не намагайся "напхати" Singleton чи Factory скрізь — використовуй коли потрібно.' },
          { title: 'Microservices не для всіх', text: 'Якщо команда < 20 людей — monolith простіший. Microservices виправдовуються, коли різні частини мають дуже різні вимоги до масштабування.' },
          { title: 'PR має бути малий', text: 'Великі PR (>500 рядків) погано рев\'юються. Розбивай на 2-3 менші — швидше merge і менше багів.' }
        ]
      },

      {
        key: 'ai',
        title: 'Штучний інтелект',
        summary: [
          { type: 'p', text: '<strong>6-8% (~10 шт.)</strong> ML-основи, нейромережі, етика, LLM.' },
          { type: 'h', text: 'Типи навчання' },
          { type: 'ul', items: [
            '<strong>Supervised</strong>: дані з мітками (label). Класифікація і регресія.',
            '<strong>Unsupervised</strong>: дані без міток. Кластеризація, dimension reduction.',
            '<strong>Reinforcement</strong>: агент діє в середовищі, отримує винагороди (RL, AlphaGo).'
          ]},
          { type: 'h', text: 'Основні метрики' },
          { type: 'ul', items: [
            '<strong>Accuracy</strong>: % правильних. Обережно з незбалансованими класами.',
            '<strong>Precision</strong>: TP / (TP+FP). Скільки з обраних — правильні.',
            '<strong>Recall</strong>: TP / (TP+FN). Скільки з реальних — знайшли.',
            '<strong>F1</strong>: гармонічне середнє Precision і Recall.',
            '<strong>ROC-AUC</strong>: оцінює бінарний класифікатор за всіма threshold.'
          ]},
          { type: 'h', text: 'Нейромережі' },
          { type: 'ul', items: [
            '<strong>Перцептрон</strong>: один нейрон з ваговими сумами і функцією активації',
            '<strong>FFN/MLP</strong>: багато шарів повнозв\'язаних нейронів',
            '<strong>CNN</strong>: для зображень. Згорткові шари вловлюють локальні патерни.',
            '<strong>RNN/LSTM</strong>: для послідовностей. Має пам\'ять про попередні токени.',
            '<strong>Transformer</strong>: attention-механізм. Основа GPT, BERT, T5.'
          ]},
          { type: 'h', text: 'LLM (Large Language Models)' },
          { type: 'ul', items: [
            '<strong>Tokenization</strong>: розбиття тексту на токени (subword)',
            '<strong>Pre-training</strong>: на величезному корпусі без специфічних задач',
            '<strong>Fine-tuning</strong>: дообучення на вузькому датасеті',
            '<strong>RLHF</strong>: дообучення через зворотний зв\'язок людей',
            '<strong>Prompt engineering</strong>: майстерність формулювати запит'
          ]}
        ],
        glossary: [
          { term: 'Machine Learning', def: 'Підрозділ AI, де модель вчиться з даних замість явного програмування правил. Категорії: supervised / unsupervised / reinforcement.' },
          { term: 'Supervised learning', def: 'Навчання на маркованих даних (input → label). Задачі: classification (категорії) і regression (числове значення).' },
          { term: 'Unsupervised learning', def: 'Без міток. Шукає прихованих структури: кластери (k-means), низьку розмірність (PCA, t-SNE, UMAP).' },
          { term: 'Reinforcement learning', def: 'Агент взаємодіє з середовищем, отримує винагороду. Використовується в іграх (AlphaGo), робототехніці.' },
          { term: 'Overfitting', def: 'Модель занадто пасує до тренувального набору і втрачає узагальнення. Симптом: train accuracy висока, test — низька.' },
          { term: 'Underfitting', def: 'Модель надто проста, не вловила залежність. Train і test низькі.' },
          { term: 'Train/Validation/Test split', def: 'Розподіл даних. Train — для навчання. Validation — для підбору гіперпараметрів. Test — для остаточної оцінки.' },
          { term: 'Cross-validation', def: 'Розділення даних на K частин і тренування K разів. Зменшує залежність від випадкового розбиття.' },
          { term: 'Activation function', def: 'Нелінійна функція в нейроні: ReLU (max(0,x)), Sigmoid (0..1), Tanh (-1..1), Softmax (для класифікації).' },
          { term: 'Loss function', def: 'Метрика, що мінімізується під час навчання. MSE (регресія), Cross-Entropy (класифікація).' },
          { term: 'Gradient descent', def: 'Алгоритм оптимізації: рухаємось проти градієнта функції втрат. Варіанти: SGD, Adam, RMSprop.' },
          { term: 'Backpropagation', def: 'Алгоритм обчислення градієнтів у нейромережі від виходу до входу. Дозволяє ефективно тренувати глибокі мережі.' },
          { term: 'Embedding', def: 'Векторне представлення об\'єкта (слова, картинки) у просторі низької розмірності. Близькі за сенсом — близькі у просторі.' },
          { term: 'Transformer', def: 'Архітектура нейромережі, що базується на self-attention. Замінила RNN у NLP. Основа GPT, BERT, T5.' },
          { term: 'Attention', def: 'Механізм, що дозволяє моделі "звернути увагу" на релевантні частини входу при формуванні виходу.' },
          { term: 'LLM', def: 'Large Language Model — модель з мільярдами параметрів, натренована на текстах. Приклади: GPT-4, Claude, LLaMA.' },
          { term: 'Few-shot learning', def: 'Виконання задачі моделлю з декількох прикладів у промті, без додаткового тренування.' },
          { term: 'Hallucination', def: 'Коли LLM генерує переконливо звучаючу, але фактично неправильну інформацію. Не підкреслено в тренувальних даних.' },
          { term: 'RAG', def: 'Retrieval-Augmented Generation — комбінація LLM з пошуком: спочатку знаходимо релевантні документи, потім генеруємо відповідь.' },
          { term: 'Bias in AI', def: 'Систематична упередженість моделі через нерепрезентативні тренувальні дані. Етична проблема в обличчі-розпізнаванні, кредитному скорингу тощо.' }
        ],
        cards: [
          { front: 'Supervised vs Unsupervised vs Reinforcement?', back: 'Supervised: input+label. Unsupervised: без label. Reinforcement: агент+винагорода у середовищі.' },
          { front: 'Overfitting — як впізнати?', back: 'Train accuracy 99%, test accuracy 60%. Модель запам\'ятала тренування, не узагальнила.' },
          { front: 'Як боротися з overfitting?', back: 'Більше даних, регуляризація (L1/L2/dropout), early stopping, cross-validation, простіша модель.' },
          { front: 'Precision vs Recall — у чому різниця?', back: 'Precision: TP/(TP+FP) — точність обраних. Recall: TP/(TP+FN) — скільки з реальних знайшли.' },
          { front: 'Що таке F1-score?', back: 'Гармонічне середнє Precision і Recall. Корисне коли важливі обидві метрики, особливо при незбалансованих класах.' },
          { front: 'CNN — для чого?', back: 'Convolutional NN — для зображень і просторових даних. Згорткові шари вловлюють локальні патерни.' },
          { front: 'RNN vs Transformer?', back: 'RNN — послідовно (LSTM, GRU). Transformer — паралельно через self-attention. Transformer швидший і кращий для довгих послідовностей.' },
          { front: 'ReLU — формула?', back: 'max(0, x). Якщо x ≥ 0, повертає x. Інакше 0. Найпопулярніша активація.' },
          { front: 'Backpropagation — для чого?', back: 'Обчислення градієнтів функції втрат по параметрах мережі. Зробив тренування глибоких мереж практично можливим.' },
          { front: 'Embedding — це що?', back: 'Вектор у просторі низької розмірності. Слова з близьким сенсом — близькі в просторі. Word2Vec, GloVe, BERT embeddings.' },
          { front: 'Self-attention — суть?', back: 'Кожен токен у послідовності "звертає увагу" на всі інші токени. Зважує їх важливість для свого представлення.' },
          { front: 'Hallucination LLM — що це?', back: 'Модель генерує впевнено звучаючу, але невірну інформацію. Не може "сказати, що не знає" без спеціального тренування.' },
          { front: 'RAG — навіщо?', back: 'Retrieval-Augmented Generation: робота з актуальною інформацією без перетренування моделі. Спочатку пошук, потім генерація.' },
          { front: 'Few-shot vs Zero-shot?', back: 'Zero-shot — модель робить задачу без прикладів. Few-shot — з 2-5 прикладами в промті.' }
        ],
        lifehacks: [
          { title: 'Класифікація vs Регресія', text: 'Класифікація — категорія (cat/dog). Регресія — число (ціна, температура). Метрики різні: accuracy/F1 vs MSE/MAE.' },
          { title: 'Незбалансовані класи — accuracy брехня', text: 'Якщо 99% — клас A, 1% — клас B, передбач завжди A → 99% accuracy. Але recall класу B = 0%. Дивись F1.' },
          { title: 'Train ≠ Test ніколи', text: 'Тестовий набір ВВАЖАЄШ "у майбутньому". Не торкайся його під час підбору гіперпараметрів. Інакше data leakage → ілюзорна точність.' },
          { title: 'Гіперпараметри vs параметри', text: 'Параметри — те, що модель вчить (ваги). Гіперпараметри — що ти задаєш (learning rate, кількість шарів, batch size).' },
          { title: 'Простіша модель = менший overfitting', text: 'Лінійна регресія на 100 точках навчиться без overfitting. Глибока нейромережа на 100 точках — гарантовано переобучиться.' },
          { title: 'LLM не "знає" — вгадує токени', text: 'LLM передбачає наступний токен на основі статистики. Не має внутрішньої "істини" — тому hallucinations.' },
          { title: 'Prompt engineering — реальна дисципліна', text: 'Якість промту впливає на 30-50% точності. Структуруй: контекст, задача, формат відповіді, приклади.' }
        ]
      }

    ]
  };
})();
