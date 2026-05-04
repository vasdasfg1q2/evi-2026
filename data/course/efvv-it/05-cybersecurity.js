/* course/efvv-it/05-cybersecurity.js — Кібербезпека (8-10%, ~12 завдань) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['cybersecurity'] = {
    key: 'cybersecurity',
    title: 'Кібербезпека та захист інформації',
    subtitle: '8-10% (~12 завдань) — критична тема для будь-якого ІТ-фахівця',
    estimatedMinutes: 90,
    sections: [
      {
        type: 'intro',
        title: '1. Що таке кібербезпека',
        lead: 'Кібербезпека — захист систем, мереж, даних від атак, крадіжки, пошкодження.',
        body: [
          { type: 'p', text: '<strong>Що тут перевіряють:</strong> CIA-тріаду, OWASP Top 10, типи шифрування (симетричне vs асиметричне), хеш-функції, основні атаки (SQLi, XSS, CSRF, MITM), 2FA, Kerberos, OAuth 2.0, JWT, RBAC/ABAC, STRIDE, SAST/DAST/SCA, digital signatures, PKI, IDS/IPS, SIEM, Zero Trust, supply chain attacks.' },
          { type: 'p', text: '<strong>Стратегія:</strong> запам\'ятай CIA, основні атаки + захист, AES vs RSA, OAuth flow, JWT structure. Це 80% запитань.' }
        ],
        exam_relevance: '~12 завдань на варіант. CIA-тріада і шифрування — must-know.'
      },
      {
        type: 'map',
        title: '2. Карта',
        items: [
          { name: 'CIA-тріада', short: 'Confidentiality, Integrity, Availability' },
          { name: 'Шифрування', short: 'симетричне (AES), асиметричне (RSA), hash' },
          { name: 'Digital signatures', short: 'RSA-PSS, ECDSA — підтвердження автора' },
          { name: 'PKI', short: 'Root CA → Intermediate → Leaf certificates' },
          { name: 'Kerberos', short: 'TGT/TGS, single sign-on в enterprise' },
          { name: 'OAuth 2.0', short: '4 flows: code, implicit, client credentials, device' },
          { name: 'JWT', short: 'header.payload.signature, base64url' },
          { name: 'OWASP Top 10', short: 'найпоширеніші вебвразливості' },
          { name: 'Атаки', short: 'SQLi, XSS, CSRF, MITM, DDoS, phishing, supply chain' },
          { name: 'Аутентифікація', short: 'пароль, 2FA, OAuth, JWT, SSO' },
          { name: 'TLS / HTTPS', short: 'шифрований канал' },
          { name: 'Авторизація', short: 'RBAC vs ABAC' },
          { name: 'STRIDE', short: '6 типів загроз для threat modeling' },
          { name: 'SAST/DAST/SCA', short: 'статичний/динамічний/composition аналіз коду' },
          { name: 'IDS / IPS / SIEM', short: 'детектування і моніторинг' },
          { name: 'Firewall / WAF', short: 'фільтрація трафіку' },
          { name: 'Принципи', short: 'least privilege, defense in depth, zero trust' }
        ]
      },
      {
        type: 'concepts',
        title: '3. Концепції',
        concepts: [
          { name: 'CIA-тріада', def: 'Три фундаментальні цілі безпеки: Confidentiality (конфіденційність — лише авторизовані бачать), Integrity (цілісність — дані не змінено), Availability (доступність — сервіс працює).', example: 'Phishing → порушує C. Ransomware → порушує A. Tampering → порушує I.', note: 'Кожна атака порушує хоча б одну з C/I/A.' },
          { name: 'Симетричне шифрування', def: 'Один спільний ключ для шифрування і дешифрування. Швидке. Алгоритм: AES (стандарт).', example: 'Файл на диску зашифрований AES-256. Один ключ — той самий для encrypt/decrypt.', note: 'Проблема: як БЕЗПЕЧНО передати ключ.' },
          { name: 'Асиметричне шифрування', def: 'Пара ключів: публічний (можна ділитися) і приватний (таємний). Зашифровано публічним → дешифрує тільки приватний (і навпаки). Алгоритм: RSA, ECC.', example: 'Хочеш послати мені секрет — шифруй моїм публічним ключем. Тільки я (з приватним) розшифрую.', note: 'Повільне. Тому TLS = асиметричне для ОБМІНУ ключем + симетричне для даних (гібрид).' },
          { name: 'Хеш-функції', def: 'Однонаправлене перетворення довільного входу у вихід фіксованого розміру. SHA-256 (256 біт), MD5 (застарілий), SHA-1 (застарілий).', example: 'Зберігання паролів: hash(password+salt) → у БД. При логіні: hash введеного → порівняти.', note: 'Для паролів: bcrypt, Argon2, scrypt — повільні навмисно (захист від brute-force).' },
          { name: 'Digital signatures (цифровий підпис)', def: 'Хеш документа шифрується ПРИВАТНИМ ключем. Будь-хто з відповідним публічним перевіряє: дешифрує підпис → порівнює з власноруч обчисленим хешем.', example: 'Email signed with PGP. Software releases signed with code-signing certificates.', note: 'Алгоритми: RSA-PSS (modern, padded), ECDSA (elliptic curves, швидший за RSA). Підтверджує автора (authenticity) + цілісність (integrity) + non-repudiation.' },
          { name: 'PKI (Public Key Infrastructure)', def: 'Ієрархічна система довіри: Root CA (Certificate Authority) → Intermediate CAs → Leaf certificates (TLS-сертифікати сайтів).', example: 'Браузер довіряє ~150 root CAs (DigiCert, Let\'s Encrypt, GlobalSign). Будь-який сертифікат, що походить від них, валідний.', note: 'CRL (Certificate Revocation List), OCSP — для відкликання скомпрометованих сертифікатів.' },
          { name: 'TLS / HTTPS', def: 'TLS (Transport Layer Security) — шифрований канал. HTTPS = HTTP over TLS. Гарантує: confidentiality + integrity + authenticity (через сертифікати).', example: 'HTTP — паролі видно у відкритому вигляді. HTTPS — зашифровано. Сьогодні стандарт для всіх сайтів.', note: 'Let\'s Encrypt — безкоштовні сертифікати. TLS 1.2 і 1.3 — сучасні; SSL і TLS 1.0/1.1 застарілі.' },
          { name: 'Kerberos', def: 'Протокол аутентифікації для enterprise. Три "голови": клієнт + KDC (Key Distribution Center) + сервіс. KDC видає TGT (Ticket Granting Ticket), потім клієнт бере TGS (Ticket Granting Service) для конкретного сервісу.', example: 'Active Directory використовує Kerberos для SSO в Windows-мережах.', note: 'Назва від триголового пса з грецької міфології. Tickets з обмеженим часом життя.' },
          { name: 'OAuth 2.0 — 4 основних flows', def: '1) Authorization Code — для веб-додатків (з сервером). Найбезпечніший. 2) Implicit — для SPA (deprecated, тепер Code + PKCE). 3) Client Credentials — для machine-to-machine (M2M). 4) Device Code — для пристроїв без браузера (TV, IoT).', example: '"Sign in with Google" — Authorization Code flow. API-to-API integration — Client Credentials.', note: 'OAuth 2.0 — для AUTHORIZATION (доступу). OpenID Connect (OIDC) поверх OAuth — для AUTHENTICATION (хто ти).' },
          { name: 'JWT (JSON Web Token)', def: 'Структура: header.payload.signature, кодована base64url. Header містить алгоритм (HS256, RS256). Payload — claims (iss, sub, exp, aud, custom). Signature — підпис header+payload секретом або приватним ключем.', example: 'eyJhbGc... .eyJzdWI... .signature — три частини через крапку.', note: 'Stateless authentication. Сервер може перевірити підпис без БД lookup. НЕ зберігай чутливі дані — payload base64 декодується тривіально.' },
          { name: 'RBAC vs ABAC', def: 'RBAC (Role-Based): доступ через ролі (admin, user, guest). Простіше. ABAC (Attribute-Based): доступ за атрибутами (department=HR, region=EU, time=business hours). Гнучкіше, але складніше.', example: 'RBAC: "admin може все". ABAC: "manager з department X може approve замовлення < $10000 у робочий час".', note: 'Великі enterprise часто комбінують. ABAC — для compliance-heavy industries.' },
          { name: 'STRIDE — threat modeling', def: '6 категорій загроз від Microsoft: Spoofing (видавання себе за іншого), Tampering (зміна даних), Repudiation (заперечення дій), Information disclosure (витік), Denial of service (перевантаження), Elevation of privilege (підняття прав).', example: 'Аналізуючи login form: Spoofing → MITM, weak auth. Tampering → SQL injection. Information disclosure → error messages leak.', note: 'Структуроване виявлення вразливостей. Альтернатива: PASTA, OCTAVE, VAST.' },
          { name: 'SAST vs DAST vs SCA', def: 'SAST (Static Application Security Testing): аналіз source code. Знаходить SQLi, XSS, hardcoded secrets. DAST (Dynamic): тестує running app як hacker. Виявляє runtime issues. SCA (Software Composition Analysis): сканує залежності на known CVEs.', example: 'SAST: SonarQube, Checkmarx, Semgrep. DAST: OWASP ZAP, Burp Suite. SCA: Snyk, Dependabot, OWASP Dependency-Check.', note: 'Зазвичай усі три у CI/CD pipeline. SCA знаходить найбільше реальних проблем (vulnerable libraries).' },
          { name: 'Secrets scanning', def: 'Автоматичний пошук secrets (API keys, passwords, tokens) у коді/git history. GitHub, GitLab вбудували.', example: 'Розробник випадково закомітив AWS access key → scan виявляє → миттєво rotate.', note: 'Tools: TruffleHog, Gitleaks. Регулярний secrets scan — стандарт.' },
          { name: 'IDS vs IPS', def: 'IDS (Intrusion Detection System): моніторить трафік, попереджає при атаці (passive). IPS (Intrusion Prevention System): активно блокує атаки (active).', example: 'IDS: Snort, Suricata (відкрите). IPS: Palo Alto, Cisco. Часто IPS = IDS + блокування.', note: 'Signature-based (відомі патерни) vs anomaly-based (ML-detection незвичайної поведінки).' },
          { name: 'SIEM (Security Information and Event Management)', def: 'Централізоване збирання, кореляція, аналіз security логів з різних джерел (firewall, IDS, servers, apps). Виявляє атаки через patterns.', example: 'Splunk, ELK + security, Microsoft Sentinel, IBM QRadar.', note: 'SOC (Security Operations Center) використовує SIEM як основний tool. SOAR — автоматизація reagування.' },
          { name: 'Zero Trust security model', def: 'NIST 800-207. 5 принципів: 1) Усі дані/сервіси — ресурси. 2) Захищай ВСЕ комунікація (encryption). 3) Доступ per-request (не per-session). 4) Динамічна політика (контекст: пристрій, користувач, час). 5) Постійний моніторинг.', example: 'Замість castle-and-moat (довіряємо всередині периметра) — кожен запит автентифікується і авторизується незалежно.', note: 'Сучасний підхід для cloud / remote work. Google BeyondCorp — піонер.' },
          { name: 'Supply chain attacks', def: 'Атака не на саму ціль, а на її постачальників/dependencies. Скомпрометована залежність → вразливість у тисячах продуктів.', example: 'SolarWinds (2020): backdoor у update → 18000+ організацій. log4shell (2021): 0-day у популярній Java-бібліотеці. xz-utils (2024): malicious code у системному компоненті.', note: 'Захист: SBOM (Software Bill of Materials), code signing, isolated build environments, dependency scanning.' },
          { name: 'SQL Injection (SQLi)', def: 'Атака: зловмисник вставляє SQL-код у поле вводу. Якщо запит не параметризовано — виконується довільний SQL.', example: 'Login: username = "admin\' OR \'1\'=\'1". Запит "WHERE user=\'admin\' OR \'1\'=\'1\'" → завжди true.', note: 'Захист: prepared statements / parameterized queries. НІКОЛИ string concat з user input.' },
          { name: 'XSS (Cross-Site Scripting)', def: 'Впровадження JS у вебсторінку. Запускається в браузерах інших користувачів.', example: 'Коментар: <script>steal(cookie);</script>. Якщо сайт не екранує — кожен, хто бачить коментар, виконає JS.', note: 'Захист: HTML-encoding output, CSP (Content Security Policy), HttpOnly cookies.' },
          { name: 'CSRF (Cross-Site Request Forgery)', def: 'Зловмисник змушує жертву виконати дію на сайті, де жертва вже залогінена.', example: 'Жертва залогінена в банк. Натискає лінк зі шкідливого сайту → відправляється запит на переказ.', note: 'Захист: CSRF-token у формі, SameSite cookies.' },
          { name: 'MITM (Man-in-the-Middle)', def: 'Атакуючий перехоплює і потенційно модифікує комунікацію між двома сторонами.', example: 'Public Wi-Fi: атакуючий створює fake hotspot, бачить весь трафік.', note: 'TLS захищає від MITM (через certificate validation).' },
          { name: 'DDoS', def: 'Distributed Denial of Service. Тисячі/мільйони запитів з ботнету → сервіс недоступний.', example: 'Цільовий сайт отримує 1М запитів за сек, не справляється.', note: 'Захист: rate limiting, CDN, scrubbing services (Cloudflare, AWS Shield).' },
          { name: '2FA (двофакторна автентифікація)', def: 'Два РІЗНІ типи факторів: щось ЗНАЮ (пароль) + щось МАЮ (телефон, токен) + щось Є (відбиток).', example: 'Логін: пароль + код з SMS / authenticator app.', note: 'Значно знижує ризик навіть при вкраденому паролі.' },
          { name: 'Принцип найменших привілеїв', def: 'Least privilege: користувач/процес має лише ті права, що потрібні. Не більше.', example: 'Web сервер не має доступу до всіх таблиць БД, лише до своїх.', note: 'При компрометації — обмежений blast radius.' },
          { name: 'OWASP Top 10', def: 'Рейтинг 10 найпоширеніших вебвразливостей від Open Web Application Security Project. Оновлюється кожні 3-4 роки.', asciiInline: 'OWASP Top 10 (2021):\nA01 Broken Access Control\nA02 Cryptographic Failures\nA03 Injection (SQLi etc.)\nA04 Insecure Design\nA05 Security Misconfiguration\nA06 Vulnerable Components\nA07 Authentication Failures\nA08 Software/Data Integrity\nA09 Logging Failures\nA10 SSRF (Server-Side Request Forgery)' }
        ]
      },
      {
        type: 'examples',
        title: '4. Приклади',
        examples: [
          { prompt: 'Що означає CIA-тріада?', steps: ['Confidentiality, Integrity, Availability.', 'Три цілі безпеки.'], answer: '<strong>Confidentiality, Integrity, Availability</strong>', lesson: 'Атаки порушують одну з C/I/A.' },
          { prompt: 'Захист від SQL Injection?', steps: ['SQLi виникає при string concat з user input.', 'Захист: prepared statements (параметризовані запити).'], answer: '<strong>Prepared statements / parameterized queries</strong>', lesson: 'НІКОЛИ "SELECT * WHERE user=\'" + input + "\'". Завжди ?, $1, etc.' },
          { prompt: 'AES — симетричне чи асиметричне?', steps: ['AES — Advanced Encryption Standard.', 'Один спільний ключ → симетричне.'], answer: '<strong>Симетричне</strong>', lesson: 'AES = симетричне. RSA, ECC = асиметричне. SHA-256 = хеш.' },
          { prompt: 'Що таке 2FA?', steps: ['Двофакторна автентифікація.', 'Два РІЗНІ фактори: знаю + маю + є (хоча б 2).'], answer: '<strong>Два різні типи факторів для логіну</strong>', lesson: 'Два паролі ≠ 2FA (бо однаковий тип фактора).' },
          { prompt: 'Хеш паролів — який алгоритм правильний?', steps: ['MD5, SHA-1 — застарілі, не для паролів.', 'SHA-256 — для цілісності, не паролів.', 'bcrypt, Argon2, scrypt — спеціально для паролів (повільні + сіль).'], answer: '<strong>bcrypt / Argon2 / scrypt з сіллю</strong>', lesson: 'Salt + slow hash = захист від rainbow tables і brute-force.' },
          { prompt: 'OAuth 2.0: який flow для веб-додатку з backend?', steps: ['Не Implicit (deprecated, для SPA).', 'Не Client Credentials (для M2M).', 'Authorization Code (з PKCE для extra safety).'], answer: '<strong>Authorization Code (з PKCE)</strong>', lesson: 'PKCE захищає навіть public clients (mobile, SPA).' },
          { prompt: 'JWT structure?', steps: ['header.payload.signature — три частини через крапку.', 'Кожна base64url-кодована.', 'Header: алгоритм. Payload: claims (iss, sub, exp). Signature: HMAC або RSA.'], answer: '<strong>header.payload.signature (base64url)</strong>', lesson: 'Payload видно — НЕ зберігай passwords. Signature робить tampering неможливим.' },
          { prompt: 'STRIDE — що таке "E"?', steps: ['S - Spoofing.', 'T - Tampering.', 'R - Repudiation.', 'I - Information disclosure.', 'D - DoS.', 'E - Elevation of privilege (підняття прав).'], answer: '<strong>Elevation of privilege</strong>', lesson: 'Користувач отримує більші права, ніж належить (адмін доступ).' }
        ]
      },
      {
        type: 'models',
        title: '5. Моделі',
        models: [
          { name: 'CIA — Святий Грааль безпеки', description: 'Кожна атака порушує C, I чи A. Аналізуючи ризик — питай: яка з 3 під загрозою?', when_to_use: 'Будь-який security аналіз' },
          { name: 'Defense in depth — багато шарів', description: 'Один firewall можна обійти. Багато шарів (firewall + IDS + auth + encryption + monitoring) — важче.', when_to_use: 'Архітектура' },
          { name: 'Zero Trust — не довіряй нікому', description: 'Старе: перевіряємо на вході в мережу, всередині — довіряємо. Нове: перевіряємо КОЖЕН запит.', when_to_use: 'Cloud, remote work' },
          { name: 'STRIDE — структуроване threat modeling', description: '6 категорій → проходимо по кожній для кожного компонента. Не пропускаємо вектори.', when_to_use: 'Design phase нової фічі/системи' },
          { name: 'OAuth 2.0 — флоу під use case', description: 'Backend web app → Code. SPA → Code+PKCE. M2M → Client Credentials. TV/IoT → Device. Не використовуй deprecated Implicit.', when_to_use: 'Інтеграція з identity providers' },
          { name: 'Shift-left security', description: 'Тестуй security якомога раніше у SDLC: SAST у IDE, SCA при кожному build, DAST у staging. Дешевше виправляти раніше.', when_to_use: 'CI/CD pipeline дизайн' }
        ]
      },
      {
        type: 'mistakes',
        title: '6. Помилки',
        mistakes: [
          { wrong: 'AES — асиметричне', why: 'AES — симетричне (один ключ).', correct: 'AES = симетричне. RSA, ECC = асиметричне.' },
          { wrong: 'MD5 для паролів', why: 'MD5 застаріле і небезпечне (broken).', correct: 'bcrypt, Argon2 з сіллю.' },
          { wrong: '2FA = 2 паролі', why: '2 однакові фактори ≠ 2FA. Треба 2 РІЗНІ.', correct: '2FA = пароль (знаю) + код з телефону (маю).' },
          { wrong: 'HTTPS — лише шифрування', why: 'TLS дає 3 речі: confidentiality + integrity + authenticity.', correct: 'TLS захищає і від MITM (cert validation), і шифрує, і перевіряє цілісність.' },
          { wrong: 'Захист від SQLi — escape user input', why: 'Менш надійно. Параметризовані запити — кращий шлях.', correct: 'Prepared statements: SQL і дані передаються окремо. БД знає, де код.' },
          { wrong: 'JWT — encrypted', why: 'JWT за замовчуванням SIGNED, не encrypted. Payload видно усім, хто base64-decode.', correct: 'JWT = signed (tamper-proof). Якщо треба confidentiality → JWE (JSON Web Encryption).' },
          { wrong: 'OAuth = Authentication', why: 'OAuth — про AUTHORIZATION (delegated access). Authentication = OpenID Connect (поверх OAuth).', correct: 'OAuth: "Маша дозволяє Telegram читати її контакти". OIDC: "Я Маша, ось доказ".' },
          { wrong: 'Zero Trust = no firewall', why: 'Zero Trust не означає видалити firewall. Це додатковий шар, не заміна.', correct: 'Zero Trust: defense in depth + per-request verification навіть всередині мережі.' }
        ]
      },
      {
        type: 'reference',
        title: '7. Шпаргалка',
        formulas: [
          { name: 'CIA', eq: 'Confidentiality, Integrity, Availability', notes: 'базові цілі' },
          { name: 'AES', eq: 'симетричне, 128/192/256 біт', notes: 'для даних' },
          { name: 'RSA', eq: 'асиметричне, public + private', notes: 'для обміну ключем' },
          { name: 'SHA-256', eq: 'однонаправлений хеш', notes: 'для цілісності' },
          { name: 'bcrypt/Argon2', eq: 'salt + slow hash', notes: 'для паролів' },
          { name: '2FA', eq: 'знаю + маю (або є)', notes: 'два РІЗНІ типи' },
          { name: 'TLS', eq: 'C + I + Authenticity', notes: 'HTTPS = HTTP+TLS' },
          { name: 'JWT', eq: 'header.payload.signature', notes: 'base64url, signed' },
          { name: 'OAuth flows', eq: 'Code, Implicit (deprecated), Client Creds, Device', notes: 'для різних use cases' },
          { name: 'STRIDE', eq: 'S T R I D E', notes: '6 типів загроз' },
          { name: 'PKI', eq: 'Root CA → Intermediate → Leaf', notes: 'ієрархія сертифікатів' }
        ],
        tables: [
          { title: 'OWASP Top 10 (2021)', headers: ['#', 'Назва', 'Що це'], rows: [['A01', 'Broken Access Control', 'Невірний контроль доступу'], ['A02', 'Cryptographic Failures', 'Помилки шифрування'], ['A03', 'Injection', 'SQLi, XSS, тощо'], ['A04', 'Insecure Design', 'Небезпечна архітектура'], ['A05', 'Security Misconfiguration', 'Дефолтні паролі, exposed admin'], ['A06', 'Vulnerable Components', 'Старі бібліотеки з CVE'], ['A07', 'Authentication Failures', 'Слабкі паролі, no rate limit'], ['A08', 'Data Integrity Failures', 'Без verifying signatures'], ['A09', 'Logging Failures', 'Не логуємо інциденти'], ['A10', 'SSRF', 'Server-Side Request Forgery']] },
          { title: 'Атаки і захист', headers: ['Атака', 'Захист'], rows: [['SQL Injection', 'Prepared statements'], ['XSS', 'HTML encoding, CSP'], ['CSRF', 'CSRF token, SameSite'], ['MITM', 'TLS/HTTPS'], ['DDoS', 'Rate limit, CDN'], ['Brute force', 'Account lockout, 2FA'], ['Phishing', 'Освіта, 2FA, email filters'], ['Supply chain', 'SBOM, code signing, dep scanning']] },
          { title: 'OAuth 2.0 — flows і use cases', headers: ['Flow', 'Use case', 'Безпека'], rows: [['Authorization Code', 'Веб з backend', 'Найвища'], ['Code + PKCE', 'SPA, mobile', 'Висока (заміна Implicit)'], ['Implicit', 'SPA (deprecated)', 'Середня'], ['Client Credentials', 'M2M (API to API)', 'Висока'], ['Device Code', 'TV, IoT (без браузера)', 'Висока']] },
          { title: 'SAST vs DAST vs SCA', headers: ['', 'SAST', 'DAST', 'SCA'], rows: [['Що сканує', 'Source code', 'Running app', 'Dependencies'], ['Коли', 'Pre-commit, CI', 'Staging', 'CI'], ['Знаходить', 'SQLi, XSS, secrets', 'Runtime, config', 'Vulnerable libs'], ['Tools', 'SonarQube, Semgrep', 'OWASP ZAP, Burp', 'Snyk, Dependabot']] }
        ]
      },
      {
        type: 'practice',
        title: '8. Тренування (12)',
        questions: [
          { difficulty: 'легко', prompt: 'CIA-тріада — це?', answer: '<strong>Confidentiality, Integrity, Availability</strong>', explanation: 'Три фундаментальні цілі безпеки.' },
          { difficulty: 'легко', prompt: 'AES — симетричне чи асиметричне?', answer: '<strong>Симетричне</strong>', explanation: 'Один ключ для encrypt/decrypt.' },
          { difficulty: 'легко', prompt: 'HTTPS — це?', answer: '<strong>HTTP over TLS</strong>', explanation: 'Шифрований і автентифікований канал.' },
          { difficulty: 'легко', prompt: 'OWASP — що це?', answer: '<strong>Open Web Application Security Project — рейтинг найпоширеніших вебвразливостей</strong>', explanation: 'Top 10 оновлюється кожні 3-4 роки.' },
          { difficulty: 'середньо', prompt: 'Захист від SQL Injection?', answer: '<strong>Prepared statements (параметризовані запити)</strong>', explanation: 'SQL і дані окремо.' },
          { difficulty: 'середньо', prompt: 'Який хеш для паролів?', answer: '<strong>bcrypt / Argon2 / scrypt з сіллю</strong>', explanation: 'Повільні навмисно, протистоять brute-force.' },
          { difficulty: 'середньо', prompt: 'Що таке 2FA?', answer: '<strong>Два РІЗНІ фактори: знаю + маю (або є)</strong>', explanation: 'Не 2 паролі. Пароль (знаю) + SMS-код (маю).' },
          { difficulty: 'середньо', prompt: 'XSS-атака — це?', answer: '<strong>Впровадження JS у вебсторінку для виконання у браузерах інших користувачів</strong>', explanation: 'Захист: HTML encoding output + CSP.' },
          { difficulty: 'середньо', prompt: 'OAuth 2.0 для веб-додатку з бекендом?', answer: '<strong>Authorization Code (з PKCE)</strong>', explanation: 'Implicit — deprecated. Code — найбезпечніший для server-side apps.' },
          { difficulty: 'середньо', prompt: 'JWT structure?', answer: '<strong>header.payload.signature (base64url через крапку)</strong>', explanation: 'НЕ зберігай passwords у payload — він видимий.' },
          { difficulty: 'складно', prompt: 'Чому RSA повільніше за AES?', answer: '<strong>Асиметричні алгоритми математично складніші (на основі великих простих чисел)</strong>', explanation: 'Тому TLS = RSA для обміну ключем + AES для даних.' },
          { difficulty: 'складно', prompt: 'Принцип Zero Trust означає?', answer: '<strong>Не довіряй нікому за замовчуванням, перевіряй кожен запит</strong>', explanation: 'Антитеза "castle and moat" — старій моделі довіри всередині мережі. NIST 800-207.' }
        ]
      }
    ]
  };
})();
