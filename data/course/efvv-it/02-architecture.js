/* course/efvv-it/02-architecture.js — Архітектура комп\'ютера (8-10%, ~12) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['architecture'] = {
    key: 'architecture',
    title: 'Архітектура комп\'ютера',
    subtitle: '8-10% (~12 завдань) — як влаштовано "залізо"',
    estimatedMinutes: 50,
    sections: [
      { type: 'intro', title: '1. Що таке архітектура', lead: 'Як CPU, RAM, диск, GPU взаємодіють. Що швидше, що повільніше, чому.', body: [{ type: 'p', text: '<strong>Що тут:</strong> CPU (регістри, кеш, ядра), RAM, диски (HDD/SSD/NVMe), шини (PCIe), GPU vs CPU, Von Neumann vs Гарвард, RISC vs CISC, IEEE 754, endianness.' }, { type: 'p', text: '<strong>Стратегія:</strong> Запам\'ятай ієрархію пам\'яті (registers > L1 > L2 > L3 > RAM > SSD > HDD). Це 50% запитань.' }], exam_relevance: '~12 завдань. Більшість — про ієрархію пам\'яті і CPU.' },
      { type: 'map', title: '2. Карта', items: [
        { name: 'CPU', short: 'регістри, кеш L1-L3, ядра' },
        { name: 'Ієрархія пам\'яті', short: 'registers → cache → RAM → SSD → HDD' },
        { name: 'GPU', short: 'тисячі простих ядер для SIMD' },
        { name: 'RISC vs CISC', short: 'ARM vs x86' },
        { name: 'Von Neumann vs Harvard', short: 'спільна vs окрема пам\'ять' },
        { name: 'IEEE 754', short: 'формат float (32/64 біт)' },
        { name: 'Endianness', short: 'big vs little endian' },
        { name: 'PCIe, NVMe', short: 'сучасні шини і SSD' }
      ]},
      { type: 'concepts', title: '3. Концепції', concepts: [
        { name: 'Регістри CPU', def: 'Найшвидша пам\'ять усередині процесора. Десятки регістрів, доступ за 1 такт.', example: 'Поточні операнди інструкцій (наприклад, x86: EAX, EBX, ECX, EDX).', note: 'Швидше за все. Тисячі разів швидше за RAM.' },
        { name: 'Кеш L1, L2, L3', def: 'Швидка проміжна пам\'ять між регістрами і RAM. L1 (~32 КБ, ~1 нс), L2 (~256 КБ), L3 (~8 МБ, ~10 нс).', example: 'Часто використовувані дані з RAM кешуються. Cache hit = швидко. Miss = читати з RAM (повільно).', note: 'L1 окремий для кожного ядра, L3 спільний.' },
        { name: 'RAM', def: 'Оперативна пам\'ять. Енергозалежна (зникає при вимкненні). DDR4/DDR5. Швидкість ~25-50 ГБ/с. ~100 нс latency.', example: 'Усі програми завантажуються з диска в RAM для виконання.' },
        { name: 'HDD vs SSD vs NVMe', def: 'HDD: магнітний диск, ~100-200 МБ/с, повільний (мех. рух). SSD (SATA): ~500 МБ/с. NVMe: 3-7 ГБ/с (через PCIe).', note: 'NVMe SSD — стандарт сьогодні. HDD — лише для архіву.' },
        { name: 'Multi-core CPU', def: 'Один фізичний CPU з кількома незалежними ядрами. Виконують потоки паралельно.', example: '8-core CPU може одночасно виконувати 8 потоків. З Hyper-threading — 16 логічних.', note: 'Multi-core ≠ multi-CPU (кілька сокетів).' },
        { name: 'GPU', def: 'Спеціалізований чіп з тисячами простих ядер. Ідеальний для SIMD (single instruction, multiple data) — графіка, ML, фізика.', example: 'NVIDIA RTX 4090 — 16 384 CUDA ядра. CPU зазвичай 8-16.', note: 'GPU найкраще для масивно-паралельних задач. CPU — для серійних.' },
        { name: 'RISC vs CISC', def: 'RISC (Reduced Instruction Set Computing — скорочений набір команд): прості інструкції, кожна виконується за 1 такт. Приклади: ARM, RISC-V. CISC (Complex Instruction Set Computing — розширений набір команд): складні інструкції за багато тактів. Приклад: x86 (Intel, AMD).', example: 'ARM — мобільні (енергоощадно). x86 — десктопи/сервери (продуктивно).', note: 'Сучасні x86 фактично транслюють CISC-інструкції у внутрішні micro-ops (мікрооперації) RISC-стилю — найкраще з обох світів.' },
        { name: 'Von Neumann vs Harvard', def: 'Von Neumann: спільна пам\'ять і шина для коду і даних. Harvard: окремі. Сучасні CPU — гібрид (split L1 cache: instruction + data).', note: 'Von Neumann bottleneck — спільна шина обмежує продуктивність.' },
        { name: 'IEEE 754 — float', def: 'Стандарт представлення дійсних чисел. Float32: 1 знак + 8 експонента + 23 мантиси = 32 біти. Float64: 1+11+52.', example: 'Точність float32 ~7 десяткових цифр. Float64 ~15.', note: 'NaN — спецзначення (Not a Number). 0/0, sqrt(-1).' },
        { name: 'Endianness', def: 'Порядок байтів багатобайтового числа. Big-endian: старший байт перший. Little-endian: молодший перший.', example: 'x86, ARM — little-endian. Network byte order (TCP/IP) — big-endian.' },
        { name: 'Branch prediction, pipelining', def: 'Pipelining — паралельне виконання етапів різних інструкцій (fetch, decode, execute, writeback). Branch prediction — вгадування гілок if-else для pipeline.', note: 'Сучасні CPU вгадують з точністю 95%+. Помилка — pipeline flush, втрата тактів.' },
        { name: 'PCIe', def: 'Високошвидкісна шина для розширювальних карт (GPU, NVMe SSD, мережеві). Лінії (x1, x4, x8, x16). PCIe 4.0 x16 — ~32 ГБ/с.', example: 'GPU підключається через PCIe x16. NVMe SSD — через PCIe x4.' }
      ]},
      { type: 'examples', title: '4. Приклади', examples: [
        { prompt: 'Що швидше: register чи L1 cache?', steps: ['Register — 1 такт.', 'L1 — 3-4 такти.', 'Register швидший.'], answer: '<strong>Register</strong>', lesson: 'Ієрархія від найшвидшого: register → L1 → L2 → L3 → RAM → SSD → HDD.' },
        { prompt: 'IPv4 — 32 біти. Float32 за IEEE 754 — теж 32. Однакова структура?', steps: ['IPv4: 4 октети адреси.', 'Float32: 1 знак + 8 експонента + 23 мантиси.', 'Хоч і однакова кількість біт, структура різна.'], answer: '<strong>Ні</strong>', lesson: '32 біти — лише розмір. Структура (як інтерпретувати) — різна.' },
        { prompt: 'GPU краща ніж CPU для?', steps: ['GPU — тисячі простих ядер.', 'Найкраще для SIMD: однакова операція на багато даних.', 'Зображення, ML, матриці.'], answer: '<strong>Паралельних обчислень над великими масивами однотипних даних</strong>', lesson: 'CPU — для серійного. GPU — для паралельного.' },
        { prompt: 'x86 — RISC чи CISC?', steps: ['x86 — це Intel/AMD.', 'Багато складних інструкцій → CISC.'], answer: '<strong>CISC</strong>', lesson: 'ARM — RISC. x86 — CISC. Сучасні x86 використовують micro-ops (RISC всередині).' }
      ]},
      { type: 'models', title: '5. Моделі', models: [
        { name: 'Ієрархія пам\'яті — пирамида швидкості/розміру', description: 'Чим вище — тим швидше і дорожче, але менше. Реги: байти. L1: КБ. RAM: ГБ. SSD: ТБ.', when_to_use: 'Питання про швидкість пам\'яті' },
        { name: 'CPU = шеф-кухар, GPU = тисячі помічників', description: 'CPU робить складні задачі поетапно. GPU — однакову нарізку картоплі усією бригадою.', when_to_use: 'CPU vs GPU' }
      ]},
      { type: 'mistakes', title: '6. Помилки', mistakes: [
        { wrong: 'L1 більший за L2', why: 'L1 ~32 КБ. L2 ~256 КБ. L3 ~8 МБ. Чим вище — менший, але швидший.', correct: 'L1 < L2 < L3 за розміром. L1 > L2 > L3 за швидкістю.' },
        { wrong: 'x86 — RISC', why: 'x86 — CISC (Intel, AMD). RISC — ARM, RISC-V.', correct: 'x86 = CISC. ARM = RISC.' },
        { wrong: 'GPU швидша за CPU для всього', why: 'GPU — для паралельного. Серійні задачі (з гілкуваннями) — CPU.', correct: 'GPU краща для масивно-паралельних. CPU — для серійних з логікою.' },
        { wrong: 'NVMe = SATA SSD', why: 'NVMe — окремий протокол через PCIe, ~6× швидший за SATA SSD.', correct: 'NVMe (PCIe) >> SATA SSD >> HDD.' }
      ]},
      { type: 'reference', title: '7. Шпаргалка', formulas: [
        { name: 'Ієрархія', eq: 'reg → L1 → L2 → L3 → RAM → SSD → HDD', notes: 'від швидкого до повільного' },
        { name: 'Float32', eq: '1 знак + 8 exp + 23 мантиси', notes: '~7 десятк. цифр точності' },
        { name: 'Float64', eq: '1+11+52', notes: '~15 цифр' },
        { name: 'x86', eq: 'CISC, little-endian', notes: 'Intel, AMD' },
        { name: 'ARM', eq: 'RISC, little-endian (новий)', notes: 'мобільні' }
      ], tables: [
        { title: 'Швидкість пам\'яті (приблизно)', headers: ['Тип', 'Latency', 'Розмір'], rows: [['Register', '1 нс', 'байти'], ['L1 cache', '~1 нс', '32 КБ'], ['L2 cache', '~3 нс', '256 КБ'], ['L3 cache', '~10 нс', '8 МБ'], ['RAM (DDR4)', '~100 нс', 'ГБ'], ['NVMe SSD', '~100 мкс', 'ТБ'], ['SATA SSD', '~500 мкс', 'ТБ'], ['HDD', '~10 мс', 'ТБ']] }
      ]},
      { type: 'practice', title: '8. Тренування (8)', questions: [
        { difficulty: 'легко', prompt: 'Найшвидша пам\'ять у CPU?', answer: '<strong>Регістри</strong>', explanation: '1 такт. L1 — ~3-4 такти.' },
        { difficulty: 'легко', prompt: 'x86 — RISC чи CISC?', answer: '<strong>CISC</strong>', explanation: 'ARM — RISC.' },
        { difficulty: 'легко', prompt: 'IEEE 754 float32 — скільки біт мантиси?', answer: '<strong>23</strong>', explanation: '1 знак + 8 експ + 23 мантиси = 32.' },
        { difficulty: 'середньо', prompt: 'GPU має тисячі ядер тому, що...', answer: '<strong>SIMD — паралельне виконання однієї інструкції на багато даних</strong>', explanation: 'CPU має десятки ядер для серійних задач.' },
        { difficulty: 'середньо', prompt: 'Network byte order (TCP/IP) — big чи little endian?', answer: '<strong>Big-endian</strong>', explanation: 'x86 — little-endian. Тому htons/htonl для конвертації.' },
        { difficulty: 'середньо', prompt: 'Hyper-threading — це?', answer: '<strong>Одне фізичне ядро = 2 логічних потоки</strong>', explanation: 'SMT (Simultaneous Multi-Threading). 8-core + HT = 16 логічних.' },
        { difficulty: 'середньо', prompt: 'NVMe SSD — через яку шину?', answer: '<strong>PCIe</strong>', explanation: 'PCIe x4 типово. Швидше за SATA в ~6 разів.' },
        { difficulty: 'складно', prompt: 'NaN у IEEE 754 — це?', answer: '<strong>Спецзначення Not a Number (0/0, sqrt(-1))</strong>', explanation: 'Цікаве: NaN != NaN — будь-яке порівняння з NaN дає false.' }
      ]},

      /* ===== 9. РОЗШИРЕНІ КОНЦЕПЦІЇ — ALU/CU, MEMORY HIERARCHY PYRAMID, CACHE COHERENCE ===== */
      {
        type: 'concepts',
        title: '9. Розширені концепції — анатомія CPU і пам\'яті',
        lead: 'Глибший розбір тем, що часто бувають на ЄФВВ ІТ 2024-2025.',
        concepts: [
          {
            name: 'Memory hierarchy pyramid — чому це важливо',
            def: 'Пам\'ять у комп\'ютері організована як піраміда: чим швидша — тим менша і дорожча. Кожен наступний рівень у ~10× повільніший, але у ~10× більший за обсягом і дешевший.',
            asciiInline:
              'MEMORY HIERARCHY PYRAMID:\n' +
              '\n' +
              '             ╱╲\n' +
              '            ╱  ╲      Реєстри\n' +
              '           ╱    ╲     ~64 байти, 0,3 нс, 1 такт\n' +
              '          ╱──────╲\n' +
              '         ╱        ╲   L1 cache (SRAM)\n' +
              '        ╱          ╲  ~32 КБ/ядро, 1 нс, 3-4 такти\n' +
              '       ╱────────────╲\n' +
              '      ╱              ╲ L2 cache (SRAM)\n' +
              '     ╱                ╲ ~256 КБ/ядро, 3 нс, 10 тактів\n' +
              '    ╱──────────────────╲\n' +
              '   ╱                    ╲ L3 cache (SRAM, спільний)\n' +
              '  ╱                      ╲~8-32 МБ, 10 нс, 40 тактів\n' +
              ' ╱────────────────────────╲\n' +
              '╱                          ╲RAM (DRAM)\n' +
              '──────────────────────────── ~16-64 ГБ, 100 нс\n' +
              '                              ↓ розрив у 100×!\n' +
              '╔══════════════════════════════════════════════╗\n' +
              '║  NVMe SSD: ~1 ТБ, 50-100 мкс (мікросекунд)   ║\n' +
              '║  SATA SSD: ~2 ТБ, 100-300 мкс                ║\n' +
              '║  HDD:      ~10 ТБ, 5-10 мс (мілісекунд!)     ║\n' +
              '║  Tape:     ~100 ТБ, секунди-хвилини           ║\n' +
              '╚══════════════════════════════════════════════╝',
            note: 'Розрив RAM ↔ диск (100 нс vs 50 мкс) = 500×. Тому page fault такий "дорогий" — процесор простоює мільйон тактів. Звідси: спочатку оптимізуй cache locality, потім — RAM, потім — диск.'
          },
          {
            name: 'CPU анатомія: ALU + CU + регістри',
            def: 'Усередині CPU кожне ядро має 3 ключові блоки: <strong>ALU</strong> (Arithmetic Logic Unit — арифметико-логічний пристрій), <strong>CU</strong> (Control Unit — пристрій керування), <strong>регістри</strong>.',
            asciiInline:
              'CPU CORE (одне ядро):\n' +
              '┌─────────────────────────────────────────────────┐\n' +
              '│                                                  │\n' +
              '│   ┌─────────────┐    ┌──────────────────┐       │\n' +
              '│   │   CONTROL    │    │       ALU        │       │\n' +
              '│   │    UNIT      │───▶│  +, −, ×, ÷     │       │\n' +
              '│   │  (decoder,    │    │  AND, OR, NOT    │       │\n' +
              '│   │  scheduler)  │    │  shift, compare  │       │\n' +
              '│   └──────┬──────┘    └────────┬─────────┘       │\n' +
              '│          │                       │                  │\n' +
              '│          ▼                       ▼                  │\n' +
              '│   ┌────────────────────────────────────┐         │\n' +
              '│   │           РЕГІСТРИ                  │         │\n' +
              '│   │  EAX EBX ECX EDX (general purpose)  │         │\n' +
              '│   │  EIP (instruction pointer)          │         │\n' +
              '│   │  ESP/EBP (stack)                     │         │\n' +
              '│   └────────────────────────────────────┘         │\n' +
              '│                                                  │\n' +
              '│   ┌─────────────────────────────────────────┐    │\n' +
              '│   │       L1 CACHE (instruction + data)     │    │\n' +
              '│   └─────────────────────────────────────────┘    │\n' +
              '└─────────────────────────────────────────────────┘\n' +
              '              │\n' +
              '              ▼\n' +
              '       L2 cache → L3 cache (спільний) → RAM',
            note: 'ALU виконує обчислення. CU декодує інструкції і керує потоком. Регістри — найшвидша пам\'ять (доступ за 1 такт).'
          },
          {
            name: 'Pipeline і superscalar execution',
            def: 'Сучасний CPU виконує інструкції КОНВЕЄРОМ: поки одна інструкція execute, інша decode, третя fetch. Superscalar — кілька інструкцій паралельно через дублювання execution units.',
            asciiInline:
              'Класичний 5-етапний pipeline:\n' +
              '\n' +
              ' Такт:    1   2   3   4   5   6   7   8\n' +
              '         ┌───┬───┬───┬───┬───┐\n' +
              ' Інстр1: │FET│DEC│EXE│MEM│WB │\n' +
              '         ├───┼───┼───┼───┼───┤\n' +
              ' Інстр2:     │FET│DEC│EXE│MEM│WB │\n' +
              '             ├───┼───┼───┼───┼───┤\n' +
              ' Інстр3:         │FET│DEC│EXE│MEM│WB │\n' +
              '                 ├───┼───┼───┼───┼───┤\n' +
              ' Інстр4:             │FET│DEC│EXE│MEM│WB │\n' +
              '                                                \n' +
              'Без pipeline: 4 інстр × 5 тактів = 20 тактів\n' +
              'З pipeline:   4 інстр уже на 8-й такт → 2,5× прискорення!\n' +
              '\n' +
              'Етапи: FETCH → DECODE → EXECUTE → MEMORY → WRITE-BACK\n' +
              '\n' +
              'Pipeline stall — якщо інстр2 чекає результату інстр1.\n' +
              'Branch misprediction — pipeline flush, ~10-20 тактів втрати.',
            note: 'Superscalar: dual-issue, quad-issue — 2 або 4 інструкції паралельно. Сучасні CPU (Apple M, Intel Core) — 6-8 issue.'
          },
          {
            name: 'Cache hit/miss — як працює і чому критично',
            def: '<strong>Cache hit</strong>: дані знайшли в кеші → 1-10 тактів. <strong>Cache miss</strong>: треба читати з RAM → 100-200 тактів. Hit ratio (%cache hit) = ключовий показник продуктивності.',
            asciiInline:
              'Час доступу і latency penalty:\n' +
              '\n' +
              ' L1 hit:   ~1 нс    (3-4 такти)         ← 1× базова\n' +
              ' L2 hit:   ~3 нс    (~10 тактів)         ← 3× повільніше\n' +
              ' L3 hit:   ~10 нс   (~40 тактів)         ← 10× повільніше\n' +
              ' RAM:      ~100 нс  (~300-400 тактів)    ← 100× повільніше!\n' +
              ' SSD:      ~50 мкс  (~200000 тактів)     ← 200000× повільніше!!!\n' +
              ' HDD:      ~10 мс   (~40000000 тактів)   ← 40 млн×!!!\n' +
              '\n' +
              'Hit rate приклад:\n' +
              ' L1 hit rate: 95% → середн. час = 0,95×1 + 0,05×3 = 1,1 нс\n' +
              ' L1 hit rate: 80% → середн. час = 0,80×1 + 0,20×3 = 1,4 нс\n' +
              ' Різниця 15% у hit rate → 27% повільніше!\n' +
              '\n' +
              'Cache locality:\n' +
              ' • Spatial — звертання до сусідніх адрес (масив підряд)\n' +
              ' • Temporal — повторне звертання до тих самих адрес\n' +
              '   (змінна у циклі)',
            note: 'Тому ефективні алгоритми сортування на сучасних CPU (timsort, quicksort) ВЛАСНО оптимізовані під cache locality, а не лише під теоретичну O().'
          },
          {
            name: 'Cache coherence — багатоядерна синхронізація',
            def: 'Якщо кілька ядер мають свої копії однієї даної у L1/L2 cache, треба синхронізувати їх. Протоколи: MESI (Modified-Exclusive-Shared-Invalid), MOESI, MESIF.',
            asciiInline:
              'MESI протокол — 4 стани cache line:\n' +
              '\n' +
              ' M (Modified) — змінено, є тільки в цьому ядрі (dirty)\n' +
              ' E (Exclusive) — є тільки в цьому ядрі (clean, не змінено)\n' +
              ' S (Shared)    — є в кількох ядрах (clean)\n' +
              ' I (Invalid)   — не валідний (треба перечитати)\n' +
              '\n' +
              'Сценарій: ядро 1 пише у X (S→M).\n' +
              ' Усі інші ядра з копією X переходять у I.\n' +
              ' При наступному читанні X — cache miss → перечитування.\n' +
              '\n' +
              'False sharing: 2 ядра пишуть у різні змінні, але в одну cache line.\n' +
              ' Кожне записування invalidate-ає копію іншого → постійні misses\n' +
              ' → продуктивність падає у 10× попри те, що дані "різні".',
            note: 'False sharing — типова causa повільної багатопоточної програми. Розв\'язок — padding або alignment.'
          },
          {
            name: 'ISA — Instruction Set Architecture',
            def: 'Контракт між апаратним забезпеченням і програмним: набір інструкцій, регістрів, режимів адресації, типів даних, що CPU може виконувати.',
            asciiInline:
              'Приклади ISA:\n' +
              '\n' +
              'CISC (Complex Instruction Set Computing):\n' +
              ' • x86 / x86-64 (Intel, AMD) — сотні інструкцій\n' +
              ' • складні: MOV [eax+4*ecx], imm32 — 1 інструкція робить багато\n' +
              ' • backward compatibility з 1978 року\n' +
              '\n' +
              'RISC (Reduced Instruction Set Computing):\n' +
              ' • ARM (мобільні, Apple Silicon, AWS Graviton)\n' +
              ' • RISC-V (open-source, зростаючий)\n' +
              ' • прості: load/store + register operations + branches\n' +
              ' • кожна інструкція — 1 такт\n' +
              ' • легше pipeline-ити, енергоефективні\n' +
              '\n' +
              'Тренд 2020-х: ARM витісняє x86 у мобільному І серверах\n' +
              '(Apple M1/M2/M3, Amazon Graviton, Ampere).',
            note: 'ISA визначає, які компілятори можуть генерувати код для CPU. Тому ARM Mac не запускає x86 програми напряму — потрібна емуляція (Rosetta 2).'
          }
        ]
      },

      /* ===== 10. WORKED EXAMPLES АРХІТЕКТУРИ ===== */
      {
        type: 'examples',
        title: '10. Worked examples — архітектура',
        lead: '5 розборів задач рівня ЄФВВ ІТ 2024-2025.',
        examples: [
          {
            title: 'Cache hit rate — обчислення',
            prompt: 'L1 hit rate = 90%, L1 = 1 нс, L2 = 10 нс. Середній час доступу до пам\'яті?',
            steps: [
              'Якщо hit (90%): доступ за 1 нс.',
              'Якщо miss (10%): пройдемо до L2 → 10 нс.',
              'Average = 0,9 × 1 + 0,1 × 10 = 0,9 + 1,0 = 1,9 нс.'
            ],
            answer: '<strong>≈ 1,9 нс</strong>',
            lesson: 'Average Memory Access Time (AMAT) = hit_time + miss_rate × miss_penalty. Підвищення hit rate з 90% на 95% дає AMAT = 0,95×1 + 0,05×10 = 1,45 нс — на 24% швидше!'
          },
          {
            title: 'Pipeline throughput',
            prompt: 'CPU без pipeline: 4 такти/інструкція. З 4-етапним pipeline (ідеально): скільки тактів для виконання 100 інструкцій?',
            steps: [
              'Без pipeline: 100 × 4 = 400 тактів.',
              'З pipeline: перша інструкція завершується через 4 такти, далі по 1 такту на інструкцію.',
              '100 інстр у pipeline: 4 (initial fill) + 99 (rest) = 103 такти.',
              'Прискорення ≈ 400/103 ≈ 3,9× (близько до теоретичного максимуму 4×).'
            ],
            answer: '<strong>~103 такти (3,9× прискорення)</strong>',
            lesson: 'Pipeline throughput наближається до 1 інструкції за такт при хорошому instruction mix і відсутності stalls.'
          },
          {
            title: 'IEEE 754 — float32 структура',
            prompt: 'Скільки бітів займає мантиса у float32 (single precision)?',
            steps: [
              'Float32 = 32 біти.',
              'Структура: 1 знак + 8 експонента + 23 мантиси = 32.',
              'Float64 = 1 + 11 + 52 = 64.'
            ],
            answer: '<strong>23 біти</strong>',
            lesson: 'Float32: 1+8+23 = 32. Float64: 1+11+52 = 64. Точність float32 ~7 десяткових цифр, float64 ~15-16.'
          },
          {
            title: 'Endianness — як зберігається число',
            prompt: 'У little-endian архітектурі число 0x12345678 (4 байти) зберігається у пам\'яті по адресах 0x100-0x103. Що буде по адресі 0x100?',
            steps: [
              'Little-endian = молодший (least significant) байт іде ПЕРШИМ (на нижчу адресу).',
              '0x12345678: 0x12 — старший, 0x78 — молодший.',
              'За адресою 0x100 буде 0x78. Далі: 0x101=0x56, 0x102=0x34, 0x103=0x12.'
            ],
            answer: '<strong>0x78</strong>',
            lesson: 'x86, ARM (новіші) — little-endian. Network byte order (TCP/IP) — big-endian, тому htons/htonl у мережевому програмуванні.'
          },
          {
            title: 'Vipravdannya для GPU vs CPU',
            prompt: 'Задача: множення двох матриць 1000×1000. Чому GPU значно швидша за CPU?',
            steps: [
              'Множення матриць: 10⁹ незалежних операцій (кожен елемент C[i][j] = sum по k).',
              'CPU має 8-16 ядер → 16 операцій паралельно. Час: ~10⁹/16/(10⁹ операцій за сек) = ~62 мс.',
              'GPU має тисячі ядер (RTX 4090 = 16384 CUDA cores) → 16K операцій паралельно. + спеціалізовані tensor cores.',
              'GPU виконує задачу у 50-100× швидше.'
            ],
            answer: '<strong>GPU має тисячі простих ядер для масивно-паралельних задач (SIMD)</strong>',
            lesson: 'GPU — для задач, де можна виконати ОДНУ й ту саму операцію над БАГАТЬМА даними. CPU — для задач з гілкуваннями і складною логікою.'
          }
        ]
      }
    ]
  };
})();
