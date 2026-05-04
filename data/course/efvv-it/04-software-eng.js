/* course/efvv-it/04-software-eng.js — Інженерія ПЗ (10-14%, ~17) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['software-eng'] = {
    key: 'software-eng',
    title: 'Інженерія систем і ПЗ',
    subtitle: '10-14% (~17 завдань) — другий найбільший розділ',
    estimatedMinutes: 90,
    sections: [
      { type: 'intro', title: '1. Що таке Software Engineering', lead: 'Не просто "написати код", а: вимоги, дизайн, тестування, deploy, supportт. Інженерний підхід.', body: [
        { type: 'p', text: '<strong>Що тут:</strong> SDLC моделі (Waterfall, V-model, Spiral, RUP, Agile, Scrum, Kanban, XP), вимоги, оцінювання, тестування, version control (Git), CI/CD, principles (SOLID, DRY, DoD), code review, technical debt, code smells, refactoring, DDD, 12-factor app, design patterns, microservices.' },
        { type: 'p', text: '<strong>Стратегія:</strong> SDLC моделі (особливо Agile/Scrum), SOLID, основні Git команди, CI/CD, technical debt — це 70% запитань. Решта — про конкретні практики (TDD, BDD, code review).' }
      ], exam_relevance: '~17 завдань. Концепції методологій, практик, architectural patterns.' },
      { type: 'map', title: '2. Карта', items: [
        { name: 'SDLC моделі', short: 'Waterfall, V-model, Spiral, RUP, Agile, Scrum, Kanban, XP' },
        { name: 'Вимоги (Requirements)', short: 'functional vs non-functional, FURPS+' },
        { name: 'Оцінювання', short: 'story points, t-shirt, planning poker, PERT' },
        { name: 'Definition of Done', short: 'DoD vs acceptance criteria' },
        { name: 'Тестування', short: 'unit, integration, E2E, TDD, BDD' },
        { name: 'Git і CI/CD', short: 'commit, branch, PR, automated build/test/deploy' },
        { name: 'SOLID / DRY', short: 'OOP принципи + не дублюй' },
        { name: 'Technical debt', short: '4 квадранти Фаулера' },
        { name: 'Code smells', short: 'long method, duplicate, feature envy, etc.' },
        { name: 'Refactoring', short: 'extract method, rename, replace conditional' },
        { name: 'DDD', short: 'ubiquitous language, bounded context, aggregate' },
        { name: '12-factor app', short: 'cloud-native methodology' },
        { name: 'Patterns', short: 'Singleton, Factory, Observer, Strategy' },
        { name: 'Архітектура', short: 'monolith vs microservices' }
      ]},
      { type: 'concepts', title: '3. Концепції', concepts: [
        { name: 'SDLC (Software Development Lifecycle)', def: 'Цикл розробки ПЗ: requirements → design → implementation → testing → deployment → maintenance.', note: 'Різні моделі організують ці фази по-різному (sequentially vs iteratively).' },
        { name: 'Waterfall', def: 'Лінійна модель: фази йдуть послідовно, без повернень. Спочатку всі вимоги, потім весь дизайн, потім весь код, потім тести.', example: 'Підходить для well-defined проектів (наприклад, будівництво). Погано для продуктів, що еволюціонують.', note: 'Класична модель з 1970-х (Royce). Сьогодні рідко використовується для software, але збереглась у regulated industries (медицина, авіа).' },
        { name: 'V-model (V-модель)', def: 'Розширення Waterfall: кожна фаза розробки (зліва) має відповідну фазу тестування (справа). Requirements ↔ Acceptance test, Design ↔ System test, Code ↔ Unit test.', example: 'Used у safety-critical systems (medical devices, automotive software).', note: 'Тести плануються paralleлно з розробкою, не post hoc.' },
        { name: 'Spiral model', def: 'Ітеративна модель Бома (Boehm, 1986): кожна ітерація = планування → аналіз ризиків → інженерія → оцінка. Спіраль розширюється з кожним циклом.', example: 'Підходить для great risky проектів (нові технології, неясні вимоги).', note: 'Risk-driven. Дорога модель (багато оцінок ризиків) — для великих проектів.' },
        { name: 'RUP (Rational Unified Process)', def: 'Iterative фреймворк IBM Rational. 4 фази: Inception (vision) → Elaboration (architecture) → Construction (code) → Transition (deploy).', note: 'Кожна фаза має кілька ітерацій. Use cases — центральний artifact. Заміна Agile у багатьох організаціях.' },
        { name: 'Agile', def: 'Ітеративна розробка: короткі цикли (sprints) з постійною доставкою цінності і адаптацією до змін.', example: 'Маніфест Agile (2001): individuals over processes, working software over docs, customer collaboration over contracts, responding to change over plan.', note: 'Включає Scrum, Kanban, XP, та інші. Не "методологія", а філософія.' },
        { name: 'Scrum — ролі', def: 'Product Owner (ЩО будуємо), Scrum Master (ЯК процес), Development Team (3-9 людей).', note: 'Scrum Master — facilitator, не керівник. Усуває блокери для команди.' },
        { name: 'Scrum — артефакти і події', def: 'Артефакти: Product Backlog, Sprint Backlog, Increment. Події: Sprint (1-4 тижні), Daily standup (15 хв), Sprint Planning, Sprint Review (демо), Retrospective (покращення процесу).' },
        { name: 'Kanban', def: 'Безперервний потік (на відміну від Sprint у Scrum). Дошка To Do / In Progress / Done з обмеженням WIP (work in progress).', example: 'Підходить для support teams, ops. Scrum — для feature development.' },
        { name: 'XP (Extreme Programming)', def: 'Agile-методологія Кента Бека (1999) з акцентом на технічних практиках: pair programming, TDD, continuous integration, refactoring, simple design, on-site customer, collective code ownership.', example: '"Якщо щось добре, доведи це до екстремуму". Pair programming — увесь час парами.', note: 'Базис багатьох сучасних практик. Більше про КОД, ніж про процес (на відміну від Scrum).' },
        { name: 'Requirements engineering', def: 'Систематичний процес виявлення, аналізу, документування і управління вимогами. Включає elicitation (інтерв\'ю, спостереження, прототипи), analysis, specification, validation.', note: 'Ціна виправлення вимог зростає експоненційно після кожної фази. Bugs in requirements найдорожчі.' },
        { name: 'Functional vs Non-functional requirements', def: 'Functional: ЩО система робить ("користувач може скинути пароль"). Non-functional: ЯК добре робить — performance, security, usability, scalability ("page loads <2s, supports 10k concurrent users").', example: 'Functional: "система генерує звіт". Non-functional: "звіт генерується <5 секунд для 100k записів".', note: 'Non-functional часто забувають. Призводить до проблем у production.' },
        { name: 'FURPS+', def: 'Класифікація вимог IBM: Functionality, Usability, Reliability, Performance, Supportability + Design, Implementation, Interface, Physical обмеження.', note: 'Більш детальна за просто F vs NF.' },
        { name: 'Story points', def: 'Відносна оцінка складності user story (часто шкала Fibonacci: 1, 2, 3, 5, 8, 13, 21). НЕ година, а складність відносно інших задач.', example: 'Story 5 = у ~5 разів складніша за story 1. Velocity = середня к-сть SP, що команда робить за sprint.', note: 'Дозволяє оцінювати без ілюзії точних годин. Команда домовляється про калібровку.' },
        { name: 'T-shirt sizes', def: 'Дуже прості оцінки: XS, S, M, L, XL, XXL. Швидко, без point inflation.', example: 'XS = тривіально. XXL = "треба розбити на менші".', note: 'Підходить для high-level estimation на ранніх етапах.' },
        { name: 'Planning poker', def: 'Технія estimation: команда одночасно показує карти зі story points. Якщо великий розкид — обговорюють, повторюють.', example: 'Уникає anchoring (першого, хто сказав цифру).', note: 'Mike Cohn популяризував. Стандарт у Scrum.' },
        { name: 'PERT (3-point estimation)', def: 'Estimate = (Optimistic + 4×Most Likely + Pessimistic) / 6. Враховує невизначеність.', example: 'O=2 days, M=5, P=14 → PERT = (2+20+14)/6 = 6 days.', note: 'Уникає overoptimism. Standard у traditional PM.' },
        { name: 'Definition of Done (DoD)', def: 'Критерії, коли user story вважається завершеною: код, тести, code review, документація, deployed на staging, прийнято PO.', example: 'Без DoD — постійні "майже готово" задачі. З DoD — чіткий бар\'єр.', note: 'DoD — для всієї команди. Acceptance criteria — для конкретної story.' },
        { name: 'Acceptance criteria vs DoD', def: 'Acceptance criteria — конкретні умови для конкретної user story ("користувач може ввести пароль ≥8 символів"). DoD — універсальні правила для всіх stories команди.', note: 'Завжди разом. AC написані PO, DoD — командою.' },
        { name: 'Тестування — піраміда', def: 'Unit (багато, швидкі) → Integration → E2E (мало, повільні).', asciiInline: '              ╱╲\n             ╱E2╲   E2E (повільні)\n            ╱2E ╲\n           ╱─────╲\n          ╱Integ. ╲   Integration\n         ╱──────────╲\n        ╱   Unit     ╲   Unit (багато, швидкі)\n       ╱──────────────╲', note: 'Більше unit, менше E2E. Якщо навпаки — крихка тестова стратегія.' },
        { name: 'TDD (Test-Driven Development)', def: 'Цикл red-green-refactor: написати failing test → мінімальний код щоб пройшов → рефакторинг.', note: 'Тести пишуться ПЕРЕД кодом. Контратурно для багатьох, але дає чистіший дизайн.' },
        { name: 'BDD (Behavior-Driven Development)', def: 'Тести у форматі natural language scenarios (Given/When/Then). Cucumber, RSpec.', example: 'Given user is logged in, When clicks "Logout", Then redirected to login page.', note: 'Читабельно для бізнес-аналітиків. BDD = TDD + readability + acceptance criteria.' },
        { name: 'Git — основи', def: 'Розподілена система контролю версій. Кожен developer має повну копію history.', example: 'Workflow: edit → git add → git commit → git push → PR → review → merge.', note: 'Branches: master/main, feature, hotfix. Pull request (PR) / Merge request (MR) — proposal на merge.' },
        { name: 'CI/CD', def: 'Continuous Integration: автоматичний build + tests при кожному commit. Continuous Delivery: ready-to-deploy. Continuous Deployment: автоматичний deploy у production.', example: 'GitHub Actions, GitLab CI, Jenkins. При push — автоматичний test → якщо passed → deploy.' },
        { name: 'SOLID — 5 принципів ООП', def: 'S - Single Responsibility (одна причина для змін). O - Open/Closed (відкритий для розширення, закритий для модифікації). L - Liskov Substitution (підкласи замінюють суперклас). I - Interface Segregation (маленькі specific інтерфейси). D - Dependency Inversion (залежність від абстракцій, не реалізацій).', note: 'Robert Martin (Uncle Bob). Базис для maintainable кода.' },
        { name: 'DRY (Don\'t Repeat Yourself)', def: 'Не дублюй код. Виноси повторюване в функції, класи, модулі.', note: 'AHA (Avoid Hasty Abstractions) — не передчасно абстрагуй. Іноді 2-3 копії краще передчасної абстракції.' },
        { name: 'Technical debt — 4 квадранти Фаулера', def: 'Martin Fowler класифікує борг за 2 осями (deliberate/inadvertent × reckless/prudent): 1) Deliberate-prudent ("ми знаємо, що hack, але треба швидко — повернемось"). 2) Deliberate-reckless ("у нас немає часу на дизайн"). 3) Inadvertent-prudent ("тепер ми знаємо, як треба було"). 4) Inadvertent-reckless ("що таке layering?").', note: 'Tech debt — як фінансовий борг. Ігнорування → росте з відсотками.' },
        { name: 'Code smells — типи', def: 'Симптоми поганого дизайну: 1) Long Method (>20 рядків — розбий). 2) Duplicate Code (DRY!). 3) Feature Envy (метод використовує більше іншого класу, ніж свого). 4) Data Clumps (групи параметрів, що завжди разом → object). 5) Primitive Obsession (всюди String, int замість Value Objects).', note: 'Книга Фаулера "Refactoring". Не помилки, а warning signs.' },
        { name: 'Refactoring — типові техніки', def: '1) Extract Method (винести довгий код у окрему функцію). 2) Rename (краще ім\'я). 3) Replace Conditional with Polymorphism (if-else чейн → класи з overridden методом). 4) Introduce Parameter Object (купа параметрів → один об\'єкт). 5) Inline Method (зайва abstraction → inline).', note: 'Refactoring — зміна структури БЕЗ зміни поведінки. Тести страхують.' },
        { name: 'Code review', def: 'Перегляд коду колегами перед merge. Ловить баги, навчає команду, підтримує стиль.', note: 'PR/MR на GitHub/GitLab. Time-box до 60 хв і <400 рядків — найефективніше.' },
        { name: 'Domain-Driven Design (DDD)', def: 'Підхід Eric Evans (2003): модель коду відображає бізнес-домен. Ключові поняття: ubiquitous language (єдина мова бізнес+техніка), bounded context (межі моделі), aggregate (consistency boundary), entity (з identity), value object (без identity).', example: 'У банку: Account = entity (має ID), Money = value object (200 USD).', note: 'Складно для маленьких CRUD apps. Ефективно для complex business domains.' },
        { name: '12-factor app', def: 'Heroku-методологія для cloud-native додатків (12factor.net). 12 принципів: 1) Codebase (один git repo). 2) Dependencies (явно declared). 3) Config (env vars). 4) Backing services (як attached resources). 5) Build/Release/Run (окремі стадії). 6) Processes (stateless). 7) Port binding. 8) Concurrency (горизонтальне масштабування). 9) Disposability (швидкий start/stop). 10) Dev/prod parity. 11) Logs (як event streams). 12) Admin processes (one-off).', note: 'Стандарт для Docker/Kubernetes apps.' },
        { name: 'Monolith vs Microservices', def: 'Monolith (моноліт): одна велика кодова база, що деплоїться як один артефакт. Microservices: незалежні маленькі сервіси, що спілкуються між собою через API.', example: 'Monolith — простіше старт. Microservices — масштабування і незалежний deploy. Trade-offs (компроміси).', note: 'Стартапи зазвичай починають з моноліту і розбивають його на сервіси лише при реальній потребі (Martin Fowler — "monolith first").' },
        { name: 'Design patterns', def: 'Reusable рішення типових задач дизайну. GoF (Gang of Four, 1994): 23 patterns. Singleton, Factory, Observer, Strategy, тощо.' },
        { name: 'REST API', def: 'Архітектурний стиль для веб-API. HTTP методи + ресурси + JSON. Stateless.', example: 'GET /users/123, POST /users, DELETE /users/123. Стандарт de facto.' }
      ]},
      { type: 'examples', title: '4. Приклади', examples: [
        { prompt: 'Тривалість Sprint у Scrum?', steps: ['1-4 тижні, найчастіше 2.'], answer: '<strong>1-4 тижні (типово 2)</strong>', lesson: 'У межах sprint — scope не змінюється.' },
        { prompt: 'Принцип Single Responsibility — про що?', steps: ['Клас має ОДНУ причину для змін.', 'Не змішує бізнес-логіку, БД, UI.'], answer: '<strong>Клас має одну відповідальність / причину для змін</strong>', lesson: 'God class — антипаттерн SRP.' },
        { prompt: 'CI у CI/CD — це?', steps: ['Continuous Integration.', 'Автоматичний build + tests при кожному commit.'], answer: '<strong>Continuous Integration — автоматичний build і тести при кожному commit</strong>', lesson: 'CD = Continuous Delivery (ready) або Deployment (auto-deploy).' },
        { prompt: 'TDD послідовність?', steps: ['Red — написати failing test.', 'Green — мінімальний код для пройти.', 'Refactor — покращити код, тести проходять.'], answer: '<strong>Red → Green → Refactor</strong>', lesson: 'Тести пишуться ПЕРЕД кодом. Кент Бек.' },
        { prompt: 'Git: команда для збереження змін у комміт?', steps: ['git add — staging.', 'git commit — комміт зі staged.'], answer: '<strong>git commit -m "msg"</strong>', lesson: 'Workflow: edit → add → commit → push.' },
        { prompt: 'PERT estimate: O=2, M=5, P=14 days. Result?', steps: ['Формула: (O + 4M + P) / 6.', '(2 + 4·5 + 14) / 6 = (2 + 20 + 14) / 6 = 36/6 = 6 days.'], answer: '<strong>6 днів</strong>', lesson: 'PERT враховує невизначеність. Avoid overoptimism.' },
        { prompt: 'V-model — пара до Code (implementation)?', steps: ['Зліва (розробка): Requirements, Design, Code.', 'Справа (тестування): Acceptance test, System test, Unit test.', 'Code ↔ Unit test.'], answer: '<strong>Unit test</strong>', lesson: 'Кожна фаза розробки має дзеркальну фазу тестування.' },
        { prompt: 'Code smell "Feature Envy" — що це?', steps: ['Метод одного класу більше використовує дані іншого класу, ніж свого.', 'Знак: треба перенести метод у той клас.'], answer: '<strong>Метод використовує більше іншого класу, ніж свого — треба перенести</strong>', lesson: 'Refactor: Move Method.' }
      ]},
      { type: 'models', title: '5. Моделі', models: [
        { name: 'Піраміда тестів — більше unit, менше E2E', description: 'Швидкі (unit) — багато. Повільні (E2E) — мало. Зворотне = крихка стратегія.', when_to_use: 'Питання про тестування' },
        { name: 'SOLID — для maintainable коду', description: 'Не догма, а guide. Додай складність — лише якщо потрібно.', when_to_use: 'Code design' },
        { name: 'Tech debt = борг банку', description: 'Бері свідомо для швидкості. Регулярно "виплачуй" (refactoring). Інакше відсотки задушать.', when_to_use: 'Архітектурні рішення' },
        { name: '4 квадранти tech debt (Фаулер)', description: 'Свідомо vs ненавмисно × prudent vs reckless. Reckless deliberate ("у нас немає часу на дизайн") — найгірший.', when_to_use: 'Аналіз існуючого коду' },
        { name: 'V-model дзеркало', description: 'Кожна левая фаза має пару справа: Requirements ↔ Acceptance, Design ↔ System, Code ↔ Unit.', when_to_use: 'Safety-critical системи' },
        { name: '12-factor як чек-лист cloud-native', description: 'Якщо твій застосунок порушує бодай 1 фактор — буде проблема при контейнеризації / масштабуванні.', when_to_use: 'Container apps (Docker/K8s)' }
      ]},
      { type: 'mistakes', title: '6. Помилки', mistakes: [
        { wrong: 'Waterfall = Agile', why: 'Протилежні методології. Waterfall — лінійний. Agile — ітеративний.', correct: 'Waterfall: послідовні фази. Agile: короткі sprints з адаптацією.' },
        { wrong: 'Scrum Master = керівник', why: 'Scrum Master — facilitator, не boss. Не приймає рішення про продукт.', correct: 'Product Owner — ЩО. Scrum Master — ЯК. Team — реалізує.' },
        { wrong: 'TDD — перший код, потім тест', why: 'TDD — навпаки. Тест ПЕРШИМ.', correct: 'Red (failing test) → Green (code) → Refactor.' },
        { wrong: 'CI = deploy', why: 'CI — лише build + test. CD — deploy.', correct: 'CI: integration. CD: delivery / deployment.' },
        { wrong: 'Microservices завжди кращі', why: 'Мікросервіси — це додаткова операційна та архітектурна складність (network latency, distributed transactions, service discovery). Для маленьких проєктів — чистий overhead без виграшу.', correct: 'Стартуй з моноліту. Розбивай на сервіси лише при реальній потребі — за командою (>2 teams), за навантаженням, за різними циклами релізів.' },
        { wrong: 'Story point = година', why: 'Story points — ВІДНОСНА складність, не час. Точний час неможливо передбачити.', correct: 'SP = відносна складність (1, 2, 3, 5, 8, 13). Час оцінюється velocity (SP/sprint).' },
        { wrong: 'Tech debt — лише поганий код', why: 'Деякий tech debt — свідомий вибір (deliberate-prudent). Швидкість важливіша за perfection.', correct: '4 квадранти Фаулера: deliberate vs inadvertent × prudent vs reckless. Найгірший — deliberate-reckless.' },
        { wrong: 'V-model = старе, не використовується', why: 'V-model активно використовується у safety-critical industries (медицина, авіа, automotive) де регуляція вимагає traceability.', correct: 'V-model: для regulated industries. Agile: для веб і консьюмерських додатків.' }
      ]},
      { type: 'reference', title: '7. Шпаргалка', formulas: [
        { name: 'SOLID', eq: 'S, O, L, I, D', notes: 'OOP принципи' },
        { name: 'DRY', eq: 'Don\'t Repeat Yourself', notes: 'не дублюй' },
        { name: 'Scrum sprint', eq: '1-4 тижні (типово 2)', notes: 'fixed scope' },
        { name: 'CI/CD', eq: 'Continuous Integration / Delivery (Deployment)', notes: 'автоматизація' },
        { name: 'TDD', eq: 'Red → Green → Refactor', notes: 'test first' },
        { name: 'BDD', eq: 'Given / When / Then', notes: 'natural language scenarios' },
        { name: 'PERT', eq: '(O + 4M + P) / 6', notes: '3-point estimation' },
        { name: 'REST', eq: 'HTTP + resources + JSON', notes: 'stateless API' },
        { name: 'Story points', eq: 'Fibonacci (1,2,3,5,8,13,21)', notes: 'відносна складність' },
        { name: '12-factor', eq: '12 принципів', notes: 'cloud-native methodology' }
      ], tables: [
        { title: 'Scrum vs Kanban', headers: ['Аспект', 'Scrum', 'Kanban'], rows: [['Цикл', 'Sprint (1-4 тиж)', 'Безперервний'], ['Ролі', 'PO, SM, Team', 'Без явних'], ['Зміни scope', 'Не в межах sprint', 'У будь-який момент'], ['Підходить', 'Feature dev', 'Support, ops']] },
        { title: 'V-model — пари фаз', headers: ['Розробка (зліва)', 'Тестування (справа)'], rows: [['Requirements', 'Acceptance Test'], ['System Design', 'System Test'], ['Architecture', 'Integration Test'], ['Module Design', 'Unit Test'], ['Code', '— (виконання)']] },
        { title: 'Technical debt — 4 квадранти Фаулера', headers: ['', 'Reckless', 'Prudent'], rows: [['Deliberate (свідомо)', '"немає часу на дизайн"', '"знаємо hack, але швидко — повернемось"'], ['Inadvertent (несвідомо)', '"що таке layering?"', '"тепер ми знаємо, як треба було"']] }
      ]},
      { type: 'practice', title: '8. Тренування (12)', questions: [
        { difficulty: 'легко', prompt: 'Sprint у Scrum типово?', answer: '<strong>2 тижні (1-4)</strong>', explanation: 'Fixed scope. Закінчується Review + Retrospective.' },
        { difficulty: 'легко', prompt: 'Git: команда для перегляду статусу?', answer: '<strong>git status</strong>', explanation: 'Показує staged/unstaged зміни.' },
        { difficulty: 'легко', prompt: 'Що таке unit test?', answer: '<strong>Тест окремої функції/класу в ізоляції</strong>', explanation: 'Швидко. Без БД, мережі.' },
        { difficulty: 'середньо', prompt: 'SOLID — S означає?', answer: '<strong>Single Responsibility</strong>', explanation: 'Клас має одну причину для змін.' },
        { difficulty: 'середньо', prompt: 'CI/CD — CD означає?', answer: '<strong>Continuous Delivery або Deployment</strong>', explanation: 'CI: build+test. CD: deploy ready / auto-deploy.' },
        { difficulty: 'середньо', prompt: 'TDD послідовність?', answer: '<strong>Red → Green → Refactor</strong>', explanation: 'Failing test first, потім мінімальний код.' },
        { difficulty: 'середньо', prompt: 'Pull Request — це?', answer: '<strong>Пропозиція merge гілки з review</strong>', explanation: 'Колеги переглядають перед merge.' },
        { difficulty: 'середньо', prompt: 'Mock у тестах — навіщо?', answer: '<strong>Заміна залежностей контрольованими об\'єктами для ізоляції</strong>', explanation: 'Робить unit test швидким і незалежним.' },
        { difficulty: 'середньо', prompt: 'V-model — у чому відмінність від Waterfall?', answer: '<strong>Кожна фаза розробки має дзеркальну фазу тестування</strong>', explanation: 'Тести плануються паралельно, не post-hoc. Used у safety-critical (медицина, авіа).' },
        { difficulty: 'середньо', prompt: 'PERT estimate: O=4, M=10, P=22?', answer: '<strong>(4+40+22)/6 = 11 days</strong>', explanation: 'Формула 3-точкової оцінки враховує невизначеність.' },
        { difficulty: 'складно', prompt: 'Що таке "tech debt"?', answer: '<strong>Накопичена складність / shortcuts у коді, що уповільнюють розвиток</strong>', explanation: 'Як банківський борг — з часом росте, треба регулярно "виплачувати" через refactoring. 4 квадранти Фаулера: deliberate vs inadvertent × prudent vs reckless.' },
        { difficulty: 'складно', prompt: 'DDD: bounded context — це?', answer: '<strong>Чіткі межі моделі, всередині яких терміни мають однозначний сенс</strong>', explanation: 'У великій системі "Customer" може означати різне у sales vs support. Bounded contexts розділяють.' }
      ]}
    ]
  };
})();
