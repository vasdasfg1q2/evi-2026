/* course/efvv-it/07-networks.js — Комп\'ютерні мережі (5-7%, ~8 завдань) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['networks'] = {
    key: 'networks',
    title: 'Комп\'ютерні мережі та обмін даними',
    subtitle: '5-7% (~8 завдань) — невеликий, але обов\'язковий розділ',
    estimatedMinutes: 50,
    sections: [
      {
        type: 'intro',
        title: '1. Що таке мережа',
        lead: 'Мережа — система з\'єднаних пристроїв для обміну даними. Інтернет — найбільша мережа на планеті.',
        body: [
          { type: 'p', text: '<strong>Що тут перевіряють:</strong> 1) OSI 7 рівнів і TCP/IP стек, 2) головні протоколи (TCP, UDP, IP, HTTP, DNS), 3) IP-адресацію (IPv4 vs IPv6, маски підмережі), 4) топологію і пристрої.' },
          { type: 'p', text: '<strong>Стратегія:</strong> запам\'ятай OSI-стек з мнемонікою, різницю TCP vs UDP, основні порти. Усе зводиться до 5-7 фактів.' }
        ],
        exam_relevance: '~8 завдань на варіант. Швидкий розділ — за 15 хв вивчення можна закрити всі бали.'
      },
      {
        type: 'map',
        title: '2. Карта понять',
        items: [
          { name: 'OSI', short: '7 рівнів — Physical → Application' },
          { name: 'TCP/IP', short: '4 рівні — практичний стандарт' },
          { name: 'TCP vs UDP', short: 'reliable vs fast' },
          { name: 'IP', short: 'IPv4 (32 біти), IPv6 (128 біт)' },
          { name: 'Протоколи', short: 'HTTP, HTTPS, DNS, FTP, SMTP, SSH' },
          { name: 'Порти', short: '80 HTTP, 443 HTTPS, 22 SSH, 53 DNS' },
          { name: 'Топології', short: 'star, bus, ring, mesh' },
          { name: 'Пристрої', short: 'hub (L1), switch (L2), router (L3)' }
        ]
      },
      {
        type: 'concepts',
        title: '3. Ключові концепції',
        concepts: [
          {
            name: 'OSI — модель 7 рівнів',
            def: 'Теоретична модель Open Systems Interconnection (1984). Розкладає мережу на 7 рівнів абстракції — від фізичного кабеля до додатків.',
            asciiInline:
              '┌─────────────┐ Layer 7  Application   — HTTP, FTP, DNS\n' +
              '├─────────────┤ Layer 6  Presentation  — TLS, JPEG\n' +
              '├─────────────┤ Layer 5  Session       — RPC\n' +
              '├─────────────┤ Layer 4  Transport     — TCP, UDP\n' +
              '├─────────────┤ Layer 3  Network       — IP\n' +
              '├─────────────┤ Layer 2  Data Link     — Ethernet, MAC\n' +
              '└─────────────┘ Layer 1  Physical      — кабель, Wi-Fi',
            note: 'Мнемоніка зверху вниз: All People Seem To Need Data Processing.'
          },
          {
            name: 'TCP/IP — практичний стандарт',
            def: 'Простіший, ніж OSI: 4 рівні (Network Access, Internet, Transport, Application). Використовується в реальному інтернеті.',
            example: 'OSI L1+L2 = TCP/IP Network Access. OSI L5+L6+L7 = TCP/IP Application.'
          },
          {
            name: 'TCP — надійний, з\'єднання',
            def: 'Connection-oriented. 3-way handshake (SYN, SYN-ACK, ACK). Гарантує доставку, порядок, перепередачу втрачених пакетів. Layer 4.',
            example: 'HTTP, HTTPS, FTP, SSH, email — усі поверх TCP. Бо втрата даних — катастрофа.',
            asciiInline:
              'TCP 3-way handshake:\n' +
              '   Клієнт              Сервер\n' +
              '     │ ── SYN ──────→  │\n' +
              '     │ ←── SYN-ACK ── │\n' +
              '     │ ── ACK ──────→  │\n' +
              '     │ === дані ===   │'
          },
          {
            name: 'UDP — швидкий, без з\'єднання',
            def: 'Connectionless. Без handshake. Без гарантій доставки. Швидкий. Layer 4.',
            example: 'DNS (швидкий запит), VoIP, video streaming, online games — поверх UDP. Втрата 1 пакета з 1000 — не катастрофа.'
          },
          {
            name: 'IP — адресація',
            def: 'Internet Protocol. Layer 3. Кожен пристрій має унікальну IP-адресу. IPv4 — 32 біти (~4 млрд адрес). IPv6 — 128 біт (~3.4·10³⁸).',
            example: 'IPv4: 192.168.1.1. IPv6: 2001:0db8::1.',
            note: 'Приватні IPv4: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Loopback: 127.0.0.1.'
          },
          {
            name: 'CIDR / маска підмережі',
            def: 'Маска визначає, скільки бітів адреси належить мережі, скільки — хосту. Запис /N (CIDR): N — біти мережі.',
            example: '/24 = 255.255.255.0 → 24 біти на мережу, 8 на хости (256 адрес, 254 для хостів). /16 = 65 534 хости. /30 = 2 хости (point-to-point).'
          },
          {
            name: 'DNS — імена → IP',
            def: 'Domain Name System (система доменних імен) — служба, що перетворює людино-читані імена (google.com) у IP-адреси. Використовує UDP/53 для більшості запитів і TCP/53 для великих відповідей (понад 512 байт) і zone transfer.',
            example: 'Браузер: google.com → DNS query → 142.250.x.x → connect.',
            note: 'Ієрархія: . (root, корінь) → .com → google → www.'
          },
          {
            name: 'HTTP / HTTPS',
            def: 'Layer 7. Hypertext Transfer Protocol — для веб. HTTPS = HTTP over TLS (зашифровано). Порт 80 / 443.',
            note: 'Методи: GET (отримати), POST (створити), PUT (оновити), DELETE (видалити). Status codes: 2xx success, 4xx client error, 5xx server error.'
          },
          {
            name: 'Пристрої мережі',
            def: 'Hub (Layer 1) — повторювач, копіює сигнал на всі порти. Switch (Layer 2) — інтелектуальний, шле тільки на потрібний порт за MAC. Router (Layer 3) — між мережами, за IP.',
            example: 'Домашня мережа: модем (від ISP) → router (раздає Wi-Fi і робить NAT) → switch (для дротових пристроїв).'
          },
          {
            name: 'Топології',
            def: 'Bus — усі на одній лінії. Star — усі через центр (hub/switch). Ring — кільце. Mesh — кожен з кожним. Tree — ієрархія.',
            example: 'Сучасні мережі — star (через switch). Internet backbone — частково mesh.'
          }
        ]
      },
      {
        type: 'examples',
        title: '4. Приклади',
        examples: [
          { title: 'OSI рівнів?', prompt: 'Скільки рівнів у моделі OSI?', steps: ['7 — стандартна кількість.'], answer: '<strong>7</strong>', lesson: 'Мнемоніка: All People Seem To Need Data Processing.' },
          { title: 'TCP — рівень?', prompt: 'На якому рівні OSI працює TCP?', steps: ['TCP — Transport.', 'Layer 4.'], answer: '<strong>Layer 4 (Transport)</strong>', lesson: 'IP — L3. TCP/UDP — L4. HTTP — L7.' },
          { title: 'IPv4 розрядність?', prompt: 'Скільки біт у IPv4 адресі?', steps: ['IPv4 = 32 біти. Записується як 4 октети по 8 біт.'], answer: '<strong>32 біти</strong>', lesson: 'IPv6 = 128 біт.' },
          { title: 'TCP handshake — порядок?', prompt: 'Послідовність TCP 3-way handshake?', steps: ['Клієнт надсилає SYN.', 'Сервер відповідає SYN-ACK.', 'Клієнт підтверджує ACK.'], answer: '<strong>SYN → SYN-ACK → ACK</strong>', lesson: 'Тільки після ACK з\'єднання встановлено.' },
          { title: 'Маска /24 — скільки хостів?', prompt: 'У підмережі з маскою /24 — скільки доступних адрес для хостів?', steps: ['/24 = 256 адрес.', 'Мінус 2 (network + broadcast) = 254 хости.'], answer: '<strong>254</strong>', lesson: 'Перша і остання адреса в підмережі резервовані.' }
        ]
      },
      {
        type: 'models',
        title: '5. Ментальні моделі',
        models: [
          { name: 'OSI = поштова система', description: 'Layer 7 (Application) — твій лист. Layer 4 (Transport) — поштова служба. Layer 3 (Network) — адреса на конверті. Layer 1 (Physical) — фургон, що везе.', when_to_use: 'Розуміння OSI' },
          { name: 'TCP = телефонний дзвінок, UDP = SMS', description: 'TCP: алло-алло-алло (handshake), розмова, бувай. UDP: відправив SMS, не знаєш чи дійшло.', when_to_use: 'TCP vs UDP' },
          { name: 'Hub vs Switch vs Router — за рівнем', description: 'Hub L1 (тупий — копіює всім). Switch L2 (за MAC). Router L3 (за IP, між мережами).', when_to_use: 'Питання про мережеві пристрої' }
        ]
      },
      {
        type: 'mistakes',
        title: '6. Топ помилок',
        mistakes: [
          { wrong: 'TCP — Layer 3', why: 'TCP — Transport, Layer 4. IP — Network, Layer 3.', correct: 'TCP/UDP = L4. IP = L3.' },
          { wrong: 'IPv4 — 64 біти', why: 'IPv4 — 32 біти (4 байти). IPv6 — 128 біт.', correct: 'IPv4 = 32 біти. Записується як 4 октети.' },
          { wrong: 'OSI — 5 рівнів', why: 'OSI — 7 рівнів. TCP/IP стек — 4-5 (спрощений).', correct: 'OSI = 7. TCP/IP = 4.' },
          { wrong: 'UDP — надійний', why: 'UDP без гарантій. TCP — надійний.', correct: 'TCP = надійний (handshake, retransmit). UDP = швидкий, без гарантій.' },
          { wrong: 'HTTP — порт 443', why: '443 — HTTPS (з TLS). HTTP — порт 80.', correct: 'HTTP = 80, HTTPS = 443. SSH = 22. DNS = 53.' }
        ]
      },
      {
        type: 'reference',
        title: '7. Шпаргалка',
        formulas: [
          { name: 'OSI', eq: '7 рівнів', notes: 'L1 Physical → L7 Application' },
          { name: 'TCP', eq: '3-way handshake', notes: 'reliable, L4' },
          { name: 'UDP', eq: 'connectionless', notes: 'fast, L4' },
          { name: 'IPv4', eq: '32 біти', notes: '~4 млрд адрес' },
          { name: 'IPv6', eq: '128 біт', notes: '~3.4·10³⁸' },
          { name: '/24', eq: '254 хости', notes: '256 − 2' }
        ],
        tables: [
          { title: 'Порти', headers: ['Порт', 'Протокол', 'Призначення'], rows: [['80', 'HTTP', 'Веб'], ['443', 'HTTPS', 'Веб з шифруванням'], ['22', 'SSH', 'Захищений віддалений доступ'], ['21', 'FTP', 'Передача файлів'], ['25', 'SMTP', 'Email (відправка)'], ['53', 'DNS', 'Імена → IP'], ['3306', 'MySQL', 'БД'], ['5432', 'PostgreSQL', 'БД']] },
          { title: 'OSI рівні', headers: ['Layer', 'Назва', 'Приклади'], rows: [['7', 'Application', 'HTTP, DNS, FTP'], ['6', 'Presentation', 'TLS, JPEG'], ['5', 'Session', 'RPC'], ['4', 'Transport', 'TCP, UDP'], ['3', 'Network', 'IP, ICMP'], ['2', 'Data Link', 'Ethernet, MAC'], ['1', 'Physical', 'кабель, Wi-Fi']] }
        ]
      },
      {
        type: 'practice',
        title: '8. Тренування (10)',
        questions: [
          { difficulty: 'легко', prompt: 'OSI має скільки рівнів?', answer: '<strong>7</strong>', explanation: 'Стандарт IEEE.' },
          { difficulty: 'легко', prompt: 'TCP працює на якому рівні OSI?', answer: '<strong>Layer 4 (Transport)</strong>', explanation: 'TCP/UDP — L4.' },
          { difficulty: 'легко', prompt: 'IPv4 — скільки біт?', answer: '<strong>32</strong>', explanation: '4 октети по 8 біт.' },
          { difficulty: 'легко', prompt: 'HTTP порт за замовчуванням?', answer: '<strong>80</strong>', explanation: 'HTTPS = 443.' },
          { difficulty: 'середньо', prompt: 'TCP 3-way handshake — порядок?', answer: '<strong>SYN → SYN-ACK → ACK</strong>', explanation: 'Тільки після цього передаються дані.' },
          { difficulty: 'середньо', prompt: 'DNS використовує який транспорт?', answer: '<strong>UDP (port 53)</strong>', explanation: 'Швидкий запит, не потребує гарантій.' },
          { difficulty: 'середньо', prompt: 'Маска /16 — скільки хостів максимум?', answer: '<strong>65 534</strong>', explanation: '2¹⁶ − 2 = 65 534.' },
          { difficulty: 'середньо', prompt: 'Loopback IPv4 адреса?', answer: '<strong>127.0.0.1</strong>', explanation: 'localhost. Уся 127.0.0.0/8 — loopback.' },
          { difficulty: 'середньо', prompt: 'Switch працює на якому рівні OSI?', answer: '<strong>Layer 2 (Data Link)</strong>', explanation: 'За MAC адресами. Hub — L1. Router — L3.' },
          { difficulty: 'складно', prompt: 'Чому DNS використовує UDP, а не TCP?', answer: '<strong>Швидкість — DNS-запит маленький, прийняти ризик втрати з повтором (retry) дешевше, ніж тримати TCP-handshake</strong>', explanation: 'Для великих DNS-запитів (zone transfers, відповіді з DNSSEC > 512 байт) використовується TCP/53.' }
        ]
      },

      /* ===== 9. РОЗШИРЕНІ КОНЦЕПЦІЇ — МАРШРУТИЗАЦІЯ, WiFi, DHCP/NAT ===== */
      {
        type: 'concepts',
        title: '9. Розширені теми — маршрутизація, WiFi, DHCP/NAT',
        lead: 'Гарантовано бувають на ЄФВВ ІТ 2024-2025. До цього в курсі не покривалися повністю.',
        concepts: [
          {
            name: 'Маршрутизація: статична vs динамічна',
            def: '<strong>Статична</strong> — адміністратор вручну прописує маршрути. <strong>Динамічна</strong> — маршрутизатори обмінюються інформацією через протоколи (RIP, OSPF, BGP) і самі знаходять оптимальний шлях.',
            asciiInline:
              'Динамічні протоколи маршрутизації:\n' +
              '\n' +
              '┌─────────┬──────────────────────┬──────────────────────┐\n' +
              '│ Протокол│ Тип                   │ Де використовується  │\n' +
              '├─────────┼──────────────────────┼──────────────────────┤\n' +
              '│ RIP      │ Distance-vector       │ Малі мережі (рідко). │\n' +
              '│          │ метрика = hop count   │ Max 15 hops.         │\n' +
              '├─────────┼──────────────────────┼──────────────────────┤\n' +
              '│ OSPF     │ Link-state            │ Корпоративні         │\n' +
              '│          │ алгоритм Дейкстри     │ внутрішні мережі     │\n' +
              '│          │ метрика = bandwidth   │ (Cisco, Juniper)     │\n' +
              '├─────────┼──────────────────────┼──────────────────────┤\n' +
              '│ BGP      │ Path-vector           │ МІЖ автономними      │\n' +
              '│          │ між AS-системами     │ системами (Інтернет) │\n' +
              '│          │                       │ "клей Інтернету"     │\n' +
              '└─────────┴──────────────────────┴──────────────────────┘\n' +
              '\n' +
              'IGP (Interior Gateway Protocol): RIP, OSPF, IS-IS — внутрі AS\n' +
              'EGP (Exterior Gateway Protocol): BGP — між AS\n' +
              '\n' +
              'AS (Autonomous System) — мережа під одним управлінням\n' +
              '(наприклад, мережа Google, Cloudflare, Київстар).',
            note: 'BGP ламається — Інтернет ламається. У 2021 Facebook 6 годин лежав через помилкове BGP-оновлення (відрізав себе від Інтернету).'
          },
          {
            name: 'WiFi 802.11 — стандарти',
            def: 'IEEE 802.11 — сімейство стандартів бездротової мережі. Кожна нова версія — швидше, інші частоти.',
            asciiInline:
              'Стандарт   Рік    Швидкість        Частота        Маркетинг\n' +
              '─────────  ─────  ───────────────  ─────────────  ─────────────\n' +
              '802.11a    1999    54 Mbps          5 ГГц           —\n' +
              '802.11b    1999    11 Mbps          2,4 ГГц         —\n' +
              '802.11g    2003    54 Mbps          2,4 ГГц         —\n' +
              '802.11n    2009    600 Mbps         2,4/5 ГГц       Wi-Fi 4\n' +
              '802.11ac   2013    ~1,3 Gbps        5 ГГц           Wi-Fi 5\n' +
              '802.11ax   2019    ~9,6 Gbps        2,4/5 ГГц       Wi-Fi 6\n' +
              '802.11ax    2020   ~9,6 Gbps        +6 ГГц          Wi-Fi 6E\n' +
              '802.11be   2024    ~46 Gbps          2,4/5/6 ГГц     Wi-Fi 7\n' +
              '\n' +
              '2,4 ГГц: дальше, але повільніше, перешкоди (Bluetooth, мікрохвильовка)\n' +
              '5 ГГц: швидше, але менший радіус, гірше через стіни\n' +
              '6 ГГц (Wi-Fi 6E): найшвидше, мала зайнятість, лімітована дистанція',
            note: 'У ЄВІ зазвичай питають "який стандарт швидший" або "яка частота краще проходить через стіни (2.4 ГГц)".'
          },
          {
            name: 'WiFi безпека: WEP → WPA → WPA2 → WPA3',
            def: 'Еволюція протоколів захисту WiFi. WEP і WPA — небезпечні (зламані).',
            asciiInline:
              'Протокол  Рік    Шифрування    Безпека\n' +
              '────────  ─────  ────────────  ──────────────\n' +
              'WEP       1999    RC4 (40-104b) − Зламаний за хвилини\n' +
              'WPA       2003    TKIP+RC4      − Уразливості, deprecated\n' +
              'WPA2      2004    AES-CCMP      + Стандарт 10+ років. KRACK атака (2017)\n' +
              'WPA3      2018    AES + SAE     + Сучасний стандарт. Захищений\n' +
              '                                  від offline brute force.',
            note: 'Якщо ваш роутер дозволяє лише WEP/WPA — змінити негайно. WPA2 з сильним паролем (≥12 символів) — мінімум сьогодні.'
          },
          {
            name: 'DHCP — автоматичне отримання IP',
            def: '<strong>D</strong>ynamic <strong>H</strong>ost <strong>C</strong>onfiguration <strong>P</strong>rotocol. Клієнт при підключенні до мережі отримує від сервера: IP-адресу, маску, шлюз, DNS.',
            asciiInline:
              'DHCP DORA — 4-етапний процес:\n' +
              '\n' +
              '   Клієнт                       DHCP сервер\n' +
              '     │                                 │\n' +
              '     │ 1. DISCOVER (broadcast)         │\n' +
              '     │ ───────────────────────────────▶│ "Хто може дати мені IP?"\n' +
              '     │                                 │\n' +
              '     │ 2. OFFER                        │\n' +
              '     │ ◀────────────────────────────── │ "Я можу дати 192.168.1.50"\n' +
              '     │                                 │\n' +
              '     │ 3. REQUEST (broadcast)          │\n' +
              '     │ ───────────────────────────────▶│ "Я приймаю 192.168.1.50"\n' +
              '     │                                 │\n' +
              '     │ 4. ACK                          │\n' +
              '     │ ◀────────────────────────────── │ "Підтверджено, IP твій на 24 год"\n' +
              '     │                                 │\n' +
              '\n' +
              'Lease time — тривалість оренди IP. Перед закінченням клієнт\n' +
              'продовжує (RENEW). Якщо ні — IP повертається у пул.',
            note: 'Кожен раз, коли підключаєшся до WiFi і отримуєш IP — це DHCP. Сервер DHCP зазвичай вбудований у роутер.'
          },
          {
            name: 'NAT — Network Address Translation',
            def: 'Перетворення приватних IP внутрішньої мережі (10.x.x.x, 172.16-31.x.x, 192.168.x.x) на ОДИН публічний IP при виході в Інтернет. Економить дефіцитний IPv4-простір.',
            asciiInline:
              'NAT — як це працює:\n' +
              '\n' +
              ' Внутр. мережа (192.168.x.x)              Інтернет\n' +
              '                                                  \n' +
              ' Лептоп: 192.168.1.10:5000                       \n' +
              '   │                                              \n' +
              '   ▼                                              \n' +
              '┌──────────┐  трансляція     ┌─────────────────┐\n' +
              '│ ROUTER    │ 192.168.1.10:5000 ─▶ │ 91.234.5.6:3001  │\n' +
              '│ (NAT)     │ (внутр. IP)         │ (зовн. IP+порт)  │\n' +
              '└──────────┘                  └─────────────────┘\n' +
              '   ▲                                              \n' +
              '   │                                              \n' +
              ' Телефон: 192.168.1.20:8080  ─▶ 91.234.5.6:3002 \n' +
              '\n' +
              'Router тримає таблицю NAT (NAT table) — знає, кому з\n' +
              'внутрішніх клієнтів повернути отриманий пакет.\n' +
              '\n' +
              'Типи NAT:\n' +
              ' Static NAT  — 1:1 між внутр. і зовн. IP\n' +
              ' Dynamic NAT — пул зовн. IP\n' +
              ' PAT (NAPT)  — багато внутр. на 1 зовн. через порти (типово)',
            note: 'NAT створює проблеми для P2P і back-direction зв\'язків (server-to-client). Розв\'язок — port forwarding, UPnP, NAT traversal (STUN, TURN).'
          },
          {
            name: 'IPv6 — формат і типи адрес',
            def: '128-бітна адреса записується як 8 груп по 4 hex-цифри: 2001:0db8:85a3:0000:0000:8a2e:0370:7334. Дозволяє ~3,4×10³⁸ адрес.',
            asciiInline:
              'IPv6 формат:\n' +
              ' 2001:0db8:85a3:0000:0000:8a2e:0370:7334\n' +
              '\n' +
              'Скорочення:\n' +
              ' 1) Опускати ведучі нулі у групі: 0db8 → db8\n' +
              ' 2) :: замінює послідовність нулів (один раз):\n' +
              '    2001:db8:85a3::8a2e:370:7334\n' +
              '\n' +
              'Типи IPv6 адрес:\n' +
              ' • Unicast (one-to-one):\n' +
              '   - Global Unicast — 2000::/3 (як публічний IPv4)\n' +
              '   - Link-local — fe80::/10 (тільки в одній мережі)\n' +
              '   - Unique Local — fc00::/7 (як приватний IPv4)\n' +
              ' • Multicast (one-to-many): ff00::/8\n' +
              ' • Anycast — той самий IP у кількох місцях\n' +
              '   (запит йде до найближчого)\n' +
              '\n' +
              'Loopback: ::1 (еквівалент 127.0.0.1)',
            note: 'IPv6 не використовує broadcast (як IPv4 255.255.255.255). Замінено на multicast.'
          }
        ]
      },

      /* ===== 10. WORKED EXAMPLES — МЕРЕЖІ ===== */
      {
        type: 'examples',
        title: '10. Розбір типових задач — мережі',
        lead: '5 розборів задач рівня ЄФВВ ІТ 2024-2025.',
        examples: [
          {
            title: 'CIDR — кількість хостів',
            prompt: 'Скільки хостів можна адресувати у мережі /27?',
            steps: [
              '/27 означає 27 бітів на мережу, 32-27 = 5 бітів на хости.',
              '2⁵ = 32 адреси.',
              'Мінус 2 (network + broadcast) = 30 хостів.'
            ],
            answer: '<strong>30 хостів</strong>',
            lesson: 'Хости = 2^(32-N) − 2. Виняток: /31 і /32 (point-to-point) — без віднімання.'
          },
          {
            title: 'WiFi — який стандарт?',
            prompt: 'Користувач скаржиться: "WiFi працює добре через 1 стіну, але через 2 стіни — повільно". Можливо, працює на 5 ГГц. Як перевести на 2,4 ГГц?',
            steps: [
              '5 ГГц — швидше, але слабше проходить через стіни.',
              '2,4 ГГц — повільніше, але дальше.',
              'У налаштуваннях роутера зробити окремий SSID для 2,4 ГГц або відключити 5 ГГц band steering для цього клієнта.'
            ],
            answer: '<strong>Перейти на 2,4 ГГц band</strong>',
            lesson: '2,4 ГГц для дальніх кімнат, 5 ГГц для високої швидкості поряд з роутером.'
          },
          {
            title: 'DHCP — діагностика проблеми',
            prompt: 'Лептоп підключився до WiFi, але "немає Інтернету". IP-адреса 169.254.x.x. Що сталося?',
            steps: [
              '169.254.0.0/16 — APIPA (Automatic Private IP Addressing).',
              'Це resilient fallback — клієнт сам собі дав адресу, бо НЕ ОТРИМАВ DHCP-відповіді.',
              'Причина: DHCP-сервер не доступний (роутер виключено, неправильно налаштовано, кабель не підключено до WAN).'
            ],
            answer: '<strong>DHCP-сервер не відповів — лептоп взяв APIPA-адресу</strong>',
            lesson: 'Якщо бачите 169.254.x.x — це майже завжди проблема DHCP, не Інтернету.'
          },
          {
            title: 'OSPF vs BGP',
            prompt: 'Велика організація з 1000+ роутерів у внутрішній мережі. Який протокол маршрутизації?',
            steps: [
              'Внутрішня мережа = IGP (Interior Gateway Protocol).',
              'OSPF — стандарт для корпоративних мереж (link-state, швидке збігання, hierarchical).',
              'RIP — для дуже малих мереж (max 15 hops).',
              'BGP — лише між AS, у Інтернеті.'
            ],
            answer: '<strong>OSPF</strong>',
            lesson: 'Внутрі AS — OSPF (link-state) або RIP (для малих). Між AS — BGP.'
          },
          {
            title: 'IPv6 — скорочення адреси',
            prompt: 'Як скоротити адресу 2001:0db8:0000:0000:0000:ff00:0042:8329?',
            steps: [
              'Опустити ведучі нулі: 2001:db8:0:0:0:ff00:42:8329',
              'Замінити послідовність нулів на :: (один раз!): 2001:db8::ff00:42:8329'
            ],
            answer: '<strong>2001:db8::ff00:42:8329</strong>',
            lesson: ':: можна використати ОДИН раз у адресі, інакше неможливо однозначно відновити.'
          }
        ]
      }
    ]
  };
})();
