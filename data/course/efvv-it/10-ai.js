/* course/efvv-it/10-ai.js — Штучний інтелект (6-8%, ~10 завдань) */
(function () {
  window.EVI_DATA = window.EVI_DATA || {};
  window.EVI_DATA.course = window.EVI_DATA.course || {};
  window.EVI_DATA.course['efvv-it'] = window.EVI_DATA.course['efvv-it'] || {};
  window.EVI_DATA.course['efvv-it']['ai'] = {
    key: 'ai',
    title: 'Штучний інтелект',
    subtitle: '6-8% (~10 завдань) — сучасна тема, нова в програмі. Покриває: 3 типи ML, класичні алгоритми (regression, k-NN, decision tree, random forest, SVM, Naive Bayes), нейромережі, deep learning (CNN, RNN, Transformer), метрики, backpropagation, activation/loss функції, LLM/RAG.',
    estimatedMinutes: 90,
    sections: [
      {
        type: 'intro',
        title: '1. Що таке ШІ',
        lead: 'Штучний інтелект — це системи, що "розумно" виконують задачі: розпізнають образи, перекладають тексти, прогнозують. ML — підрозділ ШІ, де модель вчиться на даних замість програмування правил.',
        body: [
          { type: 'p', text: '<strong>Що тут перевіряють:</strong> 1) типи ML (supervised, unsupervised, reinforcement), 2) ключові концепції (neural network, deep learning, CNN, RNN, transformer), 3) метрики (accuracy, precision, recall), 4) overfitting/underfitting, 5) сучасні моделі (LLM, GPT).' },
          { type: 'p', text: '<strong>Стратегія:</strong> запам\'ятай 3 типи ML, що таке neural network, базові метрики. Цього достатньо для 70-80%.' }
        ],
        exam_relevance: '~10 завдань. Концептуальні питання, не математика.'
      },
      {
        type: 'map',
        title: '2. Карта',
        items: [
          { name: 'AI / ML / DL', short: 'ML — підмножина AI; DL — підмножина ML' },
          { name: '3 типи ML', short: 'supervised, unsupervised, reinforcement' },
          { name: 'Neural network', short: 'нейрони, шари, ваги, активації' },
          { name: 'Deep learning', short: 'багатошарові NN' },
          { name: 'CNN, RNN, Transformer', short: 'для зображень / послідовностей / NLP' },
          { name: 'Overfitting', short: 'занадто пристосовано до train' },
          { name: 'Метрики', short: 'accuracy, precision, recall, F1' },
          { name: 'LLM', short: 'GPT, Claude, LLaMA, BERT' }
        ]
      },
      {
        type: 'concepts',
        title: '3. Концепції',
        concepts: [
          { name: 'AI vs ML vs DL', def: '<strong>AI</strong> — будь-яка "розумна" система. <strong>ML</strong> (Machine Learning) — підмножина AI, де модель вчиться на даних. <strong>DL</strong> (Deep Learning) — підмножина ML з нейромережами багатьох шарів.', asciiInline: '┌──────────────────────────────────┐\n│         AI                       │\n│   ┌────────────────────────┐     │\n│   │     ML                 │     │\n│   │   ┌──────────────┐    │     │\n│   │   │  Deep Learn  │    │     │\n│   │   │  (NN)        │    │     │\n│   │   └──────────────┘    │     │\n│   └────────────────────────┘     │\n└──────────────────────────────────┘', note: 'Найвужче — DL. Найширше — AI (включає правила, експертні системи, тощо).' },
          { name: 'Supervised learning', def: 'Навчання НА МІЧЕНИХ даних: пари (вхід, правильний вихід). Модель вчиться передбачати вихід за входом.', example: 'Класифікація фото cat/dog: на 10 000 фото з мітками. Регресія: передбачити ціну квартири за площею.', note: 'Класифікація: дискретний вихід. Регресія: безперервний.' },
          { name: 'Unsupervised learning', def: 'Без міток. Модель шукає СТРУКТУРУ в даних: кластери, аномалії, патерни.', example: 'K-means: групування клієнтів за поведінкою. PCA: зменшення розмірності.' },
          { name: 'Reinforcement learning (RL)', def: 'Агент діє в середовищі, отримує винагороду/штраф. Вчиться максимізувати накопичену винагороду.', example: 'AlphaGo (грає у го). ChatGPT (RLHF — Reinforcement Learning from Human Feedback). Робототехніка.' },
          { name: 'Neural network', def: 'Шари нейронів зі зваженими зв\'язками. Кожен нейрон: лінійна комбінація + нелінійна активація.', asciiInline: 'INPUT  →  Hidden Layer 1  →  Hidden Layer 2  →  OUTPUT\n  ●        ●  ●  ●           ●  ●  ●          ●\n  ●        ●  ●  ●           ●  ●  ●          ●\n  ●        ●  ●  ●           ●  ●  ●          ●\n            (зважені зв\'язки + активації)', note: 'Activation: ReLU, sigmoid, tanh, softmax (для класифікації).' },
          { name: 'Deep Learning', def: 'NN з БАГАТЬМА шарами (>3). Дозволяє вчити складні представлення з сирих даних.', example: 'GPT-4 — сотні шарів. AlphaFold для prediction структури білків.', note: 'Перед DL: обов\'язково feature engineering вручну. З DL: модель сама вчить representations.' },
          { name: 'CNN — Convolutional Neural Network', def: 'Спеціалізовані для зображень. Convolutions виявляють локальні patterns (грані, текстури).', example: 'Image classification (ResNet, VGG). Object detection (YOLO). Medical imaging.' },
          { name: 'RNN / LSTM', def: 'Recurrent NN — для послідовностей (текст, час). Має "пам\'ять" — поточний вихід залежить від попередніх. LSTM — спеціальний тип з gating mechanism.', example: 'Раніше — стандарт NLP, машинного перекладу, мовлення.', note: 'Сьогодні часто витіснені Transformers.' },
          { name: 'Transformer', def: 'Архітектура з self-attention. Дозволяє моделі дивитися на УСІ токени паралельно. "Attention is all you need" (Vaswani 2017). Революція у NLP.', example: 'GPT, BERT, T5, Claude, LLaMA — усі transformer-based.' },
          { name: 'Overfitting', def: 'Модель НАДТО пристосувалася до train data, погано працює на нових (test). Train accuracy >> test accuracy.', example: '"Запам\'ятала" шум. На іспиті — "запам\'ятав відповіді на минулорічні питання, але не зрозумів логіку".', note: 'Боротьба: more data, regularization (L1/L2, dropout), simpler model, early stopping.' },
          { name: 'Underfitting', def: 'Модель занадто проста. Погано і на train, і на test. Не вловила структуру даних.', example: 'Лінійна регресія для нелінійних даних.', note: 'Bias-variance trade-off. Underfit = high bias. Overfit = high variance.' },
          { name: 'Метрики класифікації', def: 'Accuracy = (TP+TN)/all. Precision = TP/(TP+FP) — з тих, кого предсказали "так", скільки реально. Recall = TP/(TP+FN) — з реальних "так", скільки знайшли. F1 = 2·P·R/(P+R).', asciiInline: 'Confusion matrix:\n               Передбачено\n              POS    NEG\n  Реально POS  TP     FN\n         NEG  FP     TN\n\nAccuracy = (TP+TN) / (TP+TN+FP+FN)\nPrecision = TP / (TP+FP)\nRecall    = TP / (TP+FN)\nF1        = 2·P·R / (P+R)', note: 'При незбалансованих класах accuracy оманлива. Краще F1 або AUC.' },
          { name: 'LLM (Large Language Model)', def: 'Велика мовна модель з мільярдами параметрів, натренована на величезному корпусі тексту. Generative — прогнозує next token.', example: 'GPT-4 (~1.7T параметрів), Claude, LLaMA, Gemini. Можуть писати код, перекладати, узагальнювати, відповідати.' },
          { name: 'Prompt engineering', def: 'Мистецтво формулювання запитів до LLM для якісних відповідей. Без зміни самої моделі.', example: 'Zero-shot: просто запит. Few-shot: додати кілька прикладів. Chain-of-thought: "думай покроково".' },
          { name: 'RAG (Retrieval-Augmented Generation)', def: 'LLM шукає релевантний контекст у БД (vector DB) і використовує його у відповіді. Дозволяє знати свіжі/корпоративні дані без re-training.', example: 'Корпоративний chatbot: запит → vector search у документах компанії → ін\'єкція контексту → LLM відповідь.' }
        ]
      },
      {
        type: 'examples',
        title: '4. Приклади',
        examples: [
          { prompt: 'Класифікація email на spam/not-spam — який тип ML?', steps: ['Маємо мічені дані (email + ярлик "spam"/"not spam").', 'Це supervised learning, конкретно класифікація.'], answer: '<strong>Supervised learning (класифікація)</strong>', lesson: 'З мітками = supervised. Без міток + кластеризація = unsupervised. З нагородою = RL.' },
          { prompt: 'Що таке overfitting?', steps: ['Train accuracy висока (95%+), test accuracy низька (70%).', 'Модель "запам\'ятала" train, не узагальнила.'], answer: '<strong>Модель надто пристосувалася до train, погано на нових даних</strong>', lesson: 'Боротьба: more data, regularization, simpler model.' },
          { prompt: 'GPT — яка архітектура?', steps: ['GPT = Generative Pre-trained Transformer.', 'Архітектура — Transformer (decoder-only).'], answer: '<strong>Transformer (decoder-only)</strong>', lesson: 'BERT — encoder-only. T5 — encoder-decoder. GPT — decoder-only.' },
          { prompt: 'Precision — що це?', steps: ['Precision = TP / (TP + FP).', '"З тих, кого передбачили як позитивні, скільки реально позитивні".'], answer: '<strong>Точність — % правильних серед передбачених позитивних</strong>', lesson: 'Recall — % знайдених серед реальних позитивних. F1 — їх гармонійне середнє.' },
          { prompt: 'CNN використовується для?', steps: ['CNN — convolutional neural network.', 'Спеціалізована на просторових patterns.', 'Зображення — найкраще застосування.'], answer: '<strong>Зображення (комп\'ютерний зір)</strong>', lesson: 'Текст/звук — RNN (раніше) і Transformers (сьогодні).' }
        ]
      },
      {
        type: 'models',
        title: '5. Моделі',
        models: [
          { name: 'AI ⊃ ML ⊃ DL', description: 'AI — найширше. ML — підмножина (вчиться на даних). DL — підмножина ML (нейромережі багатьох шарів).', when_to_use: 'Концептуальні питання' },
          { name: '3 типи ML за міткою', description: 'Мітки є → supervised. Немає → unsupervised. Reward → reinforcement.', when_to_use: 'Класифікація задач' },
          { name: 'Overfit/underfit як іспит', description: 'Underfit — не вивчив. Overfit — зазубрив відповіді минулого року. Перше — додай інформації, друге — повчись думати ширше.', when_to_use: 'ML diagnostics' },
          { name: 'Pretrain + Fine-tune', description: 'Сучасний підхід: pretrained LLM на загальних даних, потім fine-tune на твоїй задачі.', when_to_use: 'Сучасні NLP/CV' }
        ]
      },
      {
        type: 'mistakes',
        title: '6. Помилки',
        mistakes: [
          { wrong: 'AI = Machine Learning', why: 'AI ширше. Експертні системи (правила) — теж AI, але не ML.', correct: 'AI ⊃ ML ⊃ DL. ML — лише один з підходів AI.' },
          { wrong: 'Високий accuracy = хороша модель', why: 'При незбалансованих класах (95% spam, 5% ham) — модель "завжди spam" має 95% accuracy.', correct: 'Дивись Precision, Recall, F1. AUC для бінарних.' },
          { wrong: 'Overfitting = погана модель завжди', why: 'Overfitting — це симптом. Можливо, модель добре запам\'ятала, треба regularization.', correct: 'Overfit → додай regularization (dropout, L1/L2), more data.' },
          { wrong: 'CNN для тексту', why: 'CNN історично для зображень. Текст — RNN/LSTM (раніше), Transformers (сьогодні).', correct: 'Зображення → CNN. Текст → Transformer (BERT, GPT).' },
          { wrong: 'GPT — supervised learning', why: 'GPT — generative модель, тренована на pretext task (next token prediction). Це self-supervised.', correct: 'GPT — self-supervised pretraining + supervised fine-tuning + RLHF.' }
        ]
      },
      {
        type: 'reference',
        title: '7. Шпаргалка',
        formulas: [
          { name: 'AI', eq: '⊃ ML ⊃ DL', notes: 'ієрархія' },
          { name: 'Supervised', eq: '(input, label) пари', notes: 'класифікація / регресія' },
          { name: 'Unsupervised', eq: 'без міток', notes: 'кластеризація, PCA' },
          { name: 'RL', eq: 'агент + reward', notes: 'AlphaGo, ChatGPT RLHF' },
          { name: 'Precision', eq: 'TP / (TP+FP)', notes: 'якість позитивів' },
          { name: 'Recall', eq: 'TP / (TP+FN)', notes: 'охоплення позитивів' },
          { name: 'F1', eq: '2·P·R / (P+R)', notes: 'гармонійне середнє' }
        ],
        tables: [
          { title: 'Архітектури NN', headers: ['Архітектура', 'Для чого', 'Приклади'], rows: [['CNN', 'Зображення', 'ResNet, VGG, EfficientNet'], ['RNN/LSTM', 'Послідовності (текст, час)', 'GRU, LSTM'], ['Transformer', 'NLP (домінує сьогодні)', 'GPT, BERT, T5, LLaMA, Claude'], ['GAN', 'Generative (зображення)', 'StyleGAN'], ['Diffusion', 'Generative (зображення)', 'Stable Diffusion, DALL-E']] },
          { title: 'Метрики', headers: ['Метрика', 'Формула', 'Коли використовувати'], rows: [['Accuracy', '(TP+TN)/all', 'Збалансовані класи'], ['Precision', 'TP/(TP+FP)', 'Коли FP дорогі (spam → корисний email)'], ['Recall', 'TP/(TP+FN)', 'Коли FN дорогі (рак не знайдено)'], ['F1', '2·P·R/(P+R)', 'Незбалансовані класи'], ['AUC-ROC', 'площа під кривою', 'Бінарна класифікація']] }
        ]
      },
      {
        type: 'practice',
        title: '8. Тренування (10)',
        questions: [
          { difficulty: 'легко', prompt: 'AI vs ML vs DL — взаємозв\'язок?', answer: '<strong>AI ⊃ ML ⊃ DL</strong>', explanation: 'AI (artificial intelligence — штучний інтелект) — найширше поняття. ML (machine learning — машинне навчання) — підмножина AI. DL (deep learning — глибинне навчання) — найвужче, нейромережі з багатьма шарами.' },
          { difficulty: 'легко', prompt: 'Класифікація з міченими даними — це?', answer: '<strong>Supervised learning</strong>', explanation: 'Маємо (вхід, мітку) пари.' },
          { difficulty: 'легко', prompt: 'K-means — який тип ML?', answer: '<strong>Unsupervised (clustering)</strong>', explanation: 'Без міток. Групує схожі точки.' },
          { difficulty: 'легко', prompt: 'GPT базується на якій архітектурі?', answer: '<strong>Transformer (decoder-only)</strong>', explanation: 'Папір "Attention is all you need" (2017).' },
          { difficulty: 'середньо', prompt: 'Overfitting — що це?', answer: '<strong>Модель надто пристосувалася до train, погано на test</strong>', explanation: 'Train acc >> test acc. Боротьба: regularization.' },
          { difficulty: 'середньо', prompt: 'CNN найкраща для?', answer: '<strong>Зображень</strong>', explanation: 'Convolutions виявляють локальні patterns. Текст — Transformers.' },
          { difficulty: 'середньо', prompt: 'Precision — формула?', answer: '<strong>TP / (TP+FP)</strong>', explanation: 'З передбачених позитивних — скільки реально позитивні.' },
          { difficulty: 'середньо', prompt: 'Recall — формула?', answer: '<strong>TP / (TP+FN)</strong>', explanation: 'З реальних позитивних — скільки знайшли.' },
          { difficulty: 'складно', prompt: 'Чому accuracy не показовий для спам-фільтра?', answer: '<strong>При незбалансованих класах модель "завжди not spam" має 95% accuracy без жодної користі</strong>', explanation: 'Краще F1 або precision/recall окремо.' },
          { difficulty: 'складно', prompt: 'Що таке RAG?', answer: '<strong>Retrieval-Augmented Generation: LLM шукає релевантний контекст у vector DB і використовує у відповіді</strong>', explanation: 'Дозволяє LLM знати свіжі/корпоративні дані без re-training.' }
        ]
      },

      /* ===== 9. КЛАСИЧНІ ML АЛГОРИТМИ (часто на іспиті, нема в попередніх секціях) ===== */
      {
        type: 'concepts',
        title: '9. Класичні ML алгоритми — обов\'язкові для іспиту',
        lead: 'У ЄФВВ ІТ 3-4 завдання з 10 — саме на класичні алгоритми (не нейромережі). Кожен має ясну геометричну/інтуїтивну ідею.',
        concepts: [
          {
            name: 'Лінійна регресія (Linear Regression)',
            def: 'Прогноз неперервної величини (ціна, температура): <strong>y = w·x + b</strong>. Ваги w, b підбираються так, щоб мінімізувати MSE (середньоквадратичну помилку) на train data. Узагальнення для багатьох ознак: y = w₁x₁ + w₂x₂ + ... + b.',
            example: 'Передбачити ціну квартири за площею: y = 1000·x + 5000 (де x — м², y — €). Квартира 50 м² → 1000·50 + 5000 = 55 000 €.',
            asciiInline:
              'Лінійна регресія — пряма "найкращого пристосування" до точок:\n' +
              '\n' +
              '  y                                                \n' +
              '  │                          ●  /                  \n' +
              '  │                       /                        \n' +
              '  │            ●     ●  /                          \n' +
              '  │                 /                              \n' +
              '  │           ●  /  ●                              \n' +
              '  │           /                                    \n' +
              '  │      ●  /                                      \n' +
              '  │       /                                        \n' +
              '  │     /  ●                                       \n' +
              '  │    /                                           \n' +
              '  │  /  ←── y = w·x + b                            \n' +
              '  │/                                               \n' +
              '  └──────────────────────────→ x                   \n' +
              '\n' +
              'Loss = MSE = (1/n) Σ(yᵢ − ŷᵢ)² → мінімізуємо.',
            note: 'Якщо реальний зв\'язок нелінійний — лінійна регресія underfit. Тоді polynomial regression або інші моделі.'
          },
          {
            name: 'Логістична регресія (Logistic Regression)',
            def: 'Класифікація (бінарна): передбачає ЙМОВІРНІСТЬ класу 1. <strong>p = σ(w·x + b)</strong>, де σ — sigmoid, що тиснеться у [0, 1]. Поріг 0,5: p > 0,5 → клас 1, інакше клас 0.',
            example: 'Чи купить клієнт продукт за віком/доходом? p = σ(0,03·вік + 0,001·дохід − 2). Якщо p = 0,7 → передбачаємо "купить".',
            note: 'Незважаючи на назву "регресія", це КЛАСИФІКАТОР. Loss — binary cross-entropy.'
          },
          {
            name: 'k-NN (k-Nearest Neighbors)',
            def: 'Лінивий алгоритм без навчання: для нової точки знайди k найближчих сусідів у train data, проголосуй за клас (або усередни для регресії). Параметр k обирають крос-валідацією.',
            example: 'Класифікувати квітку за пелюстками: знайти k=5 найсхожіших у тренуванні, серед них 3 — Iris setosa, 2 — Iris versicolor → відповідь setosa.',
            asciiInline:
              'k-NN з k=3 для нової точки *:\n' +
              '\n' +
              '   y │                                              \n' +
              '     │      ●                                       \n' +
              '     │   ●     ●                                    \n' +
              '     │      *← нова точка                           \n' +
              '     │   ●     ▲                                    \n' +
              '     │   ●        ▲                                 \n' +
              '     │       ▲  ▲                                   \n' +
              '     └──────────────────→ x                         \n' +
              '\n' +
              'k=3 найближчих: 2 ●, 1 ▲ → відповідь ●',
            note: 'Просто, але повільно для великих даних (треба обчислювати відстань до всіх точок). Чутливий до масштабу — ОБОВ\'ЯЗКОВО нормалізувати features.'
          },
          {
            name: 'Дерево рішень (Decision Tree)',
            def: 'Послідовність "якщо/інакше"-розгалужень. На кожному вузлі — питання про одну ознаку (вік > 30? дохід > 50К?). Листя — класи. Алгоритм будує дерево, мінімізуючи "забрудненість" (Gini, entropy) на кожному кроці.',
            asciiInline:
              'Дерево рішень — приклад: дати кредит?\n' +
              '\n' +
              '              ┌─ Вік > 30? ─┐\n' +
              '              │             │\n' +
              '            ні│             │так\n' +
              '              ▼             ▼\n' +
              '         Дохід > 30k?   Кредитна_історія?\n' +
              '         ┌────┴────┐    ┌────┴────┐\n' +
              '       ні│         │так гарна  погана\n' +
              '         ▼         ▼      │      │\n' +
              '       ВІДМОВА   ДАТИ     ▼      ▼\n' +
              '                        ДАТИ  ВІДМОВА',
            note: 'Плюси: дуже інтерпретовне ("якщо X → то Y"). Мінуси: схильне до overfitting, нестабільне (мала зміна даних → інше дерево). Random Forest вирішує це.'
          },
          {
            name: 'Random Forest',
            def: 'Ансамбль багатьох decision trees, кожне навчається на bootstrap-вибірці і випадковому підмножині ознак. Передбачення — голосування (класифікація) або середнє (регресія).',
            example: '100 дерев, кожне трохи різне. Голосування зменшує дисперсію і overfit одного дерева.',
            note: 'Один з найпопулярніших алгоритмів для tabular data. Часто кращий за нейромережі на табличних даних.'
          },
          {
            name: 'SVM (Support Vector Machine)',
            def: 'Знаходить гіперплощину, що МАКСИМАЛЬНО розділяє два класи з найбільшим margin (відступ) до найближчих точок (support vectors). Може використовувати kernel-trick для нелінійних меж.',
            asciiInline:
              'SVM — знаходить max-margin гіперплощину:\n' +
              '\n' +
              '    y │  ●  ●         ▲  ▲                     \n' +
              '      │ ●  ●          ▲                        \n' +
              '      │ ●  ● ●     ┃   ▲ ▲                     \n' +
              '      │ ●     ●    ┃   ▲                       \n' +
              '      │  ●  ● ●    ┃    ▲ ▲                    \n' +
              '      │       ●  ┃         ▲                   \n' +
              '      │        ┃          ▲ ▲                  \n' +
              '      │       ┃                                \n' +
              '      │      ┃ ← гіперплощина                  \n' +
              '      └──────────────────────→ x               \n' +
              '\n' +
              '  ┃ — margin (відступ); SVM максимізує його ширину.',
            note: 'Сильний для невеликих/середніх вибірок з чіткими межами. Повільний для дуже великих даних.'
          },
          {
            name: 'Naive Bayes',
            def: 'Класифікатор на теоремі Байєса з "наївним" припущенням: ознаки умовно НЕЗАЛЕЖНІ за класу. <strong>P(клас | x₁, x₂, ...) ∝ P(клас) · P(x₁|клас) · P(x₂|клас) · ...</strong>',
            example: 'Класичний spam-фільтр: P(spam | "виграй", "гроші", "тепер") = P(spam) · P("виграй"|spam) · P("гроші"|spam) · P("тепер"|spam) — порівнюємо з тим самим для not-spam.',
            note: 'Дуже швидкий, добре для тексту (bag-of-words). "Наївне" припущення часто порушується, але працює добре на практиці.'
          },
          {
            name: 'k-means clustering',
            def: 'Unsupervised. Розбиває дані на k груп: 1) випадково обираємо k центрів, 2) кожна точка → найближчий центр, 3) центри пересуваємо у середнє точок групи, 4) повторюємо до збіжності.',
            example: 'Сегментація клієнтів за поведінкою на 4 групи. Стиснення зображень: знайти k="палітра з k кольорів", замінити кожен піксель найближчим.',
            note: 'Параметр k обирають за elbow method (графік within-cluster variance vs k) або silhouette. K-means++ для кращої ініціалізації.'
          }
        ]
      },

      /* ===== 10. ACTIVATION FUNCTIONS — З SVG-ГРАФІКАМИ ===== */
      {
        type: 'concepts',
        title: '10. Activation functions — нелінійність нейромереж',
        lead: 'Без нелінійних активацій нейромережа = звичайна лінійна регресія, скільки б шарів не було. Активація додає expressivity. На іспиті — питання про вибір активації для різних задач.',
        concepts: [
          {
            name: 'Sigmoid (σ)',
            def: '<strong>σ(x) = 1 / (1 + e⁻ˣ)</strong>. Тисне будь-яке x у діапазон (0, 1). Раніше був стандартом, тепер витіснений ReLU у hidden layers.',
            example: 'σ(0) = 0,5. σ(2) ≈ 0,88. σ(−2) ≈ 0,12. σ(10) ≈ 1,0.',
            note: '<svg viewBox="0 0 300 180" width="300" height="180" style="background:#fafafa;border:1px solid #ddd;display:block;margin:8px 0"><line x1="20" y1="160" x2="280" y2="160" stroke="#888" stroke-width="1"/><line x1="150" y1="20" x2="150" y2="170" stroke="#888" stroke-width="1"/><text x="285" y="164" font-size="10" fill="#888">x</text><text x="138" y="18" font-size="10" fill="#888">y</text><text x="155" y="172" font-size="9" fill="#888">0</text><text x="155" y="30" font-size="9" fill="#888">1</text><text x="155" y="98" font-size="9" fill="#888">0.5</text><line x1="20" y1="30" x2="280" y2="30" stroke="#ddd" stroke-dasharray="2,2"/><path d="M 20 158 Q 80 158 130 130 T 150 90 T 170 50 Q 220 22 280 22" stroke="#0a7" stroke-width="2" fill="none"/><text x="60" y="50" font-size="11" fill="#0a7" font-weight="bold">σ(x) = 1/(1+e⁻ˣ)</text></svg> Проблема: vanishing gradient для |x| > 4 — навчання стає неможливим у глибоких мережах.'
          },
          {
            name: 'ReLU (Rectified Linear Unit)',
            def: '<strong>ReLU(x) = max(0, x)</strong>. Якщо x ≥ 0 — залишає, якщо x < 0 — відкидає у 0. Простий, швидкий, не страждає на vanishing gradient для додатних входів.',
            example: 'ReLU(3) = 3. ReLU(−5) = 0. ReLU(0) = 0.',
            note: '<svg viewBox="0 0 300 180" width="300" height="180" style="background:#fafafa;border:1px solid #ddd;display:block;margin:8px 0"><line x1="20" y1="160" x2="280" y2="160" stroke="#888" stroke-width="1"/><line x1="150" y1="20" x2="150" y2="170" stroke="#888" stroke-width="1"/><text x="285" y="164" font-size="10" fill="#888">x</text><text x="138" y="18" font-size="10" fill="#888">y</text><line x1="20" y1="160" x2="150" y2="160" stroke="#e44" stroke-width="2.5"/><line x1="150" y1="160" x2="280" y2="30" stroke="#e44" stroke-width="2.5"/><text x="60" y="50" font-size="11" fill="#e44" font-weight="bold">ReLU(x) = max(0, x)</text></svg> Стандарт у hidden layers сучасних мереж. "Dying ReLU": нейрон з негативним bias може замовкнути назавжди — варіант Leaky ReLU.'
          },
          {
            name: 'Tanh (гіперболічний тангенс)',
            def: '<strong>tanh(x) = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ)</strong>. Тисне у діапазон (−1, 1). Зцентрований навколо 0 (на відміну від sigmoid).',
            example: 'tanh(0) = 0. tanh(2) ≈ 0,96. tanh(−2) ≈ −0,96.',
            note: '<svg viewBox="0 0 300 180" width="300" height="180" style="background:#fafafa;border:1px solid #ddd;display:block;margin:8px 0"><line x1="20" y1="90" x2="280" y2="90" stroke="#888" stroke-width="1"/><line x1="150" y1="20" x2="150" y2="170" stroke="#888" stroke-width="1"/><text x="285" y="94" font-size="10" fill="#888">x</text><text x="138" y="18" font-size="10" fill="#888">y</text><text x="155" y="30" font-size="9" fill="#888">1</text><text x="155" y="160" font-size="9" fill="#888">−1</text><line x1="20" y1="30" x2="280" y2="30" stroke="#ddd" stroke-dasharray="2,2"/><line x1="20" y1="150" x2="280" y2="150" stroke="#ddd" stroke-dasharray="2,2"/><path d="M 20 148 Q 80 148 130 110 T 150 90 T 170 70 Q 220 32 280 32" stroke="#37c" stroke-width="2" fill="none"/><text x="60" y="50" font-size="11" fill="#37c" font-weight="bold">tanh(x)</text></svg> Кращий за sigmoid через зцентрованість, але має ту саму проблему vanishing gradient.'
          },
          {
            name: 'Softmax',
            def: 'Перетворює вектор оцінок у ймовірнісний розподіл (сума = 1). <strong>softmax(zᵢ) = eᶻⁱ / Σ eᶻᵏ</strong>. Використовується у вихідному шарі для багатокласової класифікації.',
            example: 'Логіти [2, 1, 0,1] → softmax ≈ [0,66, 0,24, 0,10]. Сума = 1, найбільша ймовірність — для 1-го класу.',
            note: 'У бінарній класифікації softmax з 2 виходами еквівалентний sigmoid з 1 виходом.'
          }
        ]
      },

      /* ===== 11. LOSS, BACKPROP, GRADIENT DESCENT ===== */
      {
        type: 'concepts',
        title: '11. Loss, Backpropagation, Gradient Descent',
        lead: 'Як модель ВЗАГАЛІ навчається. Це основа всього deep learning.',
        concepts: [
          {
            name: 'Loss function (функція втрат)',
            def: 'Числова міра, наскільки погано модель передбачила. Оптимізатор мінімізує її. Для регресії — MSE; для бінарної класифікації — binary cross-entropy; для багатокласової — categorical cross-entropy.',
            example: 'MSE = (1/n) Σ(y − ŷ)². Якщо реальне y=10, передбачили ŷ=8 → внесок (10−8)² = 4.',
            note: '<div class="formula-box"><strong>MSE</strong> = (1/n) Σ (yᵢ − ŷᵢ)²<br><strong>BCE</strong> = −(1/n) Σ [y·log(ŷ) + (1−y)·log(1−ŷ)]<br><strong>CCE</strong> = −Σ yᵢ · log(ŷᵢ)</div>'
          },
          {
            name: 'Gradient descent — спуск по градієнту',
            def: 'Алгоритм мінімізації loss: на кожному кроці зрушуємо ваги ПРОТИ напрямку градієнта. <strong>w_new = w_old − η · ∂L/∂w</strong>, де η — learning rate (швидкість навчання).',
            asciiInline:
              'Gradient descent: спускаємось до мінімуму loss\n' +
              '\n' +
              '  Loss                                            \n' +
              '   │                                              \n' +
              '   │  ●─ старт                                    \n' +
              '   │  │\\                                         \n' +
              '   │  │ ●                                         \n' +
              '   │  │  \\                                        \n' +
              '   │  │   ●                                       \n' +
              '   │  │    \\                                      \n' +
              '   │  │     ●─ ●                                  \n' +
              '   │  │           ●                               \n' +
              '   │  │            \\                              \n' +
              '   │  │             ●─── мінімум                  \n' +
              '   └─────────────────────────→ w                  \n' +
              '\n' +
              'Кожен крок: w ← w − η · gradient',
            note: 'Learning rate η критичний: малий → довге навчання; великий → "перестрибуємо" мінімум або розходимось. Варіанти: SGD, Adam (з momentum), RMSprop.'
          },
          {
            name: 'Backpropagation (зворотне поширення помилки)',
            def: 'Алгоритм обчислення градієнтів по ВСІХ вагах нейромережі. Працює через chain rule (правило ланцюга похідних): помилка від виходу "тече" назад через шари, на кожному кроці обчислюючи внесок ваги у помилку.',
            example: 'Forward: input → шар 1 → шар 2 → output → loss. Backward: ∂loss/∂вага_шар2 → ∂loss/∂вага_шар1 (через chain rule).',
            note: 'Без backprop deep learning неможливий. Введений Rumelhart, Hinton, Williams у 1986.'
          },
          {
            name: 'Train / Validation / Test split + Cross-Validation',
            def: 'Розбиваємо дані на 3 частини: <strong>Train</strong> (~70%) — для навчання моделі; <strong>Validation</strong> (~15%) — для підбору гіперпараметрів і вибору моделі; <strong>Test</strong> (~15%) — фінальна оцінка ОДИН раз.',
            asciiInline:
              'Train / Val / Test split:\n' +
              '\n' +
              '┌────────────────────────────────────┬──────────┬──────────┐\n' +
              '│              TRAIN                 │   VAL    │   TEST   │\n' +
              '│              ~70%                  │   ~15%   │   ~15%   │\n' +
              '└────────────────────────────────────┴──────────┴──────────┘\n' +
              '   ↑ навчання моделі                  ↑ підбір   ↑ фінальна\n' +
              '                                      гіперпарам. оцінка\n' +
              '\n' +
              'k-fold CV (k=5): дані → 5 однакових частин\n' +
              '┌─────┬─────┬─────┬─────┬─────┐\n' +
              '│ VAL │ trn │ trn │ trn │ trn │  ← fold 1\n' +
              '│ trn │ VAL │ trn │ trn │ trn │  ← fold 2\n' +
              '│ trn │ trn │ VAL │ trn │ trn │  ← fold 3\n' +
              '│ trn │ trn │ trn │ VAL │ trn │  ← fold 4\n' +
              '│ trn │ trn │ trn │ trn │ VAL │  ← fold 5\n' +
              '└─────┴─────┴─────┴─────┴─────┘\n' +
              'Підсумок — середнє val-метрик по 5 fold.',
            note: 'НІКОЛИ не торкайся test до самого кінця! Дивлячись test → підбираючи модель → стає val. Реальна якість буде нижче.'
          },
          {
            name: 'Bias-variance trade-off',
            def: 'Total error = Bias² + Variance + Noise. <strong>Bias</strong> — помилка від спрощення (underfitting). <strong>Variance</strong> — чутливість до коливань train (overfitting). Мета — знайти точку мінімуму їхньої суми.',
            asciiInline:
              'Bias-Variance trade-off (помилка vs складність моделі):\n' +
              '\n' +
              '  Error                                          \n' +
              '   │                                             \n' +
              '   │   \\                       ╱─── Variance      \n' +
              '   │    \\                    ╱                   \n' +
              '   │     \\                 ╱                     \n' +
              '   │      \\___          ╱                        \n' +
              '   │          \\___    ╱                          \n' +
              '   │              \\─•───── оптимум               \n' +
              '   │             ╱╱  \\___                        \n' +
              '   │           ╱╱        \\___                    \n' +
              '   │ Bias² ──╱                ─── Total error    \n' +
              '   │                                             \n' +
              '   └──────────────────────────────→ Складність\n' +
              '       Underfit ←──────────────→ Overfit'
          }
        ]
      },

      /* ===== 12. WORKED EXAMPLES — РЕАЛЬНИЙ РІВЕНЬ ЄФВВ ===== */
      {
        type: 'examples',
        title: '12. Розбір типових задач — рівень ЄФВВ ІТ 2024-2025',
        lead: 'Кожен приклад — реалістичний за форматом завдань ЄФВВ. Фокус на ТЕХНІКУ розв\'язання.',
        examples: [
          {
            title: 'Confusion matrix — обчислення метрик',
            prompt: 'Модель класифікувала 100 email: 70 spam (з них 60 правильно як spam, 10 хибно як not-spam) і 30 not-spam (з них 25 правильно, 5 хибно як spam). Знайти Precision, Recall, F1.',
            steps: [
              'Будуємо confusion matrix. Позитивний клас = spam.',
              'TP (правильно spam) = 60. FN (spam, але передбачили not-spam) = 10. FP (not-spam, але передбачили spam) = 5. TN (правильно not-spam) = 25.',
              'Precision = TP/(TP+FP) = 60/(60+5) = 60/65 ≈ 0,923.',
              'Recall = TP/(TP+FN) = 60/(60+10) = 60/70 ≈ 0,857.',
              'F1 = 2·P·R/(P+R) = 2·0,923·0,857/(0,923+0,857) ≈ 1,582/1,780 ≈ 0,889.'
            ],
            answer: '<strong>P ≈ 0,923, R ≈ 0,857, F1 ≈ 0,889</strong>',
            lesson: 'Шаблон: TP/TN/FP/FN → 3 формули. P для "точності позитивів", R для "охоплення позитивів", F1 — баланс.'
          },
          {
            title: 'k-NN — класифікація нової точки',
            prompt: 'Train data (2 класи A і B): A=(1,1), A=(2,1), A=(1,2), B=(5,5), B=(6,5), B=(5,6). Класифікувати нову точку x=(3,3) методом k-NN з k=3, метрика — евклідова.',
            steps: [
              'Обчислюємо відстані від (3,3) до кожної точки.',
              'до A(1,1): √((3−1)² + (3−1)²) = √8 ≈ 2,83.',
              'до A(2,1): √(1+4) = √5 ≈ 2,24.',
              'до A(1,2): √(4+1) = √5 ≈ 2,24.',
              'до B(5,5): √(4+4) = √8 ≈ 2,83.',
              'до B(6,5): √(9+4) = √13 ≈ 3,61.',
              'до B(5,6): √(4+9) = √13 ≈ 3,61.',
              'Відсортовано: A=2,24; A=2,24; A=2,83; B=2,83; B=3,61; B=3,61.',
              'k=3 найближчих: A, A, A. Голосування — клас A.'
            ],
            answer: '<strong>Клас A</strong>',
            lesson: 'Алгоритм: відстані → сортування → top-k → голосування. Завжди нормалізуй features перед k-NN!'
          },
          {
            title: 'Linear regression — обчислення прогнозу',
            prompt: 'Натренована модель y = 0,5·x + 2 (передбачає вартість поїздки в таксі за км). Скільки коштуватиме поїздка 8 км?',
            steps: [
              'Підставляємо x = 8 у формулу.',
              'y = 0,5·8 + 2 = 4 + 2 = 6.'
            ],
            answer: '<strong>6 (умовних одиниць)</strong>',
            lesson: 'Лінійна регресія — це просто пряма y=wx+b. На іспиті часто тестують саме цю інтуїцію.'
          },
          {
            title: 'Decision tree — обхід',
            prompt: 'Дерево: корінь "Вік > 30?" → так: "Дохід > 50К?" (так: ДАТИ; ні: ВІДМОВА); ні: "Кредитна історія" (гарна: ДАТИ; погана: ВІДМОВА). Заявник: 35 років, дохід 40К, історія гарна. Рішення?',
            steps: [
              'Корінь: 35 > 30? ТАК → правий підрозділ "Дохід > 50К?"',
              'Дохід: 40 > 50? НІ → ВІДМОВА.',
              'Кредитна історія до уваги не береться, бо ми вже у гілці "Вік > 30".'
            ],
            answer: '<strong>ВІДМОВА</strong>',
            lesson: 'Дерево обходимо ЗВЕРХУ-ВНИЗ, тільки ТУ гілку, що відповідає умові. Інші гілки не дивимось.'
          },
          {
            title: 'Overfitting — діагностика',
            prompt: 'Модель: train accuracy = 99%, validation accuracy = 65%. Що робити?',
            steps: [
              'Розрив train vs val величезний (34%) → класичний overfitting.',
              'Опції: 1) regularization (L2 / dropout), 2) more training data, 3) simpler model, 4) early stopping.',
              'НЕ роботи: збільшувати модель — посилить overfit ще більше.'
            ],
            answer: '<strong>Overfitting → regularization, more data, simpler model, early stopping</strong>',
            lesson: 'Сигнал overfit: train >> val. Сигнал underfit: train ≈ val, обидва низькі.'
          },
          {
            title: 'Softmax — обчислення',
            prompt: 'Логіти моделі: [3, 1, 0]. Обчислити ймовірності класів через softmax.',
            steps: [
              'eᶻⁱ для кожного: e³ ≈ 20,09; e¹ ≈ 2,72; e⁰ = 1.',
              'Сума = 20,09 + 2,72 + 1 = 23,81.',
              'softmax: 20,09/23,81 ≈ 0,844; 2,72/23,81 ≈ 0,114; 1/23,81 ≈ 0,042.'
            ],
            answer: '<strong>≈ [0,844, 0,114, 0,042]</strong> (сума = 1)',
            lesson: 'Шаблон softmax: експонента кожного → ділення на суму експонент. Завжди дає розподіл (≥0, сума=1).'
          },
          {
            title: 'Bayes vs frequency — інтуїція k-NN',
            prompt: 'У k-NN для бінарної класифікації з k=5 серед сусідів 4 належать класу A, 1 — класу B. Яка "ймовірність" класу A?',
            steps: [
              'k-NN не дає справжніх ймовірностей, але можна оцінити як частоту: 4/5 = 0,8.',
              'Передбачення — клас A (більшість).'
            ],
            answer: '<strong>≈0,8, передбачення — A</strong>',
            lesson: 'Голосування у k-NN: проста більшість. Зважена версія: ближчі сусіди мають більший голос.'
          }
        ]
      }
    ]
  };
})();
