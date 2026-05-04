/* course/efvv-it/09-programming.js — Основи мов програмування (8-10%, ~14 завдань) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['programming'] = {
    key: 'programming',
    title: 'Основи мов програмування (псевдокод)',
    subtitle: '8-10% (~14 завдань) — ВАЖЛИВО: програма МОН №552 ЗАБОРОНЯЄ синтаксис конкретних мов',
    estimatedMinutes: 90,
    sections: [
      {
        type: 'intro',
        title: '1. Особливості розділу',
        lead: 'Цей розділ перевіряє КОНЦЕПЦІЇ програмування, а не знання конкретної мови. Усі завдання — на псевдокоді.',
        body: [
          { type: 'p', text: '<strong>КРИТИЧНО:</strong> наказ МОН №552 від 19.04.2024 ЗАБОРОНЯЄ використовувати синтаксис конкретних мов (Python, Java, JS, C++) у завданнях. Тільки псевдокод і концептуальні питання.' },
          { type: 'p', text: '<strong>Що тут перевіряють:</strong> 1) базові конструкції (змінні, цикли, if), 2) функції і параметри (by value/reference), 3) ООП (4 принципи), 4) парадигми (imperative, functional, declarative), 5) типізація (static/dynamic, strong/weak), 6) винятки (try-catch-finally), 7) рекурсія (Hanoi, Fibonacci з мемоізацією), 8) lambda і HOF (map/filter/reduce), 9) generics, 10) async (callbacks→promises→async/await), 11) scope (local/global/closure), 12) структури даних — порівняння, 13) GC.' }
        ],
        exam_relevance: '~14 завдань на варіант. Концептуальні питання, не питання синтаксису.'
      },
      {
        type: 'map',
        title: '2. Карта',
        items: [
          { name: 'Базові конструкції', short: 'змінна, цикл, if, функція' },
          { name: 'Типи даних', short: 'int, float, string, bool, array' },
          { name: 'Scope', short: 'local, global, closure' },
          { name: 'Параметри', short: 'by value, by reference, default values' },
          { name: 'Структури даних', short: 'array vs linked list vs hash vs tree' },
          { name: 'ООП — 4 принципи', short: 'Інкапсуляція, спадковість, поліморфізм, абстракція' },
          { name: 'Парадигми', short: 'imperative, OOP, functional, declarative' },
          { name: 'Типізація', short: 'static/dynamic, strong/weak' },
          { name: 'Винятки', short: 'try/catch/finally' },
          { name: 'Рекурсія', short: 'Hanoi, Fibonacci з мемоізацією' },
          { name: 'Lambda / HOF', short: 'map, filter, reduce — концептуально' },
          { name: 'Generics', short: 'параметризовані типи' },
          { name: 'Async', short: 'callbacks → promises → async/await' },
          { name: 'GC', short: 'garbage collection' }
        ]
      },
      {
        type: 'concepts',
        title: '3. Концепції',
        concepts: [
          { name: 'Змінна', def: 'Іменована комірка пам\'яті для зберігання значення певного типу.', example: 'НЕХАЙ age ← 25 — змінна age типу "ціле число" зі значенням 25.', note: 'Static-typed мови: тип фіксується при оголошенні. Dynamic: тип визначається у момент привласнення.' },
          { name: 'Функція', def: 'Іменований блок коду з параметрами і поверненим значенням.', code: 'ФУНКЦІЯ add(a, b)\n   ПОВЕРНУТИ a + b\n\nresult ← add(3, 5)   // result отримує значення 8', note: 'Pure function (чиста функція): однакові параметри → однаковий результат, без побічних ефектів (не змінює зовнішній стан).' },
          { name: 'Цикл for', def: 'Повторення блоку коду фіксовану кількість разів (детермінований цикл).', code: 'ДЛЯ i ВІД 1 ДО 10\n   ВИВЕСТИ i', example: 'Виводить числа 1-10. Лічильник i змінюється від 1 до 10.' },
          { name: 'Цикл while', def: 'Повторення поки умова істинна (індетермінований цикл).', code: 'ПОКИ count < 100\n   count ← count + 1', note: 'Без зміни умови всередині — нескінченний цикл. Завжди передбачай умову виходу (exit condition).' },
          { name: 'Умовний оператор if', def: 'Розгалуження виконання за логічною умовою.', code: 'ЯКЩО age ≥ 18 ТО\n   ВИВЕСТИ "повнолітній"\nІНАКШЕ\n   ВИВЕСТИ "неповнолітній"', note: 'Можна вкладати: if-else if-else. Для кількох дискретних випадків — switch / case.' },
          { name: 'Масив (array)', def: 'Впорядкована колекція однотипних елементів з прямим доступом за індексом O(1).', example: 'arr[0] ← 5, arr[1] ← 10, arr[2] ← 15. Індексація з 0 — у більшості сучасних мов.' },
          { name: 'Scope (область видимості)', def: 'Область, у якій змінна доступна. <strong>Local</strong> — у функції/блоці. <strong>Global</strong> — у всьому модулі. <strong>Closure</strong> — внутрішня функція "пам\'ятає" змінні зовнішньої.', code: 'global_var ← 10                  // global scope\n\nФУНКЦІЯ outer()\n   local_var ← 5                 // local до outer\n   ФУНКЦІЯ inner()\n      ПОВЕРНУТИ local_var + 1   // closure: бачить local_var\n   ПОВЕРНУТИ inner', note: 'Closure — функція з валізою змінних. Залишається жити навіть після завершення зовнішньої функції.' },
          { name: 'Параметри: by value vs by reference', def: '<strong>By value</strong>: у функцію передається КОПІЯ значення. Зміни всередині не впливають на оригінал. <strong>By reference</strong>: передається посилання — функція може змінити оригінал. <strong>By sharing</strong> (Python, Java для об\'єктів): передається посилання на об\'єкт, але не можна замінити сам об\'єкт.', code: 'ФУНКЦІЯ inc(x)            // by value\n   x ← x + 1              // змінює лише копію\n\nФУНКЦІЯ inc_ref(x)        // by reference\n   x ← x + 1              // змінює оригінал', note: 'Лайфхак: малюй стрілку. By value → нова коробка. By reference → стрілка на стару коробку.' },
          { name: 'Default параметри', def: 'Якщо аргумент не передано — використовується значення за замовчуванням.', code: 'ФУНКЦІЯ greet(name, greeting ← "Привіт")\n   ВИВЕСТИ greeting + ", " + name\n\ngreet("Маша")              // "Привіт, Маша"\ngreet("Юра", "Hello")      // "Hello, Юра"', note: 'Default — лише в кінці списку параметрів. Уникай mutable defaults у деяких мовах (Python list as default — пастка).' },
          { name: 'Структури даних — порівняння', def: 'Кожна структура має trade-offs. Вибір залежить від операцій, які найчастіші.', asciiInline: '╔══════════════╦══════════╦═══════════╦═══════════╦═══════════╗\n║ Структура    ║ Доступ   ║ Пошук     ║ Вставка   ║ Видалення ║\n╠══════════════╬══════════╬═══════════╬═══════════╬═══════════╣\n║ Array        ║ O(1)     ║ O(n)      ║ O(n)      ║ O(n)      ║\n║ Linked list  ║ O(n)     ║ O(n)      ║ O(1)*     ║ O(1)*     ║\n║ Hash table   ║ —        ║ O(1) avg  ║ O(1) avg  ║ O(1) avg  ║\n║ BST balanced ║ O(log n) ║ O(log n)  ║ O(log n)  ║ O(log n)  ║\n╚══════════════╩══════════╩═══════════╩═══════════╩═══════════╝\n* — за умови що знаємо позицію', note: 'Hash table — для швидкого пошуку за ключем. Tree — для впорядкованих даних з range queries.' },
          { name: 'Tower of Hanoi (рекурсія)', def: 'Класична задача: перенести n дисків з вежі A на вежу C через вежу B (більший диск НЕ можна на менший).', code: 'ФУНКЦІЯ hanoi(n, from, to, via)\n   ЯКЩО n = 1 ТО\n      ВИВЕСТИ "перенести диск 1: " + from + " → " + to\n      ПОВЕРНУТИ\n   hanoi(n − 1, from, via, to)         // перенести n-1 з from на via\n   ВИВЕСТИ "перенести диск " + n + ": " + from + " → " + to\n   hanoi(n − 1, via, to, from)         // перенести n-1 з via на to', example: 'hanoi(3, "A", "C", "B") → 7 кроків. Загалом для n дисків: 2ⁿ − 1 кроків.', note: 'Класичний приклад elegantного recursive thinking. Розкладаємо задачу на дві менші підзадачі.' },
          { name: 'Fibonacci з мемоізацією', def: 'Наївна рекурсія fib(n) = fib(n-1) + fib(n-2) — O(2ⁿ) (експоненційно повільна, бо повторно обчислює).', code: '// Без мемоізації — O(2^n):\nФУНКЦІЯ fib(n)\n   ЯКЩО n ≤ 1 ТО ПОВЕРНУТИ n\n   ПОВЕРНУТИ fib(n − 1) + fib(n − 2)\n\n// З мемоізацією — O(n):\nmemo ← порожня таблиця\nФУНКЦІЯ fib_memo(n)\n   ЯКЩО n ≤ 1 ТО ПОВЕРНУТИ n\n   ЯКЩО memo містить n ТО ПОВЕРНУТИ memo[n]\n   memo[n] ← fib_memo(n − 1) + fib_memo(n − 2)\n   ПОВЕРНУТИ memo[n]', example: 'fib(40) без memo: ~1 сек. З memo: <1 мс. Різниця в мільйони разів.', note: 'Мемоізація = top-down DP. Tabulation (заповнення таблиці знизу) = bottom-up DP — те саме, але без рекурсії.' },
          { name: '4 принципи ООП', def: '<strong>Інкапсуляція</strong> (приховування внутрішнього стану), <strong>Спадковість</strong> (наслідування полів і методів), <strong>Поліморфізм</strong> (один інтерфейс — багато реалізацій), <strong>Абстракція</strong> (виділення лише істотних характеристик через інтерфейси).', asciiInline: 'КЛАС Animal\n   МЕТОД makeSound() — абстрактний\n\nКЛАС Dog НАСЛІДУЄ Animal      // спадковість\n   МЕТОД makeSound()\n      ПОВЕРНУТИ "Woof"          // поліморфізм\n\nКЛАС Cat НАСЛІДУЄ Animal\n   МЕТОД makeSound()\n      ПОВЕРНУТИ "Meow"' },
          { name: 'Інкапсуляція', def: 'Приховування внутрішніх даних класу. Доступ до них надається лише через спеціальні методи (геттери/сеттери). Захищає від випадкових некоректних змін.', example: 'Поле balance оголошене як private (приватне) — пряме звернення ззовні заборонене; використовуються методи getBalance() і withdraw(amount), які можуть валідувати операцію.' },
          { name: 'Спадковість', def: 'Дочірній клас отримує поля і методи батьківського класу. Дозволяє повторне використання коду і встановлює відношення "є-таким" (is-a).', example: 'КЛАС Dog НАСЛІДУЄ Animal — Dog має все, що визначено в Animal, і може додати власні поля/методи або перевизначити (override) успадковані.' },
          { name: 'Поліморфізм', def: 'Один інтерфейс — багато реалізацій. Виклик одного й того самого методу на змінній типу A може виконати різний код залежно від реального підтипу.', example: 'animal.makeSound() поверне "Woof", якщо animal реально є Dog, або "Meow", якщо Cat. Виклик однаковий — поведінка різна.' },
          { name: 'Рекурсія', def: 'Функція кличе саму себе для розв\'язання меншої підзадачі. Обов\'язково має базовий випадок (зупинку).', code: 'ФУНКЦІЯ factorial(n)\n   ЯКЩО n ≤ 1 ТО\n      ПОВЕРНУТИ 1                    // базовий випадок\n   ПОВЕРНУТИ n * factorial(n − 1)     // рекурсивний крок', note: 'Без базового випадку — нескінченна рекурсія і переповнення стека (stack overflow).' },
          { name: 'Lambda і Higher-Order Functions (HOF)', def: '<strong>Lambda</strong> — анонімна функція в одному виразі. <strong>HOF</strong> — функція, що приймає або повертає інші функції. Класика: map, filter, reduce.', code: '// Lambda — функція без імені:\nincrement ← (x) → x + 1\nincrement(5)              // 6\n\n// MAP — застосовує функцію до кожного елемента:\nЧИСЛА ← [1, 2, 3, 4]\nMAP(ЧИСЛА, (x) → x * 2)   // [2, 4, 6, 8]\n\n// FILTER — залишає елементи, де функція повертає true:\nFILTER(ЧИСЛА, (x) → x > 2)  // [3, 4]\n\n// REDUCE — згортає колекцію в одне значення:\nREDUCE(ЧИСЛА, (acc, x) → acc + x, 0)   // 10 (сума)', note: 'Базис functional programming. Дозволяє декларативний стиль: ЩО, не ЯК.' },
          { name: 'Винятки (exceptions) — детально', def: 'Аномальна ситуація під час виконання. <strong>try</strong> — захищений блок. <strong>catch</strong> — обробка конкретного типу. <strong>finally</strong> — виконується ЗАВЖДИ (cleanup).', code: 'СПРОБУВАТИ\n   result ← a / b\n   обробити(result)\nПЕРЕХОПИТИ DivisionByZero\n   ВИВЕСТИ "помилка: ділення на нуль"\nПЕРЕХОПИТИ Exception як e\n   ВИВЕСТИ "інша помилка: " + e.message\nЗАВЕРШЕННЯ\n   close_resources()        // виконається завжди', note: 'Checked exceptions (Java) — компілятор вимагає обробити. Unchecked (більшість мов) — не вимагає, але можна.' },
          { name: 'Generics (параметризовані типи)', def: 'Типи з параметром-типом. Дозволяють писати reusable код, що працює з різними типами зі збереженням type safety.', code: 'КЛАС Stack<T>            // T — параметр-тип\n   items ← порожній масив T\n   МЕТОД push(item: T)\n      items.append(item)\n   МЕТОД pop() ПОВЕРТАЄ T\n      ПОВЕРНУТИ items.removeLast()\n\n// Використання:\nintStack ← новий Stack<Integer>\nstrStack ← новий Stack<String>', note: 'Без generics — або duplicate код для кожного типу, або втрата type safety (Object, void*). С++ — templates. Java/C# — generics.' },
          { name: 'Async (асинхронність) — еволюція', def: 'Програма не блокується на повільних операціях (мережа, диск). 3 покоління: <strong>Callbacks</strong> (функція, що викликається коли готово) → <strong>Promises</strong> (обіцянка майбутнього значення) → <strong>async/await</strong> (синхронно виглядає, асинхронно виконується).', code: '// Callbacks — "callback hell":\nreadFile("a.txt", (data1) →\n   readFile("b.txt", (data2) →\n      readFile("c.txt", (data3) →\n         обробити(data1, data2, data3))))\n\n// Promises — chain:\nreadFile("a.txt")\n   .then(data1 → readFile("b.txt"))\n   .then(data2 → readFile("c.txt"))\n   .then(data3 → обробити(...))\n\n// async/await — як синхронний код:\nАСИНХРОННА ФУНКЦІЯ обробити_все()\n   data1 ← AWAIT readFile("a.txt")\n   data2 ← AWAIT readFile("b.txt")\n   data3 ← AWAIT readFile("c.txt")\n   обробити(data1, data2, data3)', note: 'Async ≠ multi-threaded! Async — single-threaded, але не блокується. Multi-threaded — справжня паралельність.' },
          { name: 'Static vs Dynamic typing', def: 'Static (статична типізація): тип фіксується ще під час КОМПІЛЯЦІЇ. Dynamic (динамічна): тип визначається у момент ВИКОНАННЯ.', example: 'Static: оголосили змінну як ціле число — спроба записати рядок дасть compile error. Dynamic: будь-яке привласнення припустиме, помилка можлива лише при операції з невідповідним типом.', note: 'Static — більше помилок ловиться рано. Dynamic — гнучкіше, але runtime errors можливі.' },
          { name: 'Strong vs Weak typing', def: 'Strong (сильна): без неявних небезпечних перетворень типів. Weak (слабка): автоматичне неявне перетворення.', example: 'У weak-системі "5" + 3 може дати "53" (рядок), у strong — це помилка типу.' },
          { name: 'Garbage Collection (GC)', def: 'Автоматичне звільнення пам\'яті об\'єктів, до яких більше немає посилань.', example: 'Створили об\'єкт → втратили на нього всі посилання → GC видалить його у наступному циклі. У мовах без GC (C, C++) звільнення робить програміст вручну.', note: 'GC періодично "стопає" програму на короткі паузи. Real-time системи (ігри, торгові системи) часто уникають GC або використовують спеціальні arena-алокатори.' },
          { name: 'Парадигми', def: 'Imperative (імперативна) — пошагові інструкції; OOP (об\'єктно-орієнтована) — класи + об\'єкти; Functional (функціональна) — чисті функції, незмінні дані; Declarative (декларативна) — описати ЩО, а не ЯК.', example: 'Сума масиву. Імперативно: лічильник + цикл for з додаванням. Декларативно (SQL-стиль): SELECT SUM(x) FROM array.' },
          { name: 'Pseudocode trace exercise', def: 'Класичний тип іспитових питань: даний псевдокод — що поверне функція для конкретних входів?', code: 'ФУНКЦІЯ загадка(n)\n   sum ← 0\n   ДЛЯ i ВІД 1 ДО n\n      sum ← sum + i\n   ПОВЕРНУТИ sum\n\n// Trace для n = 5:\n// i=1: sum = 0+1 = 1\n// i=2: sum = 1+2 = 3\n// i=3: sum = 3+3 = 6\n// i=4: sum = 6+4 = 10\n// i=5: sum = 10+5 = 15\n// Результат: 15 (сума 1+2+...+n = n(n+1)/2)', note: 'Алгоритм для типу "що поверне": проходь крок за кроком, веди таблицю змінних. Не намагайся "вгадати".' }
        ]
      },
      {
        type: 'examples',
        title: '4. Приклади',
        examples: [
          { prompt: 'Скільки принципів у класичному ООП?', steps: ['4 принципи: інкапсуляція, спадковість, поліморфізм, абстракція.'], answer: '<strong>4</strong>', lesson: 'Мнемоніка ПІСА: Поліморфізм, Інкапсуляція, Спадковість, Абстракція.' },
          { prompt: 'Що повертає рекурсивна функція factorial(0)?', steps: ['factorial(0) — базовий випадок.', 'За домовленістю 0! = 1.', 'Тому return 1.'], answer: '<strong>1</strong>', lesson: '0! = 1. 1! = 1. 2! = 2. 3! = 6.' },
          { prompt: 'Static typing — переваги?', steps: ['Помилки типів ловляться під час КОМПІЛЯЦІЇ.', 'Не треба чекати runtime щоб виявити.', 'Краща рефакторинг, IDE підказки.'], answer: '<strong>Раннє виявлення помилок типів, кращі tools, ясніший код</strong>', lesson: 'Static = більш безпечно для великих проектів. Dynamic — швидше прототипи.' },
          { prompt: 'Що таке pure function?', steps: ['Однакові параметри → однаковий результат.', 'Без побічних ефектів (не змінює глобальні змінні, не пише у файли).'], answer: '<strong>Функція без побічних ефектів, що дає той самий результат для тих самих параметрів</strong>', lesson: 'Pure functions легко тестувати і паралелити. Базис functional programming.' },
          { prompt: 'Що означає поліморфізм?', steps: ['"Багато форм".', 'Один інтерфейс — багато реалізацій.', 'animal.makeSound() може повертати різне залежно від типу.'], answer: '<strong>Один інтерфейс, багато реалізацій</strong>', lesson: 'Subtype polymorphism (override). Ad-hoc (overload). Parametric (generics).' },
          { prompt: 'Tower of Hanoi: скільки кроків для 5 дисків?', steps: ['Формула: 2ⁿ − 1.', '2⁵ − 1 = 32 − 1 = 31.'], answer: '<strong>31 крок</strong>', lesson: 'Експоненційне зростання. Для 64 дисків (легенда) ~5×10¹⁸ кроків — більше за вік Всесвіту.' },
          { prompt: 'Що поверне MAP([1,2,3], (x) → x*x)?', steps: ['MAP застосовує функцію до КОЖНОГО елемента.', 'x*x для кожного: 1, 4, 9.'], answer: '<strong>[1, 4, 9]</strong>', lesson: 'MAP не змінює к-сть елементів. FILTER — змінює (залишає підмножину). REDUCE — згортає в одне значення.' },
          { prompt: 'async/await — це про concurrency чи parallelism?', steps: ['Async — про concurrency (НЕ блокується), не parallelism.', 'Single-threaded async ≠ multi-threaded.', 'Часто плутають.'], answer: '<strong>Concurrency (не parallelism)</strong>', lesson: 'Async добре для I/O-bound (мережа, диск). Multi-threading — для CPU-bound (обчислення).' },
          { prompt: 'Closure — для чого потрібен?', steps: ['Внутрішня функція "пам\'ятає" змінні зовнішньої.', 'Корисно для: counter (стан), event handlers, partial application, factory functions.'], answer: '<strong>Функція, що "пам\'ятає" змінні зовнішнього scope</strong>', lesson: 'Класичний приклад — counter factory: повертає функцію, що інкрементує локальну змінну.' }
        ]
      },
      {
        type: 'models',
        title: '5. Моделі',
        models: [
          { name: 'ПІСА — 4 принципи ООП', description: 'Поліморфізм, Інкапсуляція, Спадковість, Абстракція.', when_to_use: 'ООП питання' },
          { name: 'Static = compile time, Dynamic = runtime', description: 'Static типи перевіряються рано (compiler). Dynamic — у момент виконання.', when_to_use: 'Питання типізації' },
          { name: 'Імперативно "ЯК", декларативно "ЩО"', description: 'Імперативне: "пройди по масиву, додай кожен у sum". Декларативне (SQL): "SELECT SUM(x) FROM t" — ЩО хочу, не ЯК робити.', when_to_use: 'Парадигми' },
          { name: 'Memoization vs Tabulation', description: 'Обидва — динамічне програмування. Memo: top-down, рекурсивно з кешем. Tab: bottom-up, ітеративно з таблицею.', when_to_use: 'Оптимізація рекурсії' },
          { name: 'Async vs Threads', description: 'Async — single-threaded, не блокується (для I/O). Threads — справжня паралельність (для CPU). Не плутай!', when_to_use: 'Concurrency дизайн' },
          { name: 'By value vs By reference', description: 'Малюй стрілку. By value → нова коробка (зміни не йдуть назад). By reference → стрілка на стару (зміни йдуть назад).', when_to_use: 'Питання про параметри функцій' }
        ]
      },
      {
        type: 'mistakes',
        title: '6. Помилки',
        mistakes: [
          { wrong: 'ООП має 3 принципи', why: 'Класично — 4 (інкапсуляція, спадковість, поліморфізм, абстракція). Деякі джерела пропускають абстракцію.', correct: '4 принципи: ПІСА.' },
          { wrong: 'Python — strong + dynamic typing — недоступний', why: 'Python є strong і dynamic одночасно. Це різні осі.', correct: 'Static/dynamic — КОЛИ перевіряється тип. Strong/weak — наскільки строго.' },
          { wrong: 'Рекурсія завжди швидша за цикл', why: 'Часто повільніше через overhead викликів стека.', correct: 'Рекурсія — концептуально елегантна. Цикл — швидший. Tail call optimization у деяких мовах.' },
          { wrong: 'Без GC у Java memory leak неможливий', why: 'GC видаляє недосяжні об\'єкти. Якщо тримаєш посилання — не видалить.', correct: 'GC ≠ "немає leak". Циклічні посилання, listeners — типові leak в GC мовах.' },
          { wrong: 'Singleton = best practice', why: 'Часто антипаттерн. Глобальний стан, складно тестувати.', correct: 'Singleton — використовуй з обережністю. Краще dependency injection.' },
          { wrong: 'async = multi-threaded', why: 'Async — single-threaded, не блокується. Multi-threaded — справжня паралельність.', correct: 'Async для I/O. Threads для CPU. Різні концепції.' },
          { wrong: 'Lambda = single-line', why: 'Lambda — анонімна функція. Може бути багаторядковою (у деяких мовах). Suть — анонімність.', correct: 'Lambda = функція без явного імені, передається як значення.' },
          { wrong: 'Generics = templates у C++', why: 'Схожі, але реалізовано різно. Generics (Java/C#) — runtime/erasure. Templates (C++) — compile-time monomorphization.', correct: 'Концептуально схожі. Реалізація і трade-offs різні.' }
        ]
      },
      {
        type: 'reference',
        title: '7. Шпаргалка',
        formulas: [
          { name: 'ООП — 4 принципи', eq: 'Інкапсуляція, Спадковість, Поліморфізм, Абстракція', notes: 'мнемоніка ПІСА' },
          { name: 'Парадигми', eq: 'Imperative, OOP, Functional, Declarative', notes: '4 основні' },
          { name: 'Типізація — 2 осі', eq: 'static/dynamic + strong/weak', notes: 'незалежні' },
          { name: 'try/catch', eq: 'СПРОБУВАТИ {код} ПЕРЕХОПИТИ {обробка} ЗАВЕРШЕННЯ {cleanup}', notes: 'обробка винятків (try-catch-finally)' },
          { name: 'Рекурсія', eq: 'базовий випадок + рекурсивний виклик', notes: 'без бази — stack overflow' },
          { name: 'Tower of Hanoi', eq: '2ⁿ − 1 кроків', notes: 'експоненційно' },
          { name: 'Fibonacci memo', eq: 'O(2ⁿ) → O(n) з мемоізацією', notes: 'top-down DP' },
          { name: 'HOF', eq: 'map, filter, reduce', notes: 'базис functional' },
          { name: 'Async progression', eq: 'callbacks → promises → async/await', notes: 'еволюція' },
          { name: 'Scope', eq: 'local, global, closure', notes: 'видимість змінних' }
        ],
        tables: [
          { title: 'Типізація мов', headers: ['Мова', 'Static/Dynamic', 'Strong/Weak'], rows: [['Java', 'static', 'strong'], ['C', 'static', 'weak'], ['C++', 'static', 'strong'], ['Python', 'dynamic', 'strong'], ['JavaScript', 'dynamic', 'weak'], ['PHP', 'dynamic', 'weak'], ['Go', 'static', 'strong'], ['TypeScript', 'static (gradual)', 'strong']] },
          { title: 'Парадигми мов', headers: ['Парадигма', 'Приклади мов', 'Приклад'], rows: [['Imperative', 'C, Pascal', 'покрокові інструкції'], ['OOP', 'Java, C#, Python', 'класи, об\'єкти'], ['Functional', 'Haskell, Scala, F#', 'pure functions'], ['Declarative', 'SQL, HTML, regex', 'ЩО, не ЯК']] },
          { title: 'Параметри: by value vs by reference', headers: ['Аспект', 'By value', 'By reference'], rows: [['Що передається', 'Копія значення', 'Посилання (адреса)'], ['Зміни всередині', 'Не впливають на оригінал', 'Впливають на оригінал'], ['Performance', 'Дорожче для великих об\'єктів (копіювання)', 'Швидко (1 покажчик)'], ['Типово для', 'int, float, bool', 'Об\'єкти, масиви'], ['Приклад мови', 'C (за замовч.)', 'C з &param, Java об\'єкти']] },
          { title: 'Структури даних — Big-O', headers: ['Структура', 'Доступ', 'Пошук', 'Вставка', 'Видалення'], rows: [['Array', 'O(1)', 'O(n)', 'O(n)', 'O(n)'], ['Linked list', 'O(n)', 'O(n)', 'O(1)*', 'O(1)*'], ['Hash table', '—', 'O(1) avg', 'O(1) avg', 'O(1) avg'], ['BST balanced', 'O(log n)', 'O(log n)', 'O(log n)', 'O(log n)'], ['Heap', 'O(1) для root', 'O(n)', 'O(log n)', 'O(log n)']] }
        ]
      },
      {
        type: 'practice',
        title: '8. Тренування (12)',
        questions: [
          { difficulty: 'легко', prompt: 'Скільки принципів у класичному ООП?', answer: '<strong>4</strong>', explanation: 'Інкапсуляція, спадковість, поліморфізм, абстракція.' },
          { difficulty: 'легко', prompt: 'Що таке змінна?', answer: '<strong>Іменована комірка пам\'яті</strong>', explanation: 'Зберігає значення певного типу.' },
          { difficulty: 'легко', prompt: 'Цикл while повторюється поки?', answer: '<strong>Умова True</strong>', explanation: 'Без зміни умови — нескінченний цикл.' },
          { difficulty: 'легко', prompt: 'Java — static чи dynamic typing?', answer: '<strong>Static</strong>', explanation: 'Типи фіксуються під час компіляції.' },
          { difficulty: 'середньо', prompt: 'Інкапсуляція — це?', answer: '<strong>Приховування внутрішніх даних класу</strong>', explanation: 'Доступ через геттери/сеттери, не напряму.' },
          { difficulty: 'середньо', prompt: 'Pure function — це?', answer: '<strong>Функція без побічних ефектів, дає той самий результат для тих самих параметрів</strong>', explanation: 'Базис functional programming.' },
          { difficulty: 'середньо', prompt: 'try/catch/finally — навіщо finally?', answer: '<strong>Виконується ЗАВЖДИ — і при помилці, і без</strong>', explanation: 'Для cleanup (закрити файл, з\'єднання).' },
          { difficulty: 'середньо', prompt: 'Garbage collection — це?', answer: '<strong>Автоматичне звільнення пам\'яті об\'єктів без посилань</strong>', explanation: 'Java, Python, JS, Go. C/C++ — manual.' },
          { difficulty: 'середньо', prompt: 'Без базового випадку рекурсії — що станеться?', answer: '<strong>Stack overflow (нескінченна рекурсія)</strong>', explanation: 'Кожен виклик додає на стек. Без зупинки — переповнення.' },
          { difficulty: 'середньо', prompt: 'Closure — що це?', answer: '<strong>Функція, що пам\'ятає змінні зовнішнього scope</strong>', explanation: 'Внутрішня функція "забирає з собою" локальні змінні зовнішньої.' },
          { difficulty: 'середньо', prompt: 'MAP([1,2,3], (x) → x*2) поверне?', answer: '<strong>[2, 4, 6]</strong>', explanation: 'MAP застосовує функцію до кожного елемента, повертає нову колекцію.' },
          { difficulty: 'складно', prompt: 'Python — static чи dynamic, strong чи weak?', answer: '<strong>Dynamic + Strong</strong>', explanation: 'Dynamic: типи в runtime. Strong: немає авто-конверсій ("1" + 1 → TypeError).' }
        ]
      }
    ]
  };
})();
