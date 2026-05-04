/* course/efvv-it/08-os.js — Операційні системи (8-10%, ~12 завдань) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['os'] = {
    key: 'os',
    title: 'Операційні системи',
    subtitle: '8-10% (~12 завдань) — про процеси, потоки, файлові системи',
    estimatedMinutes: 60,
    sections: [
      {
        type: 'intro',
        title: '1. Що таке ОС',
        lead: 'Операційна система — посередник між апаратурою (CPU, RAM, диск) і додатками. Linux, Windows, macOS, Android, iOS — все ОС.',
        body: [
          { type: 'p', text: '<strong>Що тут перевіряють:</strong> процеси і потоки, синхронізація (mutex, semaphore), пам\'ять (virtual, paging), файлові системи (NTFS, ext4), Linux команди.' },
          { type: 'p', text: '<strong>Стратегія:</strong> запам\'ятай різницю процес/потік, 4 умови deadlock, основні Linux команди. ~75% балів закриваються базовим розумінням.' }
        ],
        exam_relevance: '~12 завдань. Linux команди і концепції процесів — найчастіше.'
      },
      {
        type: 'map',
        title: '2. Карта',
        items: [
          { name: 'Процеси/потоки', short: 'process vs thread, fork()' },
          { name: 'Синхронізація', short: 'mutex, semaphore, deadlock' },
          { name: 'Пам\'ять', short: 'virtual, paging, swap, page fault' },
          { name: 'Планувальники', short: 'FCFS, SJF, Round Robin, Priority' },
          { name: 'Файлові системи', short: 'NTFS, ext4, FAT32, APFS' },
          { name: 'System calls', short: 'fork, exec, read, write, open' },
          { name: 'Linux', short: 'shell, chmod, ps, top, grep' },
          { name: 'Kernel modes', short: 'user mode vs kernel mode' }
        ]
      },
      {
        type: 'concepts',
        title: '3. Концепції',
        concepts: [
          { name: 'Процес', def: 'Виконуваний екземпляр програми з власним address space, регістрами, відкритими файлами.', analogy: 'Процес = "програма, що зараз виконується". Однакова програма може бути запущена кілька разів — кожен запуск = окремий процес.', example: 'Notepad запущений двічі = 2 процеси з різними PID.' },
          { name: 'Потік (thread)', def: 'Лінія виконання всередині процесу. Потоки одного процесу ділять heap і файли, але мають окремий stack.', example: 'Браузер: один процес, але багато потоків (UI, мережа, рендеринг).', note: 'Створення потоку швидше, ніж процесу. Але race conditions — ризик.' },
          { name: 'Context switch', def: 'Збереження стану одного процесу/потоку і відновлення іншого. Дороге (~1-10 мкс).', example: 'ОС перемикає процеси сотні разів за секунду — створює ілюзію одночасності на 1 ядрі.' },
          { name: 'Mutex (mutual exclusion)', def: 'Бінарний lock. Тільки один потік одночасно має доступ до критичної секції.', example: 'Запис у спільну змінну — обернути в lock/unlock, щоб уникнути race condition.' },
          { name: 'Semaphore', def: 'Лічильник для контролю одночасного доступу до N ресурсів. wait (зменшує), signal (збільшує).', example: 'Пул з 5 з\'єднань до БД: семафор 5. Кожен потік wait → -1. signal → +1 при поверненні.' },
          { name: 'Deadlock — 4 умови', def: 'Кругове очікування ресурсів. ВСІ 4 умови мають виконуватися одночасно.', asciiInline: '1. Mutual exclusion (взаємне виключення)\n2. Hold and wait (тримає і чекає)\n3. No preemption (без витіснення)\n4. Circular wait (кругове очікування)\n\nЯкщо хоча б одна не виконується → deadlock неможливий.', note: 'Прийом боротьби: усувай хоча б одну з 4 умов.' },
          { name: 'Virtual memory', def: 'Абстракція над фізичною RAM. Процес "бачить" безперервний адресний простір. ОС перетворює віртуальні адреси на фізичні через page table + TLB.', example: 'Процес "має" 4 ГБ адресного простору, навіть якщо фізично RAM лише 1 ГБ. Сторінки підкачуються з swap.' },
          { name: 'Page fault', def: 'Звернення до сторінки, що зараз не в RAM. ОС читає з диска (swap) у RAM. Дороге (~100 мкс).', example: 'Часті page faults = thrashing — система марнує час на swap, мало корисної роботи.' },
          { name: 'Планувальники процесів', def: 'Алгоритми вибору наступного процесу для виконання. FCFS, SJF, Round Robin, Priority, MLFQ.', asciiInline: 'FCFS (First-Come First-Served): простий, але "convoy effect"\nSJF (Shortest Job First): оптимальний avg waiting, але потребує знати тривалість\nRound Robin: квант часу, потім переключення\nPriority: за пріоритетами\nMLFQ (Multi-Level Feedback Queue): сучасний, у Linux/Windows' },
          { name: 'Файлові системи', def: 'Структура зберігання файлів на диску. NTFS (Windows), ext4 (Linux), APFS (macOS), FAT32 (старі флешки).', note: 'inode — структура у Unix-системах, що описує файл (дозволи, розмір, посилання на блоки даних).' },
          { name: 'fork() — Unix system call', def: 'Створює дочірній процес копію батьківського. Дочірній отримує нову PID, батько отримує PID дитини.', example: 'fork+exec = типова комбінація: fork створює копію, exec замінює образ дочірнього на нову програму.' },
          { name: 'User mode vs Kernel mode', def: 'CPU режими. User mode — обмежені права (додатки). Kernel mode — повний доступ (ядро ОС).', example: 'Доступ до диска не через user mode напряму — лише через system calls (read, write).' }
        ]
      },
      {
        type: 'examples',
        title: '4. Приклади',
        examples: [
          { prompt: 'Чим процес відрізняється від потоку?', steps: ['Процес — окремий address space.', 'Потік — лінія виконання всередині процесу, ділить пам\'ять.'], answer: '<strong>Процес — окремий простір пам\'яті. Потік — у межах процесу, ділить пам\'ять.</strong>', lesson: 'Процеси ізольовані (більш безпечно). Потоки спільна пам\'ять (швидше комунікація).' },
          { prompt: 'Скільки умов одночасно потрібно для deadlock?', steps: ['4 умови: mutex, hold-and-wait, no preemption, circular wait.', 'УСІ 4 одночасно.'], answer: '<strong>4</strong>', lesson: 'Якщо хоча б одна не виконується — deadlock неможливий. Прийом боротьби.' },
          { prompt: 'Команда Linux для перегляду процесів?', steps: ['ps — снимок процесів.', 'top / htop — у реальному часі.'], answer: '<strong>ps або top</strong>', lesson: 'ps aux — повний список. top -1 хв — у реальному часі.' },
          { prompt: 'Що таке page fault?', steps: ['Процес звертається до сторінки.', 'Сторінка не в RAM.', 'ОС читає з диска (swap) у RAM. Це page fault.'], answer: '<strong>Звернення до сторінки, що відсутня в RAM</strong>', lesson: 'Багато page faults → thrashing. Додай RAM.' },
          { prompt: 'fork() повертає що?', steps: ['У дочірньому процесі: 0.', 'У батьківському: PID дочірнього.', '-1 при помилці.'], answer: '<strong>0 у дочірньому, PID у батьківському</strong>', lesson: 'Так батько і дитина розрізняють "хто є хто" після fork.' }
        ]
      },
      {
        type: 'models',
        title: '5. Моделі',
        models: [
          { name: 'Процес = квартира, потік = кімната', description: 'Процес — окрема квартира з усім. Потоки — кімнати в одній квартирі (ділять кухню/heap).', when_to_use: 'Розуміння concurrency' },
          { name: 'Deadlock — 4 умови як замок', description: 'Усі 4 умови — як 4 двері замка. Усуни одну — замок відкритий.', when_to_use: 'Питання про deadlock' },
          { name: 'Virtual memory = ілюзія багатства', description: 'Процес думає, що в нього 4 ГБ. ОС бреше — фізично може бути менше, доводимо з диска.', when_to_use: 'Питання про пам\'ять' }
        ]
      },
      {
        type: 'mistakes',
        title: '6. Помилки',
        mistakes: [
          { wrong: 'Потоки ділять окремий address space', why: 'Навпаки, потоки одного процесу СПІЛЬНУ пам\'ять. Окремий — це процеси.', correct: 'Процес = окремий address space. Потоки = спільний.' },
          { wrong: 'Для deadlock достатньо 1 умови', why: 'Потрібні всі 4 одночасно.', correct: '4 умови: mutex + hold-wait + no-preempt + circular wait.' },
          { wrong: 'Page fault — це bug', why: 'Page fault — нормальна операція ОС. Лише часті — проблема.', correct: 'Page fault — підкачка сторінки з диска. Поодинокі — нормально.' },
          { wrong: 'kill -9 — м\'який спосіб', why: 'kill -9 (SIGKILL) — жорстке вбивство. М\'який — kill (SIGTERM).', correct: 'SIGTERM (kill PID) — м\'який. SIGKILL (kill -9) — крайній випадок.' },
          { wrong: '/etc у Linux — для виконуваних', why: '/etc — для конфігурації. Виконувані — у /bin, /usr/bin.', correct: '/bin = binaries, /etc = config, /var = variable, /home = users.' }
        ]
      },
      {
        type: 'reference',
        title: '7. Шпаргалка',
        formulas: [
          { name: 'Процес vs потік', eq: 'процес = address space; потік = у межах процесу', notes: 'concurrency' },
          { name: 'Deadlock', eq: '4 умови (mutex + hold-wait + no-preempt + circular)', notes: 'усі одночасно' },
          { name: 'Mutex', eq: 'бінарний lock (1 потік)', notes: 'critical section' },
          { name: 'Semaphore', eq: 'лічильник (N потоків)', notes: 'pool of resources' },
          { name: 'fork()', eq: '0 у дочірньому, PID у батьківському', notes: 'Unix' },
          { name: 'Linux директорії', eq: '/bin, /etc, /home, /usr, /var, /tmp', notes: 'FHS' }
        ],
        tables: [
          { title: 'Linux команди', headers: ['Команда', 'Призначення'], rows: [['ls -la', 'список файлів'], ['cd /path', 'перейти в директорію'], ['cp src dst', 'копіювати'], ['mv src dst', 'перемістити/перейменувати'], ['rm file', 'видалити'], ['mkdir dir', 'створити директорію'], ['ps aux', 'список процесів'], ['top / htop', 'процеси real-time'], ['kill PID', 'завершити процес'], ['kill -9 PID', 'примусово завершити'], ['grep "x" file', 'пошук за патерном'], ['find . -name "*.txt"', 'пошук файлів'], ['chmod 755 file', 'права (rwx-rx-rx)'], ['sudo cmd', 'виконати як root']] },
          { title: 'Файлові системи', headers: ['ОС', 'Стандарт ФС'], rows: [['Windows', 'NTFS'], ['Linux', 'ext4 (btrfs, xfs)'], ['macOS', 'APFS'], ['Android', 'ext4 / F2FS'], ['Старі флешки', 'FAT32 / exFAT']] }
        ]
      },
      {
        type: 'practice',
        title: '8. Тренування (10)',
        questions: [
          { difficulty: 'легко', prompt: 'Процес — це...', answer: '<strong>Виконуваний екземпляр програми з власним address space</strong>', explanation: 'Один файл .exe запущений 2 рази = 2 процеси з різними PID.' },
          { difficulty: 'легко', prompt: 'Скільки умов потрібно для deadlock?', answer: '<strong>4 (одночасно)</strong>', explanation: 'mutex + hold-wait + no-preempt + circular wait.' },
          { difficulty: 'легко', prompt: 'Команда Linux для перегляду процесів у реальному часі?', answer: '<strong>top (або htop)</strong>', explanation: 'ps — снимок. top — оновлюється.' },
          { difficulty: 'легко', prompt: 'Файлова система Windows?', answer: '<strong>NTFS</strong>', explanation: 'Linux — ext4. macOS — APFS.' },
          { difficulty: 'середньо', prompt: 'Mutex vs Semaphore — головна різниця?', answer: '<strong>Mutex — 1 потік. Semaphore — N потоків</strong>', explanation: 'Mutex — бінарний lock. Semaphore — лічильник.' },
          { difficulty: 'середньо', prompt: 'fork() у дочірньому процесі повертає?', answer: '<strong>0</strong>', explanation: 'У батьківському — PID дитини. -1 при помилці.' },
          { difficulty: 'середньо', prompt: 'Що таке page fault?', answer: '<strong>Звернення до сторінки, відсутньої в RAM. ОС підкачує з диска</strong>', explanation: 'Часті — thrashing. Додай RAM.' },
          { difficulty: 'середньо', prompt: 'chmod 755 — які права?', answer: '<strong>rwx (власник) r-x (група) r-x (інші)</strong>', explanation: '7 = 4+2+1. 5 = 4+0+1. Класичний для виконуваних скриптів.' },
          { difficulty: 'середньо', prompt: 'Linux директорія для конфігурації?', answer: '<strong>/etc/</strong>', explanation: 'Текстові файли config системи і додатків.' },
          { difficulty: 'складно', prompt: 'Чим SIGTERM відрізняється від SIGKILL?', answer: '<strong>SIGTERM — м\'який (можна перехопити, зробити cleanup). SIGKILL — жорсткий (не можна перехопити).</strong>', explanation: 'kill PID = SIGTERM. kill -9 PID = SIGKILL.' }
        ]
      },

      /* ===== 9. РОЗШИРЕНІ КОНЦЕПЦІЇ — ПЛАНУВАЛЬНИКИ З GANTT, POSIX, PAGING+TLB ===== */
      {
        type: 'concepts',
        title: '9. Розширені теми — планувальники, POSIX, paging+TLB',
        lead: 'Глибший розбір тем, що часто бувають на ЄФВВ ІТ 2024-2025.',
        concepts: [
          {
            name: 'Архітектура ядра ОС: monolithic / microkernel / hybrid',
            def: '3 підходи до архітектури ядра ОС.',
            asciiInline:
              '┌─ MONOLITHIC ─────────────────────────────────┐\n' +
              '│ Усе ядро (planner, FS, drivers, network)     │\n' +
              '│ в одному адресному просторі kernel.           │\n' +
              '│ Швидко (без переходів user↔kernel у всередині),│\n' +
              '│ але крах одного драйвера → крах ОС.            │\n' +
              '│ Приклад: Linux, FreeBSD                        │\n' +
              '└──────────────────────────────────────────────┘\n' +
              '\n' +
              '┌─ MICROKERNEL ────────────────────────────────┐\n' +
              '│ У kernel — лише мінімум (IPC, scheduling).    │\n' +
              '│ FS, drivers, network — у user space.           │\n' +
              '│ Стійкіше до крахів, але повільніше через IPC. │\n' +
              '│ Приклад: MINIX, QNX                            │\n' +
              '└──────────────────────────────────────────────┘\n' +
              '\n' +
              '┌─ HYBRID ─────────────────────────────────────┐\n' +
              '│ Гібрид: ядро монолітне, але деякі сервіси      │\n' +
              '│ можуть бути в user space.                      │\n' +
              '│ Приклад: Windows NT, macOS XNU                 │\n' +
              '└──────────────────────────────────────────────┘',
            note: 'Сучасний Linux попри назву "monolithic" має модулі (loadable kernel modules), що завантажуються динамічно — частковий компроміс.'
          },
          {
            name: 'Планувальники з Gantt-діаграмами',
            def: 'Планувальник вирішує, який процес виконується на CPU. Різні алгоритми мають різні criteria (час очікування, fairness).',
            asciiInline:
              'Дано 3 процеси: P1 (час 6), P2 (час 3), P3 (час 1).\n' +
              'Прибувають у момент 0.\n' +
              '\n' +
              'FCFS (First-Come-First-Served, "черга в магазині"):\n' +
              '┌──────┬───┬─┐\n' +
              '│  P1  │P2 │P3│  Wait: P1=0, P2=6, P3=9. Avg = 5\n' +
              '└──────┴───┴─┘\n' +
              ' 0    6  9 10\n' +
              '\n' +
              'SJF (Shortest Job First, "найкоротший спочатку"):\n' +
              '┌─┬───┬──────┐\n' +
              '│P3│P2 │  P1  │  Wait: P3=0, P2=1, P1=4. Avg = 1,67\n' +
              '└─┴───┴──────┘\n' +
              ' 0 1   4    10\n' +
              ' SJF — оптимальний avg waiting time! Але потребує знати тривалість.\n' +
              '\n' +
              'Round Robin (RR), квант = 2:\n' +
              '┌──┬──┬─┬──┬──┬──┐\n' +
              '│P1│P2│P3│P1│P2│P1│  Чергуємо по 2 одиниці часу\n' +
              '└──┴──┴─┴──┴──┴──┘\n' +
              ' 0  2  4 5 7  9 10\n' +
              ' Wait: P1=4, P2=4, P3=2. Avg = 3,3\n' +
              ' RR — fair, але overhead від context switches.',
            note: 'FCFS — простий, але страждає від convoy effect (довгий процес блокує всіх). SJF — оптимальний по avg wait, але "знати наперед" — неможливо. RR — основа сучасних interactive систем.'
          },
          {
            name: 'POSIX дозволи (rwx + chmod)',
            def: '9 бітів дозволів у Linux: <strong>rwx</strong> для власника, групи, інших. Кодуються у вісімковому: r=4, w=2, x=1.',
            asciiInline:
              '             ВЛАСНИК    ГРУПА     ІНШІ\n' +
              '             (owner)    (group)   (other)\n' +
              '              ┌───┐    ┌───┐    ┌───┐\n' +
              '   ls -l →    │rwx│    │r-x│    │r--│\n' +
              '              └───┘    └───┘    └───┘\n' +
              '\n' +
              ' r (read)    = 4\n' +
              ' w (write)   = 2\n' +
              ' x (execute) = 1\n' +
              '\n' +
              ' Сума:\n' +
              '  rwx = 4+2+1 = 7\n' +
              '  r-x = 4+0+1 = 5\n' +
              '  rw- = 4+2+0 = 6\n' +
              '  r-- = 4+0+0 = 4\n' +
              '\n' +
              ' chmod 755 file = rwxr-xr-x (виконуваний скрипт)\n' +
              ' chmod 644 file = rw-r--r-- (звичайний файл)\n' +
              ' chmod 600 file = rw------- (приватний ключ SSH)\n' +
              ' chmod 700 dir  = rwx------ (закрита папка)\n' +
              '\n' +
              'Спеціальні біти:\n' +
              ' setuid (4xxx) — виконати від імені власника файла\n' +
              ' setgid (2xxx) — виконати від імені групи\n' +
              ' sticky (1xxx) — лише власник може видалити файл (/tmp)',
            note: 'chmod 777 — НЕБЕЗПЕЧНО (всі читають/пишуть/виконують). У продакшені практично не використовується.'
          },
          {
            name: 'Paging + TLB (Translation Lookaside Buffer)',
            def: 'Віртуальна пам\'ять розбита на сторінки (зазвичай 4 КБ). Page Table мапить віртуальну адресу на фізичну. TLB кешує translations для швидкості.',
            asciiInline:
              'Адресація з paging:\n' +
              '\n' +
              ' Віртуальна адреса (32 біт):\n' +
              ' ┌────────────────────────────────┐\n' +
              ' │ 20 біт: page number │ 12: offset│\n' +
              ' └────────────────────────────────┘\n' +
              '              │\n' +
              '              ▼\n' +
              '       ┌─────────────┐\n' +
              '       │  PAGE TABLE  │\n' +
              '       │  (мапа       │\n' +
              '       │   virt → phys)│\n' +
              '       └──────┬──────┘\n' +
              '              │\n' +
              '              ▼\n' +
              ' Фізична адреса (32 біт):\n' +
              ' ┌────────────────────────────────┐\n' +
              ' │ 20 біт: frame number │ 12: offset│\n' +
              ' └────────────────────────────────┘\n' +
              '\n' +
              'TLB — апаратний кеш Page Table:\n' +
              ' • TLB hit: translation за 1 такт\n' +
              ' • TLB miss: треба пройти Page Table → ~10-30 тактів\n' +
              ' • Hit rate зазвичай >99% завдяки локальності\n' +
              '\n' +
              'Розмір сторінки 4 КБ → 12 біт offset (бо 2¹² = 4096).',
            note: 'Multi-level page tables: для 64-біт адреси одна плоска таблиця займала б терабайти. Тому використовують 4-5 рівневі таблиці (Linux x86-64: 4 рівні).'
          },
          {
            name: 'Page replacement algorithms',
            def: 'Якщо RAM переповнена, треба ВИКИНУТИ якусь сторінку, щоб завантажити нову. Алгоритми обирають яку.',
            asciiInline:
              'FIFO (First In First Out):\n' +
              ' Найдавніше завантажена сторінка — видалити.\n' +
              ' Простий, але може бути поганий (Belady\'s anomaly:\n' +
              ' інколи більший cache гірше).\n' +
              '\n' +
              'LRU (Least Recently Used):\n' +
              ' Та, до якої найдовше не зверталися. Близько до оптимуму.\n' +
              ' Дорого імплементувати точно — використовують аппроксимації.\n' +
              '\n' +
              'Clock (approx LRU):\n' +
              ' Round-robin з reference bit. Кожне звернення → bit = 1.\n' +
              ' При page-out: 1 → 0, 0 → видалити.\n' +
              '\n' +
              'Optimal (теоретичний):\n' +
              ' Видалити сторінку, до якої НЕ ЗВЕРНУТЬСЯ найдовше.\n' +
              ' Неможливо реалізувати (треба знати майбутнє),\n' +
              ' але корисний як baseline для оцінки інших.\n' +
              '\n' +
              'Реальні ОС (Linux): варіанти Clock + working set.',
            note: 'Thrashing — патологічний стан, коли активний working set > RAM, ОС постійно swap-ує. Розв\'язок — додати RAM або зменшити процеси.'
          },
          {
            name: 'IO models: blocking / non-blocking / async / select / epoll',
            def: 'Як програма чекає на завершення IO операцій (читання файлу, мережа). Різні моделі — різна продуктивність для різних задач.',
            asciiInline:
              'Blocking IO (звичайне):\n' +
              '  read(fd, buf, n) — потік ЗАМОРОЖУЄТЬСЯ доки дані не прийдуть.\n' +
              '  Один потік = один з\'єднання → не масштабується (C10K problem).\n' +
              '\n' +
              'Non-blocking IO:\n' +
              '  read() повертає одразу (з даними або EAGAIN).\n' +
              '  Програма повинна повторно перевіряти — busy waiting.\n' +
              '\n' +
              'IO multiplexing (select / poll / epoll / kqueue):\n' +
              '  Один потік моніторить ТИСЯЧІ дескрипторів.\n' +
              '  • select(): O(N) перевірка, ліміт 1024 fd, deprecated\n' +
              '  • poll(): O(N), без ліміту fd\n' +
              '  • epoll() (Linux): O(1) за подію, тисячі fd ефективно\n' +
              '  • kqueue() (BSD/macOS): аналог epoll\n' +
              '\n' +
              'Async IO (true async):\n' +
              '  Запит → ОС виконує у фоні → callback при завершенні.\n' +
              '  Linux io_uring (новий), Windows IOCP.',
            note: 'Сучасні високонавантажені сервери (nginx, Node.js, Redis) використовують epoll/kqueue + один-два потоки для тисяч з\'єднань.'
          }
        ]
      },

      /* ===== 10. WORKED EXAMPLES — ОС ===== */
      {
        type: 'examples',
        title: '10. Розбір типових задач — ОС',
        lead: '5 розборів задач рівня ЄФВВ ІТ 2024-2025.',
        examples: [
          {
            title: 'FCFS scheduler — обчислення',
            prompt: 'Процеси: P1 (10 c), P2 (4 c), P3 (2 c) прибувають у час 0. Який середній час очікування при FCFS?',
            steps: [
              'Порядок: P1 → P2 → P3.',
              'P1: чекає 0. P2: чекає 10 (поки P1 завершиться). P3: чекає 14.',
              'Avg waiting time = (0 + 10 + 14) / 3 = 8 c.'
            ],
            answer: '<strong>8 секунд</strong>',
            lesson: 'FCFS погано для коротких процесів за довгими (convoy effect). SJF дав би: P3→P2→P1, avg wait = (0+2+6)/3 = 2,7 c — у 3× краще.'
          },
          {
            title: 'chmod — який октал?',
            prompt: 'Хочу: rwx для власника, r-x для групи і інших. Який chmod?',
            steps: [
              'rwx = 7. r-x = 5. r-x = 5.',
              'chmod 755'
            ],
            answer: '<strong>chmod 755</strong>',
            lesson: '755 — стандарт для виконуваних скриптів і директорій. 644 — для звичайних файлів. 600 — приватних (SSH ключі).'
          },
          {
            title: 'Page table — обчислення',
            prompt: '32-бітна адреса, page size 4 КБ. Скільки бітів займає page number? Скільки записів у page table?',
            steps: [
              'Page size 4 КБ = 2¹² → offset = 12 біт.',
              'Page number = 32 − 12 = 20 біт.',
              'Кількість записів у page table = 2²⁰ = 1 048 576 (~1М).',
              'Якщо кожен запис 4 байти → page table = 4 МБ на процес.'
            ],
            answer: '<strong>20 біт, 1М записів</strong>',
            lesson: 'Multi-level page table зменшує розмір (нижні рівні створюються лише для активних регіонів пам\'яті).'
          },
          {
            title: 'Deadlock — діагностика',
            prompt: 'Два потоки: T1 тримає lock A, чекає lock B. T2 тримає lock B, чекає lock A. Що це?',
            steps: [
              'Кожен тримає один ресурс і чекає інший.',
              'Це circular wait — одна з 4 умов deadlock.',
              'Інші 3 умови: mutual exclusion, hold-and-wait, no preemption — всі виконуються.'
            ],
            answer: '<strong>Deadlock (взаємне блокування)</strong>',
            lesson: 'Розв\'язок: ordering locks (завжди брати в одному порядку), або timeout, або deadlock detector (Ctrl+C-able).'
          },
          {
            title: 'epoll vs select',
            prompt: 'Веб-сервер обслуговує 50 000 одночасних з\'єднань. Який IO model обрати?',
            steps: [
              'select(): O(N) на кожен check → 50K × часті check = повільно.',
              'select() ще й має ліміт ~1024 fd (FD_SETSIZE).',
              'epoll() (Linux): O(1) на подію — масштабується до десятків тисяч.',
              'Тому всі сучасні сервери — на epoll/kqueue.'
            ],
            answer: '<strong>epoll (Linux) або kqueue (BSD/macOS)</strong>',
            lesson: 'C10K problem: класичний select() не масштабується за межі ~1000 з\'єднань. epoll вирішує.'
          }
        ]
      }
    ]
  };
})();
