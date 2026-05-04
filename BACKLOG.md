# BACKLOG — продовження роботи над симулятором ЄВІ + ЄФВВ-2026

Цей файл — інструкція для наступної сесії: що вже зроблено, що залишається, як підступитись.

## Статус (станом на 2026-05-03)

### Контрольний підсумок балів — все коректно

- **ЄВІ ТЗНК v1-v4**: 10 (gap-fill) + 14 (single) + 9 (case subQ) = **33 raw** ✓
- **ЄВІ Англ v1-v4**: 6 (matching) + 5 (reading-mc subQ через case) + 19 (cloze keys) = **30 raw** ✓
- **ЄФВВ ІТ v1-v4**: **140** raw ✓
- **ЄФВВ Управління v1-v4**: **140** raw ✓
- Шкала 100-200 — офіційна, переводна. У результатах показується і шкала, і сирі бали. Не плутати.

### Час іспитів — відповідає МОН/УЦОЯО

| Іспит | Час | Офіційно |
|---|---|---|
| ЄВІ (ТЗНК + Англ) | 120 хв загальний | 120 (75+45 рекомендовано) ✓ |
| ЄФВВ ІТ | 180 хв | 180 ✓ |
| ЄФВВ Управління | 180 хв | 180 ✓ |

## Що зроблено в попередній сесії (2026-05-03)

### Швидкі фікси
1. Русизм "сложним" → "складним і неоднозначним" у [efvv-mgmt-v1.js:253](data/exams/efvv-mgmt-v1.js)
2. Typo "Differance" → переписано q049 у [efvv-mgmt-v3.js](data/exams/efvv-mgmt-v3.js)
3. 194 емодзі видалено з 17 файлів (theory, course, scripts) — заміна на ASCII

### Структурні зміни
4. **9 нових унікальних ASCII-таблиць** у [data/meta/ascii-library.js](data/meta/ascii-library.js) для кейсів ТЗНК v2/v3/v4:
   - v2: `coursesEnrolled_v2`, `libraryVisits_v2`, `workshopSlots_v2`
   - v3: `drinksByMonth_v3`, `cinemaTickets_v3`, `seminarRooms_v3`
   - v4: `fitnessByCategory_v4`, `cafeOrders_v4`, `interviewSlots_v4`
   - Усі 12 кейсів ТЗНК (4 варіанти × 3) тепер мають свої унікальні числові таблиці

5. **Reading-MC у всіх 4 варіантах ЄВІ Англ** переписано в офіційному форматі ЄВІ-2024: один зв'язний текст 250-350 слів + 5 запитань. Реалізовано через тип `case` з 5 subQuestions.
   - v1: night sky pollution
   - v2: vinyl records comeback
   - v3: fast fashion
   - v4: solar eclipse tourism

### Заповнення пробілів теорії
6. У [theory/efvv-it.js](data/theory/efvv-it.js) додано 3 раніше відсутні розділи: `architecture`, `software-eng`, `ai`. Тепер усі 10 розділів МОН №552 покриті теорією.

7. У [course/efvv-it/06-math.js](data/course/efvv-it/06-math.js) додано:
   - Розділ 14 "Предикати і квантори" (∀, ∃, заперечення кванторів, порядок)
   - Розділ 15 "СЛАУ — Гаус і Крамер" (методи розв'язання, теорема Кронекера-Капеллі)

8. У [theory/evi-eng.js](data/theory/evi-eng.js) додано 6 нових B1-B2 граматичних розділів:
   - `modal-verbs` (must vs have to, mustn't vs don't have to, modal+perfect)
   - `passive-voice` (форми у різних часах, by-agent, get-passive, causative)
   - `articles` (a/an/the/zero, тонкі правила)
   - `reported-speech` (backshift, питання, накази)
   - `phrasal-verbs` (топ-50 з get/take/put/look)
   - `word-formation` (суфікси, префікси, заперечні)

### Перевірка цілісності
9. JS-синтаксис всіх 15 модифікованих файлів пройшов `node -c` без помилок
10. Кількість балів у всіх 16 варіантах точно за blueprint

## ✅ ВСЕ ВИКОНАНО (2026-05-04)

- **П1**: 860 порожніх D3 заповнено через 8 файлів (efvv-it v1-v4 + efvv-mgmt v1-v4). Стиль: 5 шаблонів why_wrong, 30+ символів, errorType вірно.
- **П2**: 25 концепт-дублів замінено новими темами з МОН №157 (Adams equity, Adizes, Hofstede, Mintzberg, Tuckman, Lewin, Kotter, Drucker MBO, Schumpeter, Rogers diffusion, IP types, Stage-Gate, Price elasticity, CSAT/CES, CLV, RFM, span of control, VRIO, Value chain, McGregor X/Y, Thomas-Kilmann, Vroom-Yetton, Belbin, Greiner, Burns/Stalker).
- **П3**: 3 курси efvv-it розширено (04-software-eng 84→129, 05-cybersecurity 120→160, 09-programming 122→157). Усі BACKLOG-теми покриті.
- **П4**: Theory розширено + 3 нові cheatsheet'и створено.
  - `theory/evi-tznk.js` 354→456 рядків: таблиці істинності для ¬/∧/∨/→/↔ з прикладом, 5 типів односкладних речень, повний worked-example кейсу з 3 підпитаннями.
  - `theory/efvv-mgmt.js` 356→414 рядків: Томас-Кілман (5 стилів конфлікту), дифузія Роджерса (5 типів адоптерів + chasm Мура), 5 функцій підприємця за Шумпетером.
  - `course/evi-eng/03-use-of-english.js` 179→197 рядків: Present Perfect vs Past Simple деталі, 4 future forms (will/going to/Pres Cont/Pres Simple), used to vs would (стан vs дія), narrative tenses (4 часи), wish + різні часи, causative have/get, inversion, quantifiers + 11 нових practice questions.
  - 3 нові файли cheatsheet:
    - `theory/evi-tznk-cheatsheet.js` 168 рядків, 25 карток × 4 секції (cloze/comparison/logic/analytic).
    - `theory/evi-eng-cheatsheet.js` 177 рядків, 24 картки × 3 секції (matching/reading/use-of-english).
    - `theory/efvv-it-cheatsheet.js` 397 рядків, 58 карток × 10 секцій МОН №552.
  - `scripts/cheatsheet-view.js` оновлено: підтримка ?exam= URL-параметра, табів-перемикача, sectionLabels з даних.
  - `cheatsheet.html` оновлено: всі 4 cheatsheet-файли підключено.

Усі чек-пойнти пройдено: 0 порожніх D3, 0 неправильних апострофів, 140 Q на ЄФВВ-файл, 47/47/46 sections у mgmt, syntax OK для всіх data- і script-файлів.

## Що залишається зробити (приорітизовано) — для майбутніх ітерацій

### П1. Додати `why_wrong` до D3(null,null,null,null) дистракторів

**Обсяг роботи:** ~700 завдань × 3 текстові пояснення = ~2100 текстів. Не виконати за одну сесію.

**Стан недоліку (станом на 2026-05-03):**
| Файл | D3(null,null,null,null) кількість |
|---|---|
| efvv-it-v1 | 0 / 140 (✓ S1 виконано) |
| efvv-it-v2 | 0 / 140 (✓ S2 виконано) |
| efvv-it-v3 | 0 / 140 (✓ S3 виконано) |
| efvv-it-v4 | 0 / 140 (✓ S4 виконано) |
| efvv-mgmt-v1 | 0 / 140 (✓ S5 виконано) |
| efvv-mgmt-v2 | 0 / 140 (✓ S6 виконано) |
| efvv-mgmt-v3 | 0 / 140 (✓ S7 виконано) |
| efvv-mgmt-v4 | 0 / 140 (✓ S8 виконано) |

**Команда для перевірки кількості порожніх дистракторів:**
```bash
grep -cE "D3\(null,\s*null,\s*null,\s*null\)" data/exams/efvv-*.js
```

**Стратегія:** йти файл за файлом, починаючи з найгірших (efvv-mgmt-v3, efvv-mgmt-v4 — 99% порожніх). Для кожного D3(null,null,null,null) написати коректне `why_wrong` мінімум 30 символів, методично пояснюючи чому варіант неправильний.

**Шаблон у CLAUDE.md (вже існує):** "Кожен `distractor.why_wrong` має 30+ символів, правдоподібний (не очевидно абсурдний)".

### П2. Усунути концепт-дублі між efvv-mgmt v1-v4

**Обсяг роботи:** ~30-40 завдань повторюють один і той самий концепт. Замінити на нові теми.

**Конкретні дублі (визначено агентом-аудитором):**
- Bootstrapping: v1-q138, v2-q128
- Liquidation preference 1×: v1-q137, v2-q127, v3-q117
- AARRR (pirate metrics): v1-q105, v2-q109
- BMC має 9 блоків: v1-q103, v2-q107
- Pivot (приклад YouTube): v1-q111, v2-q105, v3-q106, v4-q103
- PMF (Product-Market Fit): v1-q113, v2-q104, v3-q103/q104, v4-q061
- Stock vesting 4 роки + 1 cliff: v1-q131, v2-q126, v4-q106
- Pitch deck Кавасакі 10/20/30: v1-q129, v2-q121
- Unicorn $1B: v1-q139, v2-q129
- NDA: v1-q127, v2-q135
- Y Combinator/Techstars: v1-q128, v2-q136
- Charm pricing 9.99: v1-q068, v2-q065
- NPS визначення: v1-q069, v2-q069 (буквально тотожно)
- Cross-selling vs Up-selling: v1-q082-q083, v2-q083-q084
- Принцип єдиноначальності Файоля: v1-q026, v2-q004

**Стратегія:** замінити дублі в v2/v3/v4 на нові теми з програми МОН №157 (наприклад, теорія Адамса справедливості, Адізес життєвий цикл, Хофстеде культурні виміри, Mintzberg структури — те, що ще не покрито).

### П3. Розширити короткі курси efvv-it/

**Поточний стан:**
| Файл | Рядків | Завдань на іспиті | Стан |
|---|---|---|---|
| `course/efvv-it/04-software-eng.js` | 84 | 17 | критично мало |
| `course/efvv-it/09-programming.js` | 122 | 14 | мало |
| `course/efvv-it/05-cybersecurity.js` | 120 | 12 | поверхово |

**Що додати у `04-software-eng.js`** (поточно 84 рядки → ціль ~300):
- SDLC моделі: Waterfall, V-model, Spiral, RUP, XP практики (pair programming, refactoring)
- Requirements engineering: functional vs non-functional
- Estimation: story points, t-shirt sizes, planning poker
- Definition of Done
- Technical debt типи (deliberate prudent, deliberate reckless, inadvertent prudent, inadvertent reckless)
- Code smells (long method, duplicate code, feature envy)
- Refactoring techniques (extract method, rename, replace conditional)
- Microservices vs Monolith trade-offs
- Domain-Driven Design базово
- 12-factor app

**Що додати у `09-programming.js`** (122 → ~250):
- Scope (local/global/closure)
- Параметри (by value, by reference, default values)
- Структури даних: переваги/недоліки array vs linked list vs hash table vs tree
- Рекурсія: Tower of Hanoi, Fibonacci з мемоізацією, базовий + рекурсивний випадок
- Lambda та higher-order functions (map, filter, reduce — концептуально, без синтаксису!)
- Exception handling (try/catch/finally логіка)
- Generics базово
- Async концептуально (callbacks → promises → async/await)
- Псевдокод задачі "що поверне функція" з різними конструкціями (важливо для §9 МОН №552)

**Що додати у `05-cybersecurity.js`** (120 → ~250):
- Kerberos (3-головий пес: client, server, KDC)
- OAuth 2.0 flows: authorization code, implicit, client credentials, device flow
- JWT структура: header.payload.signature, base64url
- RBAC vs ABAC (role-based vs attribute-based access control)
- STRIDE threat modeling (Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation)
- Security in CI/CD: SAST, DAST, SCA, secrets scanning
- Digital signatures (RSA-PSS, ECDSA)
- PKI hierarchy (root CA → intermediate CA → leaf)
- IDS vs IPS, SIEM
- Zero Trust principles
- Supply chain attacks (SolarWinds, log4shell приклади)

### П4. Менші покращення — ✅ ВИКОНАНО (2026-05-04)

Все з цього блоку завершено в ітерації 2026-05-04 (див. секцію "ВСЕ ВИКОНАНО" вище).

## Як підступатись до П1 (why_wrong)

Найреалістичніший підхід — **по 1 файлу за сесію**:
1. Прочитати файл повністю (через Read offset/limit з 200 рядків).
2. Для кожного `D3(null, null, null, null)`: проаналізувати правильну відповідь і 3 неправильні `choices`. Написати `why_wrong` мінімум 30 символів для КОЖНОЇ неправильної опції.
3. Кожен `why_wrong` має:
   - Пояснити СУТЬ помилки (плутання понять, неправильна формула, поверхневе знання)
   - Бути конкретним (з посиланням на правило/визначення)
   - Не бути "очевидно абсурдним" — ні "ця відповідь повна нісенітниця"
4. Зберегти `errorType` як 4-й параметр D3 (concept/knowledge/calculation/inattention/logic).

**Пріоритет файлів:**
1. efvv-mgmt-v3 (138 порожніх)
2. efvv-mgmt-v4 (138)
3. efvv-mgmt-v2 (124)
4. efvv-it-v3 (123)
5. efvv-it-v4 (123)
6. efvv-mgmt-v1 (107 — 1 виправлено)
7. efvv-it-v2 (92)
8. efvv-it-v1 (16)

## Контекст для продовження

Працюємо з файлами на Windows у `C:\Users\Administrator\Pictures\evi\`.
- Структура контракту даних — у [CLAUDE.md](CLAUDE.md) (інваріанти).
- Усі вимоги МОН (накази №158, №411, №157, №552) описані в README.
- Користувач — новачок у магістерських іспитах, готується з нуля. Мова інтерфейсу і пояснень — українська. Англ — лише в prompt/choices ЄВІ Англ.
- Локальна робота через `file://` без сервера (`index.html` подвійним кліком).

## Швидка перевірка перед закриттям сесії

```bash
# JS-синтаксис всіх файлів даних
for f in data/exams/*.js data/theory/*.js data/course/**/*.js data/meta/*.js; do
  node -c "$f" && echo "OK: $(basename $f)" || echo "FAIL: $f"
done

# Кількість завдань відповідає blueprint
# ТЗНК: 10 gap + 14 single + 9 case subQ = 33
# Англ: 6 match + 5 reading-mc subQ + 19 cloze = 30
# ЄФВВ: 140 Q-records

# Емодзі (мають бути 0)
python3 -c "
import re, glob
emoji_re = re.compile(r'[\U0001F300-\U0001FAFF\U0001F600-\U0001F64F\U0001F680-\U0001F6FF\U00002600-\U000027BF\U00002B00-\U00002BFF\U0001F900-\U0001F9FF]')
files = glob.glob(r'data/**/*.js', recursive=True) + glob.glob(r'scripts/*.js') + glob.glob(r'*.html')
for p in files:
    with open(p, encoding='utf-8') as fh:
        ms = emoji_re.findall(fh.read())
        if ms: print(f'{p}: {set(ms)}')
"

# Унікальність ASCII-таблиць між варіантами ТЗНК
grep -nE 'caseAscii:' data/exams/evi-tznk-v*.js
# Має показати 12 різних значень — по 3 на варіант, без повторів між v1/v2/v3/v4.
```
