/* theory/efvv-it-cheatsheet.js — компактна шпаргалка для ЄФВВ ІТ.
   Картки за 10 розділами МОН №552. */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.cheatsheet = window.EVI_DATA.cheatsheet || {};
  window.EVI_DATA.cheatsheet['efvv-it'] = {
    title: 'Шпаргалка ЄФВВ ІТ',
    subtitle: '10 розділів МОН №552 × ключові формули, абревіатури, маркери. 140 балів за 180 хв.',
    sectionLabels: {
      'algorithms':    'Алгоритми',
      'architecture':  'Архітектура',
      'databases':     'Бази даних',
      'software-eng':  'Інженерія ПЗ',
      'cybersecurity': 'Кібербезпека',
      'math':          'Прикладна математика',
      'networks':      'Мережі',
      'os':            'ОС',
      'programming':   'Основи мов прог.',
      'ai':            'Штучний інтелект'
    },
    cards: [

      // ---------- АЛГОРИТМИ ----------
      { section: 'algorithms', kind: 'kvp', title: 'Big-O — складність',
        pairs: [
          ['O(1)', 'постійна (hash lookup)'],
          ['O(log n)', 'логарифмічна (binary search)'],
          ['O(n)', 'лінійна (linear scan)'],
          ['O(n log n)', 'merge sort, quicksort avg'],
          ['O(n²)', 'bubble, insertion, selection sort'],
          ['O(2^n)', 'експоненційна (brute force)']
        ] },

      { section: 'algorithms', kind: 'kvp', title: 'Сортування',
        pairs: [
          ['Bubble', 'O(n²), стабільне, in-place'],
          ['Insertion', 'O(n²) but O(n) для майже відсортованих'],
          ['Selection', 'O(n²), не стабільне'],
          ['Merge', 'O(n log n), стабільне, O(n) пам\'ять'],
          ['Quick', 'O(n log n) avg, O(n²) worst'],
          ['Heap', 'O(n log n), in-place, не стабільне']
        ] },

      { section: 'algorithms', kind: 'kvp', title: 'Графи',
        pairs: [
          ['BFS (черга)', 'найкоротший шлях у незваженому'],
          ['DFS (стек/рекурсія)', 'обхід, цикли, топсорт'],
          ['Dijkstra', 'найкоротший шлях у зваженому (без негативних)'],
          ['Bellman-Ford', 'з негативними вагами, O(V·E)'],
          ['Floyd-Warshall', 'усі-до-всіх, O(V³)'],
          ['Топ-сорт', 'тільки для DAG (без циклів)']
        ] },

      { section: 'algorithms', kind: 'list', title: 'Парадигми',
        items: ['Divide & Conquer — розділяй (merge sort)', 'Greedy — локально оптимально (Dijkstra)', 'DP — розбиття + мемоізація (Fibonacci, Knapsack)', 'Backtracking — спроба + відкат (8 ферзів)'] },

      { section: 'algorithms', kind: 'list', title: 'Структури даних',
        items: ['Stack — LIFO (call stack, undo)', 'Queue — FIFO (BFS, scheduling)', 'Hash table — O(1) avg, колізії', 'Heap — пріоритетна черга, O(log n) insert', 'BST — O(log n) avg; AVL/RB — балансовані', 'Trie — пошук рядків'] },

      // ---------- АРХІТЕКТУРА ----------
      { section: 'architecture', kind: 'kvp', title: 'Принципи архітектури',
        pairs: [
          ['Фон-Нейман', 'програма + дані в одній пам\'яті'],
          ['Гарвардська', 'окрема пам\'ять для коду і даних'],
          ['CISC (x86)', 'багато складних інструкцій'],
          ['RISC (ARM)', 'мало простих, fixed-length']
        ] },

      { section: 'architecture', kind: 'list', title: 'Ієрархія пам\'яті (швидкість →)',
        items: ['Регістри (1 такт)', 'L1 cache (~1 нс)', 'L2 cache (~3-10 нс)', 'L3 cache (~10-20 нс)', 'RAM (~100 нс)', 'SSD (~100 мкс)', 'HDD (~10 мс)'] },

      { section: 'architecture', kind: 'kvp', title: 'Кеш',
        pairs: [
          ['Direct mapped', '1 рядок RAM → 1 рядок кешу'],
          ['Fully associative', 'будь-який рядок будь-куди'],
          ['Set associative N-way', 'компроміс'],
          ['LRU / LFU / FIFO', 'політики витіснення'],
          ['Cache hit/miss', 'ratio = hits / accesses']
        ] },

      { section: 'architecture', kind: 'list', title: 'Конвеєр (pipeline)',
        items: ['IF → ID → EX → MEM → WB (5 стадій MIPS)', 'Hazards: data, control, structural', 'Branch prediction для control hazards'] },

      // ---------- БАЗИ ДАНИХ ----------
      { section: 'databases', kind: 'list', title: 'ACID',
        items: ['Atomicity — все або нічого', 'Consistency — invariants зберігаються', 'Isolation — транзакції не бачать одна одну (рівні)', 'Durability — зафіксоване не зникне'] },

      { section: 'databases', kind: 'kvp', title: 'Рівні ізоляції',
        pairs: [
          ['Read Uncommitted', 'dirty reads OK (найслабший)'],
          ['Read Committed', 'без dirty, але non-repeatable'],
          ['Repeatable Read', 'без non-repeatable, але phantom'],
          ['Serializable', 'найсуворіший, повна ізоляція']
        ] },

      { section: 'databases', kind: 'kvp', title: 'Нормальні форми',
        pairs: [
          ['1NF', 'атомарні значення, без повторюваних груп'],
          ['2NF', '1NF + усі неключові залежать від ВСЬОГО PK'],
          ['3NF', '2NF + немає транзитивних залежностей'],
          ['BCNF', '3NF + кожен detregminant — superkey']
        ] },

      { section: 'databases', kind: 'kvp', title: 'JOINs',
        pairs: [
          ['INNER', 'тільки збіги'],
          ['LEFT', 'усі з лівої + збіги (NULL якщо нема)'],
          ['RIGHT', 'усі з правої'],
          ['FULL OUTER', 'обидві + NULL'],
          ['CROSS', 'декартів добуток']
        ] },

      { section: 'databases', kind: 'list', title: 'Індекси',
        items: ['B-tree — діапазонні запити', 'Hash — точний пошук', 'Bitmap — колонки з малою кардинальністю', 'Composite — багатоколоночні (порядок важливий)', 'Covering — містить усі потрібні стовпці'] },

      { section: 'databases', kind: 'kvp', title: 'CAP теорема',
        pairs: [
          ['C onsistency', 'усі бачать однакові дані'],
          ['A vailability', 'кожен запит отримує відповідь'],
          ['P artition tolerance', 'працює при розділенні мережі']
        ],
        note: 'Можна обрати лише 2 з 3. Розподілені БД — CP або AP.' },

      // ---------- ІНЖЕНЕРІЯ ПЗ ----------
      { section: 'software-eng', kind: 'kvp', title: 'SDLC моделі',
        pairs: [
          ['Waterfall', 'фіксований порядок фаз'],
          ['V-model', 'кожна фаза → відповідний рівень тестування'],
          ['Spiral', 'ітерації + risk analysis'],
          ['Agile', 'короткі спринти, адаптивність'],
          ['Scrum', 'sprint, daily, retro, demo'],
          ['Kanban', 'WIP-limit, безперервний потік']
        ] },

      { section: 'software-eng', kind: 'list', title: 'SOLID',
        items: ['S — Single Responsibility', 'O — Open/Closed (відкритий до розширення, закритий до модифікації)', 'L — Liskov Substitution', 'I — Interface Segregation', 'D — Dependency Inversion'] },

      { section: 'software-eng', kind: 'kvp', title: 'Design patterns',
        pairs: [
          ['Singleton', 'один екземпляр'],
          ['Factory', 'створення без вказання класу'],
          ['Observer', 'subscriber/publisher'],
          ['Strategy', 'взаємозамінні алгоритми'],
          ['Decorator', 'розширення без спадкування'],
          ['Adapter', 'інтерфейсний переклад']
        ] },

      { section: 'software-eng', kind: 'list', title: 'Tests piramid',
        items: ['Unit (багато, швидкі) — окремі функції', 'Integration (середньо) — модулі разом', 'E2E (мало, повільні) — повний flow'],
        note: 'Чим вище — тим менше і повільніше.' },

      { section: 'software-eng', kind: 'kvp', title: 'Technical debt — 4 типи (Fowler)',
        pairs: [
          ['Deliberate prudent', 'свідомо, з планом ("викинемо завтра")'],
          ['Deliberate reckless', 'свідомо, без плану'],
          ['Inadvertent prudent', 'невдало, але вчимось'],
          ['Inadvertent reckless', 'не знаємо, що нагадили']
        ] },

      { section: 'software-eng', kind: 'list', title: '12-factor app',
        items: ['Codebase у VCS', 'Dependencies явні', 'Config — env vars', 'Backing services як attached resources', 'Build/release/run', 'Stateless processes', 'Port binding', 'Concurrency через scaling', 'Disposability', 'Dev/prod parity', 'Logs as streams', 'Admin processes — one-off'] },

      // ---------- КІБЕРБЕЗПЕКА ----------
      { section: 'cybersecurity', kind: 'list', title: 'CIA triad',
        items: ['Confidentiality — конфіденційність (шифрування)', 'Integrity — цілісність (хеші, підписи)', 'Availability — доступність (резерв, DoS-захист)'] },

      { section: 'cybersecurity', kind: 'kvp', title: 'Криптографія',
        pairs: [
          ['Симетричне (AES)', 'один ключ, швидко'],
          ['Асиметричне (RSA, ECC)', 'пара ключів, повільно'],
          ['Хеш (SHA-256)', 'одностороннє, fixed-length'],
          ['HMAC', 'хеш + ключ для аутентичності'],
          ['Digital signature', 'хеш + private key (RSA, ECDSA)']
        ] },

      { section: 'cybersecurity', kind: 'list', title: 'OWASP Top 10 (типові)',
        items: ['Injection (SQL, NoSQL, OS)', 'Broken Auth', 'Sensitive Data Exposure', 'XXE (XML external entity)', 'Broken Access Control', 'Misconfiguration', 'XSS', 'Insecure Deserialization', 'Vulnerable Components', 'Insufficient Logging'] },

      { section: 'cybersecurity', kind: 'kvp', title: 'Authentication / Authorization',
        pairs: [
          ['OAuth 2.0', 'делегування доступу (через 3rd-party)'],
          ['JWT', 'header.payload.signature, base64url'],
          ['SAML', 'XML-based SSO для enterprise'],
          ['Kerberos', 'тікети + KDC, AD'],
          ['MFA', 'дві з трьох: knows / has / is']
        ] },

      { section: 'cybersecurity', kind: 'list', title: 'STRIDE — threat modeling',
        items: ['S — Spoofing (підміна особи)', 'T — Tampering (зміна даних)', 'R — Repudiation (заперечення дії)', 'I — Information Disclosure (витік)', 'D — Denial of Service', 'E — Elevation of Privilege'] },

      { section: 'cybersecurity', kind: 'list', title: 'Атаки',
        items: ['SQL injection — \' OR 1=1 -- (захист: prepared statements)', 'XSS — <script> у вводі (захист: екранування output)', 'CSRF — підроблений запит з іншого сайту (захист: CSRF token)', 'MITM — посередник у з\'єднанні (захист: HTTPS, certificate pinning)', 'DoS/DDoS — переповнення (захист: rate limit, CDN)', 'Phishing — соціальна інженерія'] },

      // ---------- ПРИКЛАДНА МАТЕМАТИКА ----------
      { section: 'math', kind: 'formula', title: 'Дискретна математика',
        formulas: [
          'C(n,k) = n! / (k! · (n-k)!)',
          'P(n,k) = n! / (n-k)!',
          'A^k = повторення з порядком',
          '|A∪B| = |A| + |B| - |A∩B|',
          '∑ k=1..n  k = n(n+1)/2',
          '∑ k=1..n  k² = n(n+1)(2n+1)/6'
        ] },

      { section: 'math', kind: 'formula', title: 'Похідні',
        formulas: [
          '(x^n)\' = n · x^(n-1)',
          '(sin x)\' = cos x; (cos x)\' = -sin x',
          '(e^x)\' = e^x',
          '(ln x)\' = 1/x',
          '(u·v)\' = u\'v + uv\'',
          '(u/v)\' = (u\'v - uv\') / v²',
          'Chain rule: f(g(x))\' = f\'(g) · g\'(x)'
        ] },

      { section: 'math', kind: 'formula', title: 'Інтеграли',
        formulas: [
          '∫ x^n dx = x^(n+1)/(n+1) + C, n≠-1',
          '∫ 1/x dx = ln|x| + C',
          '∫ e^x dx = e^x + C',
          '∫ sin x dx = -cos x + C',
          '∫ cos x dx = sin x + C'
        ] },

      { section: 'math', kind: 'formula', title: 'Ймовірність',
        formulas: [
          'P(A) = сприятливі / всі',
          'P(A∩B) = P(A)·P(B), якщо незалежні',
          'P(A|B) = P(A∩B) / P(B)',
          'Bayes: P(A|B) = P(B|A)·P(A) / P(B)',
          'E(X) = Σ x·P(x)',
          'Var(X) = E(X²) - (E(X))²'
        ] },

      { section: 'math', kind: 'list', title: 'Лінійна алгебра',
        items: ['Det(A) — визначник', 'A⁻¹ існує ⟺ det(A) ≠ 0', 'Av = λv — власні вектори/значення', 'Ax = b → метод Гауса, Крамер', 'Кронекер-Капеллі: rank(A) = rank(A|b) ⟺ є розв\'язок'] },

      { section: 'math', kind: 'list', title: 'Предикати і квантори',
        items: ['∀x P(x) — для всіх x P істинне', '∃x P(x) — існує x, для якого P істинне', '¬∀x P(x) = ∃x ¬P(x)', '¬∃x P(x) = ∀x ¬P(x)', 'Порядок: ∀∃ ≠ ∃∀'] },

      // ---------- МЕРЕЖІ ----------
      { section: 'networks', kind: 'kvp', title: 'OSI 7 рівнів',
        pairs: [
          ['1. Physical', 'кабелі, біти'],
          ['2. Data Link', 'MAC, frames (Ethernet)'],
          ['3. Network', 'IP, маршрутизація'],
          ['4. Transport', 'TCP/UDP, ports'],
          ['5. Session', 'сесії'],
          ['6. Presentation', 'формат (TLS, encoding)'],
          ['7. Application', 'HTTP, DNS, SMTP, FTP']
        ],
        note: 'TCP/IP: Link / Internet / Transport / Application (4 рівні).' },

      { section: 'networks', kind: 'kvp', title: 'TCP vs UDP',
        pairs: [
          ['TCP', 'reliable, ordered, connection-oriented (web, email, ssh)'],
          ['UDP', 'unreliable, fast, connectionless (DNS, video, games)']
        ] },

      { section: 'networks', kind: 'kvp', title: 'Стандартні порти',
        pairs: [
          ['HTTP', '80'],
          ['HTTPS', '443'],
          ['SSH', '22'],
          ['DNS', '53 (UDP)'],
          ['SMTP', '25'],
          ['FTP', '20-21'],
          ['POP3 / IMAP', '110 / 143'],
          ['Telnet', '23']
        ] },

      { section: 'networks', kind: 'list', title: 'IP-адресація',
        items: ['IPv4 — 32 біт (192.168.0.1)', 'IPv6 — 128 біт', 'Subnet mask — /24 = 255.255.255.0', 'CIDR — /16 → 65k адрес', 'Private: 10.x, 172.16-31.x, 192.168.x'] },

      { section: 'networks', kind: 'list', title: 'Протоколи',
        items: ['DNS — name → IP (53)', 'DHCP — auto IP (67/68)', 'ARP — IP → MAC (Layer 2)', 'NAT — Private ↔ Public IP', 'ICMP — ping, traceroute'] },

      // ---------- ОС ----------
      { section: 'os', kind: 'kvp', title: 'Процес vs потік',
        pairs: [
          ['Процес', 'окремий address space'],
          ['Потік (thread)', 'shared address space у процесі'],
          ['Context switch (процес)', 'дорогий — повна зміна контексту'],
          ['Context switch (thread)', 'дешевший — тільки registers + stack']
        ] },

      { section: 'os', kind: 'kvp', title: 'Стани процесу',
        pairs: [
          ['New', 'створено'],
          ['Ready', 'готовий до CPU'],
          ['Running', 'виконується'],
          ['Waiting', 'чекає I/O'],
          ['Terminated', 'завершено']
        ] },

      { section: 'os', kind: 'kvp', title: 'Алгоритми планування CPU',
        pairs: [
          ['FCFS', 'first come first served (FIFO)'],
          ['SJF', 'shortest job first'],
          ['Round Robin', 'time quantum, fair'],
          ['Priority', 'за пріоритетом (risk: starvation)'],
          ['Multilevel queue', 'кілька черг']
        ] },

      { section: 'os', kind: 'list', title: 'Synchronization primitives',
        items: ['Mutex — тільки 1 thread', 'Semaphore (counting) — N threads', 'Spinlock — busy wait, для коротких критичних секцій', 'Monitor — об\'єкт з вбудованим mutex', 'Race condition — гонка без синхронізації', 'Deadlock — cycle of waiting (4 conditions)'] },

      { section: 'os', kind: 'list', title: 'Deadlock — 4 умови (Coffman)',
        items: ['Mutual exclusion', 'Hold and wait', 'No preemption', 'Circular wait'],
        note: 'Усунути ХОЧА Б ОДНУ — дедлок неможливий.' },

      { section: 'os', kind: 'kvp', title: 'Управління пам\'яттю',
        pairs: [
          ['Paging', 'сторінки фіксованого розміру'],
          ['Segmentation', 'сегменти змінного'],
          ['TLB', 'кеш транзляцій VA→PA'],
          ['Page fault', 'сторінки нема в RAM'],
          ['Swap', 'переміщення сторінок на disk'],
          ['LRU / FIFO / Optimal', 'page replacement']
        ] },

      // ---------- ОСНОВИ МОВ ПРОГРАМУВАННЯ ----------
      { section: 'programming', kind: 'list', title: 'Типи мов',
        items: ['Compiled (C, C++, Rust, Go) — у машинний код', 'Interpreted (Python, Ruby) — крок за кроком', 'JIT (Java, JS, C#) — байт-код + рантайм-компіляція', 'Static typing (Java, Go) — перевірка під час компіляції', 'Dynamic typing (Python, JS) — під час виконання'] },

      { section: 'programming', kind: 'kvp', title: 'Типи даних',
        pairs: [
          ['Primitive', 'int, float, bool, char'],
          ['Composite', 'struct, record, tuple'],
          ['Sequence', 'array, list, string'],
          ['Set / Map', 'unique / key-value'],
          ['Reference', 'pointer / object reference']
        ] },

      { section: 'programming', kind: 'list', title: 'OOP — 4 принципи',
        items: ['Encapsulation — приховання деталей', 'Inheritance — спадкування', 'Polymorphism — поліморфізм (overloading, overriding)', 'Abstraction — абстракція'] },

      { section: 'programming', kind: 'kvp', title: 'Передача параметрів',
        pairs: [
          ['By value', 'копіюється, оригінал недоторканий'],
          ['By reference', 'передається посилання, можна змінити'],
          ['Default values', 'якщо не передано — підставиться'],
          ['Variadic', 'довільна кількість (*args)']
        ] },

      { section: 'programming', kind: 'list', title: 'Higher-order functions',
        items: ['map(f, xs) — застосувати f до кожного', 'filter(p, xs) — залишити, де p істинне', 'reduce(f, xs, init) — згорнути в одне значення', 'lambda — анонімна функція'],
        note: 'Псевдокод (без синтаксису конкретної мови — вимога МОН).' },

      { section: 'programming', kind: 'list', title: 'Рекурсія',
        items: ['Базовий випадок (terminator) — обов\'язковий', 'Рекурсивний випадок — крок ближче до бази', 'Stack overflow — занадто глибоко', 'Tail recursion — оптимізація компілятором', 'Мемоізація — кешувати результати'] },

      { section: 'programming', kind: 'list', title: 'Exception handling',
        items: ['try — спроба', 'catch / except — обробити певний тип', 'finally — завжди виконати (cleanup)', 'throw / raise — кинути виняток', 'Не "ковтай" виключення без обробки'] },

      // ---------- ШТУЧНИЙ ІНТЕЛЕКТ ----------
      { section: 'ai', kind: 'kvp', title: 'Типи навчання',
        pairs: [
          ['Supervised', 'мітки є (classification, regression)'],
          ['Unsupervised', 'мітки нема (clustering, dimensionality reduction)'],
          ['Semi-supervised', 'часткові мітки'],
          ['Reinforcement', 'reward signal (Q-learning, policy gradients)']
        ] },

      { section: 'ai', kind: 'list', title: 'Класичні алгоритми',
        items: ['Linear / Logistic Regression', 'Decision Tree, Random Forest, Gradient Boosting (XGBoost)', 'k-NN — найближчі сусіди', 'k-Means — кластеризація', 'SVM — Support Vector Machine', 'Naive Bayes — для тексту'] },

      { section: 'ai', kind: 'list', title: 'Метрики',
        items: ['Accuracy = (TP+TN) / усі', 'Precision = TP / (TP+FP) — з обраних правильних', 'Recall = TP / (TP+FN) — з реальних знайдених', 'F1 = 2·P·R / (P+R)', 'AUC-ROC — площа під кривою', 'MSE / MAE — для регресії'] },

      { section: 'ai', kind: 'kvp', title: 'Нейронні мережі',
        pairs: [
          ['Perceptron', 'базовий нейрон'],
          ['MLP', 'повнозв\'язна мережа'],
          ['CNN', 'для зображень (convolutions)'],
          ['RNN / LSTM / GRU', 'для послідовностей'],
          ['Transformer', 'self-attention (GPT, BERT)'],
          ['Activation', 'ReLU, sigmoid, tanh, softmax']
        ] },

      { section: 'ai', kind: 'list', title: 'Типові проблеми',
        items: ['Overfitting — добре на train, погано на test (regularization, dropout, early stop)', 'Underfitting — погано всюди (більша модель, кращі фічі)', 'Class imbalance — SMOTE, weighted loss', 'Data leakage — train/test mix'] },

      { section: 'ai', kind: 'list', title: 'Gradient descent',
        items: ['θ = θ - α·∇J(θ)', 'Batch GD — весь датасет', 'SGD — один приклад', 'Mini-batch — компроміс', 'Adam — adaptive learning rate (default choice)'] },

      { section: 'ai', kind: 'kvp', title: 'AI vs ML vs DL',
        pairs: [
          ['AI', 'найширше поняття: будь-яка "розумна" поведінка'],
          ['ML', 'підмножина AI: вчиться з даних'],
          ['DL', 'підмножина ML: глибокі нейромережі'],
          ['LLM', 'transformer на текст: GPT, Claude, Gemini']
        ] }

    ]
  };
})();
