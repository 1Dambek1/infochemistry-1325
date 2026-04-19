export type Lang = "en" | "ru";

export type Localized<T = string> = {
  en: T;
  ru: T;
};

export type OverviewStat = {
  label: Localized;
  value: string;
  note: Localized;
};

export type IntroCard = {
  title: Localized;
  body: Localized;
};

export type DescriptionSection = {
  id: string;
  tag: Localized;
  title: Localized;
  body: Localized;
  bullets: Localized<string[]>;
};

export type DiagramItem = {
  title: Localized;
  image: string;
  caption: Localized;
};

export type ConveyorPhase = {
  id: string;
  title: Localized;
  caption: Localized;
  tone: string;
};

export type ArchitectureStep = {
  id: string;
  phaseId: string;
  phase: Localized;
  eyebrow: string;
  title: Localized;
  teaser: Localized;
  purpose: Localized;
  inputs: Localized<string[]>;
  operations: Localized<string[]>;
  outputs: Localized<string[]>;
  whyThisFitsDataset: Localized<string[]>;
  tensorView: Localized;
  trainRole?: Localized;
  formula?: Localized;
  codeFocus?: Localized;
};

export type TrainingCard = {
  title: Localized;
  body: Localized;
};

const t = <T,>(en: T, ru: T): Localized<T> => ({ en, ru });

export const uiText = {
  heroKicker: t("Neural DOT Architecture Atlas", "Атлас архитектуры Neural DOT"),
  heroTitle: t(
    "Explore the full pipeline in two modes: read the architecture as a technical document or move through it as a conveyor from CSV rows to final submission.",
    "Изучайте весь пайплайн в двух режимах: как технический документ или как конвейер от строк CSV до финального submission."
  ),
  heroSummary: t(
    "The page is built around the real competition notebook: scenario reconstruction, chemistry fallback, component tokens, global recipe context, FiLM-conditioned Transformer encoding, multi-pooling, Mixture-of-Experts prediction, and OOF-based training control.",
    "Страница построена вокруг реального соревновательного ноутбука: восстановление сценария, fallback по химическим свойствам, токены компонентов, глобальный контекст рецепта, FiLM-модулированный Transformer, multi-pooling, Mixture-of-Experts и OOF-контроль обучения."
  ),
  heroFlow: t(
    [
      "CSV tables",
      "property recovery",
      "component tokens",
      "recipe encoder",
      "cross-validation",
      "submission.csv"
    ],
    [
      "CSV-таблицы",
      "восстановление свойств",
      "токены компонентов",
      "recipe encoder",
      "кросс-валидация",
      "submission.csv"
    ]
  ),
  languageLabel: t("Language", "Язык"),
  tabDescription: t("Text description", "Текстовое описание"),
  tabMap: t("Pipeline map", "Карта-конвейер"),
  descriptionTag: t("Description mode", "Режим описания"),
  descriptionTitle: t(
    "Read the architecture as a system designed specifically for this dataset",
    "Прочитайте архитектуру как систему, специально собранную под этот датасет"
  ),
  descriptionBody: t(
    "This mode explains not only what each block does, but also why it exists for sparse chemistry, variable-length recipes, and two coupled regression targets.",
    "Этот режим объясняет не только что делает каждый блок, но и зачем он нужен для разреженной химии, рецептов переменной длины и двух связанных регрессионных таргетов."
  ),
  mapTag: t("Map mode", "Режим карты"),
  mapTitle: t(
    "Move through the architecture like a conveyor",
    "Пройдите по архитектуре как по конвейеру"
  ),
  mapBody: t(
    "Select a stage to inspect incoming data, internal transformations, tensor shapes, training role, and the exact reason that stage matters for this competition.",
    "Выберите этап, чтобы увидеть входящие данные, внутренние преобразования, тензоры, роль в обучении и точную причину, почему этот этап важен именно для этой олимпиады."
  ),
  phaseLabel: t("Pipeline phases", "Фазы конвейера"),
  stepLabel: t("Stage navigator", "Навигатор этапов"),
  detailsPurpose: t("Purpose", "Зачем нужен этап"),
  detailsInputs: t("Inputs", "Что входит"),
  detailsOperations: t("Process", "Что происходит"),
  detailsOutputs: t("Outputs", "Что выходит"),
  detailsWhy: t("Why this fits the dataset", "Почему это подходит под датасет"),
  detailsTensor: t("Tensor / object view", "Вид тензора / объекта"),
  detailsTrainRole: t("Role in training", "Роль в обучении"),
  detailsFormula: t("Key formula / logic", "Ключевая формула / логика"),
  detailsCode: t("Notebook anchor", "Привязка к коду"),
  stageCounter: t("Stage", "Этап"),
  previous: t("Previous", "Назад"),
  next: t("Next", "Дальше"),
  diagramsTag: t("Reference diagrams", "Схемы"),
  diagramsTitle: t("Architecture drawings", "Чертежи архитектуры"),
  diagramsBody: t(
    "The first image is a system map. The second image is a strict arrow flow. Together they match the same pipeline shown in the interactive map.",
    "Первая картинка — системная карта. Вторая — строгий поток со стрелками. Вместе они описывают тот же пайплайн, что и интерактивная карта."
  ),
  trainingTag: t("Training stack", "Стек обучения"),
  trainingTitle: t("How the model is actually trained and delivered", "Как модель реально обучается и доводится до submission"),
  takeawaysTag: t("Takeaways", "Выводы"),
  takeawaysTitle: t("Why the whole stack matters", "Почему важен весь стек целиком")
};

export const overviewStats: OverviewStat[] = [
  {
    label: t("Validation budget", "Бюджет валидации"),
    value: "7 folds x 5 seeds",
    note: t(
      "The production setup averages 35 trained models before building the final answer.",
      "В боевой конфигурации усредняются 35 обученных моделей перед финальным ответом."
    )
  },
  {
    label: t("Recipe encoder width", "Ширина recipe encoder"),
    value: "D_MODEL = 320",
    note: t(
      "Every component branch is projected into one shared latent space before the Transformer.",
      "Все ветки компонента проецируются в общее латентное пространство до Transformer."
    )
  },
  {
    label: t("Interaction engine", "Ядро взаимодействий"),
    value: "6 layers / 10 heads",
    note: t(
      "Attention learns how ingredients influence each other inside one recipe.",
      "Attention учит, как ингредиенты влияют друг на друга внутри одного рецепта."
    )
  },
  {
    label: t("Prediction head", "Голова предсказания"),
    value: "5 experts",
    note: t(
      "A gating network mixes several regression experts instead of trusting one single head.",
      "Gating network смешивает несколько регрессионных экспертов вместо одной головы."
    )
  }
];

export const introCards: IntroCard[] = [
  {
    title: t("The object is a recipe, not a row", "Объект — это рецепт, а не строка"),
    body: t(
      "Each scenario is a variable-length set of components. The model must reconstruct the recipe first, then reason about it.",
      "Каждый сценарий — это набор компонентов переменной длины. Модель сначала должна восстановить рецепт, а потом уже рассуждать о нем."
    )
  },
  {
    title: t("Chemistry is sparse and incomplete", "Химия разреженная и неполная"),
    body: t(
      "Many component-property pairs are missing. Fallback recovery is not cosmetic preprocessing: it is a core architectural layer.",
      "Многие пары компонент-свойство отсутствуют. Fallback-восстановление — не косметический preprocessing, а центральный слой архитектуры."
    )
  },
  {
    title: t("Two targets, one shared recipe", "Два таргета, один общий рецепт"),
    body: t(
      "The network predicts viscosity change and oxidation response together, so it needs both shared representation and flexible output behavior.",
      "Сеть одновременно предсказывает изменение вязкости и окисление, поэтому ей нужны и общее представление рецепта, и гибкое поведение на выходе."
    )
  }
];

export const descriptionSections: DescriptionSection[] = [
  {
    id: "dataset-shape",
    tag: t("Dataset shape", "Форма данных"),
    title: t(
      "Why this cannot be solved as a plain flat table",
      "Почему это нельзя решать как обычную плоскую таблицу"
    ),
    body: t(
      "The mixture tables are component-level, but the target lives at scenario level. One scenario may contain many rows, and the number of rows changes from one recipe to another. That is why the solution has to reconstruct a set of components and then aggregate it.",
      "Таблицы смесей заданы на уровне компонентов, а таргет живет на уровне сценария. Один сценарий может занимать много строк, и их число меняется от рецепта к рецепту. Поэтому решение должно сначала восстановить набор компонентов, а потом агрегировать его."
    ),
    bullets: t(
      [
        "A scenario is a recipe with shared DOT conditions.",
        "Rows are ingredients, not independent samples.",
        "The same target must depend on interactions between ingredients.",
        "Order of rows is not chemically meaningful."
      ],
      [
        "Сценарий — это рецепт с общими DOT-условиями.",
        "Строки — это ингредиенты, а не независимые объекты.",
        "Один таргет должен зависеть от взаимодействий между ингредиентами.",
        "Порядок строк химически незначим."
      ]
    )
  },
  {
    id: "fallback",
    tag: t("Property recovery", "Восстановление свойств"),
    title: t(
      "The architecture begins with a hierarchy of chemistry recovery",
      "Архитектура начинается с иерархии восстановления химии"
    ),
    body: t(
      "The component property table is sparse. The notebook therefore recovers chemistry through a ladder: exact batch value, then typical batch, then component-level summary, then family-level summary, then a global default. The source of every recovered value is tracked and later becomes a feature.",
      "Таблица свойств компонентов разреженная. Поэтому ноутбук восстанавливает химию по лестнице: сначала exact batch, затем typical batch, затем summary по компоненту, затем summary по семейству, затем глобальный default. Источник каждого восстановленного значения сохраняется и потом сам становится признаком."
    ),
    bullets: t(
      [
        "Fallback keeps more chemistry alive than simple NaN filling.",
        "Source flags tell the network how much to trust each value.",
        "Rare component families still receive a chemically sensible estimate."
      ],
      [
        "Fallback сохраняет больше химии, чем простое заполнение NaN.",
        "Source-флаги говорят сети, насколько можно доверять каждому значению.",
        "Даже редкие семейства компонентов получают химически разумную оценку."
      ]
    )
  },
  {
    id: "dual-view",
    tag: t("Representation", "Представление"),
    title: t(
      "Every recipe is represented in two complementary ways",
      "Каждый рецепт представляется двумя взаимодополняющими способами"
    ),
    body: t(
      "The model keeps a local token view and a global recipe view. The token view describes each ingredient separately: dosage, family, batch, recovered chemistry, source flags, and optional molecular-like string features. The global view describes the whole scenario: test conditions, family balances, weighted chemistry aggregates, severity proxies, and structure signals.",
      "Модель держит одновременно локальный токеновый вид и глобальный вид рецепта. Токеновый вид описывает каждый ингредиент отдельно: дозировку, семейство, batch, восстановленную химию, source-флаги и опциональные molecular-like строковые признаки. Глобальный вид описывает весь сценарий: условия теста, баланс семейств, взвешенные химические агрегаты, severity-прокси и структурные признаки."
    ),
    bullets: t(
      [
        "Token view answers: what is this ingredient?",
        "Global view answers: what kind of recipe is this overall?",
        "The model needs both because local and global chemistry are different signals."
      ],
      [
        "Токеновый вид отвечает на вопрос: что это за ингредиент?",
        "Глобальный вид отвечает на вопрос: что это за рецепт в целом?",
        "Модели нужны оба вида, потому что локальная и глобальная химия — разные сигналы."
      ]
    )
  },
  {
    id: "conditioning",
    tag: t("Context injection", "Встраивание контекста"),
    title: t(
      "Recipe context is injected before interaction modeling",
      "Контекст рецепта встраивается до моделирования взаимодействий"
    ),
    body: t(
      "The global branch does not wait until the end. It is encoded first and then used through FiLM to modulate component tokens before the Transformer. In practice this means the meaning of one ingredient changes depending on recipe conditions, family balance, and overall chemistry.",
      "Глобальная ветка не ждет конца сети. Она кодируется отдельно и затем через FiLM модулирует токены компонентов до Transformer. На практике это означает, что смысл одного и того же ингредиента меняется в зависимости от условий рецепта, баланса семейств и общей химии."
    ),
    bullets: t(
      [
        "The same component can behave differently under different test regimes.",
        "FiLM gives the model a principled way to inject global context into local tokens.",
        "This is stronger than concatenating all global features only at the end."
      ],
      [
        "Один и тот же компонент может вести себя по-разному при разных режимах испытаний.",
        "FiLM дает модели принципиальный способ встраивать глобальный контекст в локальные токены.",
        "Это сильнее, чем просто приклеить все глобальные признаки в самом конце."
      ]
    )
  },
  {
    id: "prediction-logic",
    tag: t("Prediction logic", "Логика предсказания"),
    title: t(
      "The recipe embedding is read from several angles before prediction",
      "Recipe embedding считывается с нескольких углов перед предсказанием"
    ),
    body: t(
      "After the Transformer, the model uses several pooling strategies: mean pooling, max pooling, mass-weighted pooling, and attention pooling conditioned by the global branch. These are fused and then passed to a Mixture-of-Experts head. This lets the model keep both smooth recipe-level trends and extreme component-level effects.",
      "После Transformer модель использует несколько pooling-стратегий: mean pooling, max pooling, mass-weighted pooling и attention pooling, зависящий от глобальной ветки. Затем они объединяются и подаются в Mixture-of-Experts head. Так модель может удерживать и плавные общие тренды рецепта, и экстремальные эффекты отдельных компонентов."
    ),
    bullets: t(
      [
        "Mean pooling captures the recipe background.",
        "Max pooling catches dominant or extreme ingredient effects.",
        "Mass-weighted pooling respects dosage.",
        "Attention pooling learns what matters most for a given scenario."
      ],
      [
        "Mean pooling ловит общий фон рецепта.",
        "Max pooling ловит доминирующие или экстремальные эффекты ингредиентов.",
        "Mass-weighted pooling уважает дозировку.",
        "Attention pooling учится выбирать самое важное для данного сценария."
      ]
    )
  },
  {
    id: "training-delivery",
    tag: t("Training and delivery", "Обучение и выдача"),
    title: t(
      "A leaderboard solution is the whole conveyor, not one checkpoint",
      "Решение для лидерборда — это весь конвейер, а не один checkpoint"
    ),
    body: t(
      "The notebook trains many fold-seed models, collects out-of-fold predictions, computes validation metrics, optionally calibrates outputs, and only then writes submission.csv. The final quality depends on this controlled aggregation just as much as on the network itself.",
      "Ноутбук обучает много fold-seed моделей, собирает out-of-fold predictions, считает валидационные метрики, при необходимости калибрует выходы и только потом пишет submission.csv. Финальное качество зависит от этой управляемой агрегации не меньше, чем от самой сети."
    ),
    bullets: t(
      [
        "Cross-validation reduces split luck.",
        "OOF predictions enable controlled post-processing.",
        "Seed averaging stabilizes noisy neural training.",
        "The final CSV is a product of the full training conveyor."
      ],
      [
        "Кросс-валидация уменьшает удачу случайного сплита.",
        "OOF-предсказания позволяют делать контролируемый постпроцессинг.",
        "Усреднение по сидам стабилизирует шумное нейросетевое обучение.",
        "Финальный CSV — это продукт всего конвейера обучения."
      ]
    )
  }
];

export const diagrams: DiagramItem[] = [
  {
    title: t("Detailed architecture map", "Детальная карта архитектуры"),
    image: "/architecture_detailed.svg",
    caption: t(
      "A broad structural map of the pipeline: data sources, feature branches, FiLM conditioning, Transformer, pooling, experts, and post-processing.",
      "Широкая структурная карта пайплайна: источники данных, ветки признаков, FiLM-модуляция, Transformer, pooling, эксперты и постпроцессинг."
    )
  },
  {
    title: t("Arrow flow of the full conveyor", "Стрелочный поток всего конвейера"),
    image: "/architecture_flow_arrows.svg",
    caption: t(
      "A stricter flowchart showing how objects move from CSV tables to tensors, from tensors to fold models, and from fold models to submission.csv.",
      "Более строгая схема, показывающая, как объекты проходят путь от CSV-таблиц к тензорам, от тензоров к fold-моделям и от fold-моделей к submission.csv."
    )
  }
];

export const conveyorPhases: ConveyorPhase[] = [
  {
    id: "data",
    title: t("Raw data", "Сырые данные"),
    caption: t("CSV tables become scenario objects.", "CSV-таблицы превращаются в объекты сценариев."),
    tone: "var(--phase-data)"
  },
  {
    id: "recovery",
    title: t("Chemistry recovery", "Восстановление химии"),
    caption: t("Sparse properties are recovered and tagged by source.", "Разреженные свойства восстанавливаются и помечаются по источнику."),
    tone: "var(--phase-recovery)"
  },
  {
    id: "tokens",
    title: t("Component representation", "Представление компонента"),
    caption: t("Each ingredient becomes a token with chemistry and context.", "Каждый ингредиент становится токеном с химией и контекстом."),
    tone: "var(--phase-tokens)"
  },
  {
    id: "encoder",
    title: t("Recipe encoder", "Recipe encoder"),
    caption: t("Global context modulates the token sequence before attention.", "Глобальный контекст модулирует последовательность токенов до attention."),
    tone: "var(--phase-encoder)"
  },
  {
    id: "training",
    title: t("Optimization", "Оптимизация"),
    caption: t("Loss, scheduler, folds, and seeds train the network reliably.", "Loss, scheduler, fold-ы и сиды делают обучение устойчивым."),
    tone: "var(--phase-training)"
  },
  {
    id: "delivery",
    title: t("Submission", "Submission"),
    caption: t("OOF aggregation and test averaging produce the final CSV.", "OOF-агрегация и усреднение теста дают финальный CSV."),
    tone: "var(--phase-delivery)"
  }
];

export const architectureSteps: ArchitectureStep[] = [
  {
    id: "raw-csv",
    phaseId: "data",
    phase: t("Raw data", "Сырые данные"),
    eyebrow: "01",
    title: t("Load three linked tables", "Загрузить три связанные таблицы"),
    teaser: t(
      "The pipeline starts from mixture tables and a separate component-property table.",
      "Пайплайн стартует с таблиц смесей и отдельной таблицы свойств компонентов."
    ),
    purpose: t(
      "Reconstruct the original problem geometry: a scenario-level target built from component-level rows plus an external property dictionary.",
      "Восстановить исходную геометрию задачи: таргет на уровне сценария, собранный из строк компонентов и внешнего словаря свойств."
    ),
    inputs: t(
      ["mixtures_train.csv", "mixtures_test.csv", "component_properties.csv"],
      ["mixtures_train.csv", "mixtures_test.csv", "component_properties.csv"]
    ),
    operations: t(
      [
        "Read train and test mixture rows.",
        "Read the long-form component-property table.",
        "Identify scenario-level targets and component-level keys.",
        "Preserve raw identifiers such as component, batch, and family."
      ],
      [
        "Прочитать строки train и test смесей.",
        "Прочитать long-form таблицу свойств компонентов.",
        "Выделить scenario-level таргеты и component-level ключи.",
        "Сохранить сырые идентификаторы: component, batch и family."
      ]
    ),
    outputs: t(
      ["Raw dataframes", "Scenario ids", "Component keys", "Target columns"],
      ["Сырые датафреймы", "Scenario id", "Ключи компонентов", "Таргет-колонки"]
    ),
    whyThisFitsDataset: t(
      [
        "The competition data is relational rather than flat.",
        "A correct loader is required before any neural model can even see the true object."
      ],
      [
        "Соревновательные данные реляционные, а не плоские.",
        "Корректный загрузчик нужен еще до того, как нейросеть увидит настоящий объект."
      ]
    ),
    tensorView: t(
      "At this point the pipeline still works with dataframes, not tensors.",
      "На этом этапе пайплайн еще работает с датафреймами, а не с тензорами."
    ),
    codeFocus: t(
      "Notebook anchors: CSV loading and schema preparation.",
      "Привязка к коду: загрузка CSV и подготовка схемы."
    )
  },
  {
    id: "scenario-rebuild",
    phaseId: "data",
    phase: t("Raw data", "Сырые данные"),
    eyebrow: "02",
    title: t("Rebuild each scenario as one recipe object", "Собрать каждый сценарий в один объект рецепта"),
    teaser: t(
      "Rows with the same scenario_id are grouped into one variable-length recipe.",
      "Строки с одним scenario_id собираются в один рецепт переменной длины."
    ),
    purpose: t(
      "Turn independent CSV rows into the actual prediction object: one recipe with many components and one shared set of test conditions.",
      "Превратить независимые CSV-строки в настоящий объект предсказания: один рецепт со многими компонентами и общим набором условий испытания."
    ),
    inputs: t(
      ["Raw mixture rows", "scenario_id", "DOT condition columns"],
      ["Сырые строки смеси", "scenario_id", "DOT-условия"]
    ),
    operations: t(
      [
        "Group rows by scenario_id.",
        "Keep all component rows inside each scenario.",
        "Attach shared scenario-level conditions.",
        "Store component count and recipe length."
      ],
      [
        "Сгруппировать строки по scenario_id.",
        "Сохранить все строки компонентов внутри каждого сценария.",
        "Прикрепить общие scenario-level условия.",
        "Сохранить число компонентов и длину рецепта."
      ]
    ),
    outputs: t(
      ["Scenario objects", "Lists of component rows", "Scenario-level conditions"],
      ["Объекты сценария", "Списки строк компонентов", "Scenario-level условия"]
    ),
    whyThisFitsDataset: t(
      [
        "The recipe is the true object of regression.",
        "Variable length is now explicit and can be modeled with masks."
      ],
      [
        "Рецепт — это настоящий объект регрессии.",
        "Переменная длина теперь явная и может моделироваться через маски."
      ]
    ),
    tensorView: t(
      "A scenario is now a Python object containing N components plus one condition bundle.",
      "Сценарий теперь — это Python-объект с N компонентами и одним набором условий."
    )
  },
  {
    id: "fallback-ladder",
    phaseId: "recovery",
    phase: t("Chemistry recovery", "Восстановление химии"),
    eyebrow: "03",
    title: t("Recover sparse chemistry through a fallback ladder", "Восстановить разреженную химию через fallback-лестницу"),
    teaser: t(
      "Exact values are preferred, but missing properties are recovered from progressively broader chemistry context.",
      "Сначала берутся exact-значения, а пропуски восстанавливаются из все более широкого химического контекста."
    ),
    purpose: t(
      "Avoid losing component chemistry just because a batch is sparsely described.",
      "Не терять химию компонента только потому, что batch описан неполно."
    ),
    inputs: t(
      ["Component id", "Batch id", "Family id", "Property table"],
      ["Component id", "Batch id", "Family id", "Таблица свойств"]
    ),
    operations: t(
      [
        "Look for exact batch value.",
        "Fallback to typical batch.",
        "Fallback to component-level aggregate.",
        "Fallback to family-level aggregate.",
        "Fallback to global aggregate."
      ],
      [
        "Искать exact batch value.",
        "Откатиться к typical batch.",
        "Откатиться к component-level aggregate.",
        "Откатиться к family-level aggregate.",
        "Откатиться к global aggregate."
      ]
    ),
    outputs: t(
      ["Recovered numeric property vector", "Source labels per property"],
      ["Восстановленный числовой вектор свойств", "Source-метки по каждому свойству"]
    ),
    whyThisFitsDataset: t(
      [
        "The property table is sparse and heterogeneous.",
        "The network benefits from a chemically meaningful estimate instead of raw NaNs."
      ],
      [
        "Таблица свойств разреженная и неоднородная.",
        "Сети полезнее химически осмысленная оценка, чем сырые NaN."
      ]
    ),
    tensorView: t(
      "One component receives a dense property vector plus source metadata.",
      "Один компонент получает плотный вектор свойств плюс source-метаданные."
    ),
    formula: t(
      "exact -> typical -> component -> family -> global",
      "exact -> typical -> component -> family -> global"
    )
  },
  {
    id: "source-aware-matrix",
    phaseId: "recovery",
    phase: t("Chemistry recovery", "Восстановление химии"),
    eyebrow: "04",
    title: t("Track trust, coverage, and provenance", "Отслеживать доверие, покрытие и происхождение"),
    teaser: t(
      "Recovered chemistry is paired with masks and source-aware signals rather than treated as equally reliable everywhere.",
      "Восстановленная химия дополняется масками и source-aware сигналами, а не считается одинаково надежной везде."
    ),
    purpose: t(
      "Tell the model whether a property is exact, typical, inherited from family context, or globally imputed.",
      "Показать модели, является ли свойство exact, typical, унаследованным от family-контекста или глобально заполненным."
    ),
    inputs: t(
      ["Recovered property values", "Source labels", "Property availability counts"],
      ["Восстановленные значения свойств", "Source-метки", "Счетчики доступности свойств"]
    ),
    operations: t(
      [
        "Encode per-property source flags.",
        "Compute exact / typical / family / global fractions.",
        "Create quality features for each component and for the whole scenario."
      ],
      [
        "Закодировать source-флаги по каждому свойству.",
        "Посчитать доли exact / typical / family / global.",
        "Создать quality-признаки для каждого компонента и всего сценария."
      ]
    ),
    outputs: t(
      ["Source-aware property tensor", "Coverage features", "Confidence features"],
      ["Source-aware тензор свойств", "Признаки покрытия", "Признаки доверия"]
    ),
    whyThisFitsDataset: t(
      [
        "Recovered chemistry is useful only if the model knows how trustworthy it is.",
        "Source quality is itself informative on this dataset."
      ],
      [
        "Восстановленная химия полезна только если модель знает, насколько ей можно доверять.",
        "Качество источника само по себе информативно на этом датасете."
      ]
    ),
    tensorView: t(
      "Per component: property_values [P] + source_features [P or aggregated].",
      "Для компонента: property_values [P] + source_features [P или агрегаты]."
    )
  },
  {
    id: "component-token",
    phaseId: "tokens",
    phase: t("Component representation", "Представление компонента"),
    eyebrow: "05",
    title: t("Assemble one ingredient token", "Собрать один токен ингредиента"),
    teaser: t(
      "Each component becomes a rich token built from identity, dosage, chemistry, and scenario-local context.",
      "Каждый компонент становится богатым токеном, собранным из identity, дозировки, химии и локального контекста сценария."
    ),
    purpose: t(
      "Build the smallest meaningful unit that the Transformer will later process.",
      "Построить минимальную осмысленную единицу, которую потом обработает Transformer."
    ),
    inputs: t(
      ["Component id", "Family id", "Batch id", "Share features", "Recovered chemistry", "Source features"],
      ["Component id", "Family id", "Batch id", "Share-признаки", "Восстановленная химия", "Source-признаки"]
    ),
    operations: t(
      [
        "Encode raw dosage, normalized dosage, family-normalized dosage, and log dosage.",
        "Add component position and repeat features inside the scenario.",
        "Attach source-aware chemistry features.",
        "Include scenario-local context such as family counts and top-share flags."
      ],
      [
        "Закодировать сырую дозировку, нормированную дозировку, family-нормированную дозировку и log-дозировку.",
        "Добавить позиционные и repeat-признаки компонента внутри сценария.",
        "Прикрепить source-aware химические признаки.",
        "Добавить локальный контекст сценария: family counts и top-share флаги."
      ]
    ),
    outputs: t(
      ["Component numeric token features", "Component categorical ids"],
      ["Числовые признаки токена компонента", "Категориальные id компонента"]
    ),
    whyThisFitsDataset: t(
      [
        "Important chemistry lives both in dosage and in family-specific descriptors.",
        "The same ingredient matters differently depending on local recipe structure."
      ],
      [
        "Важная химия живет и в дозировке, и в family-specific дескрипторах.",
        "Один и тот же ингредиент по-разному важен в зависимости от локальной структуры рецепта."
      ]
    ),
    tensorView: t(
      "Before embedding, one component is a mixed object: categorical ids + numeric feature vector.",
      "До embedding один компонент — это смешанный объект: categorical id + числовой вектор."
    )
  },
  {
    id: "token-branches",
    phaseId: "tokens",
    phase: t("Component representation", "Представление компонента"),
    eyebrow: "06",
    title: t("Encode component identity and chemistry through several branches", "Закодировать identity и химию компонента через несколько веток"),
    teaser: t(
      "The token uses embeddings for ids, MLP projections for numeric chemistry, and optional char-CNN for molecular-like strings.",
      "Токен использует embedding для id, MLP-проекции для числовой химии и опциональный char-CNN для molecular-like строк."
    ),
    purpose: t(
      "Let different modalities describe the same component without forcing everything into one raw feature block.",
      "Позволить разным модальностям описывать один и тот же компонент, не сваливая все в один сырой блок признаков."
    ),
    inputs: t(
      ["Component / family / batch ids", "Numeric token features", "String sequence for char branch"],
      ["Component / family / batch id", "Числовые признаки токена", "Строковая последовательность для char-ветки"]
    ),
    operations: t(
      [
        "Component, family, and batch ids go through embedding layers.",
        "Numeric token features go through linear projection and normalization.",
        "Optional string-like sequence goes through char embeddings and 1D convolutions.",
        "All token branches are aligned to the shared model width."
      ],
      [
        "Component, family и batch id проходят через embedding-слои.",
        "Числовые признаки токена проходят через линейную проекцию и нормализацию.",
        "Опциональная строковая последовательность проходит через char embedding и 1D convolution.",
        "Все ветки приводятся к общей ширине модели."
      ]
    ),
    outputs: t(
      ["Aligned token branch vectors", "Auxiliary local embeddings"],
      ["Согласованные векторы веток токена", "Вспомогательные локальные embedding"]
    ),
    whyThisFitsDataset: t(
      [
        "The dataset contains both categorical identities and chemistry descriptors.",
        "A single raw vector would mix very different semantics too early."
      ],
      [
        "Датасет содержит и категориальные identity, и химические дескрипторы.",
        "Один сырой вектор слишком рано смешал бы очень разные смыслы."
      ]
    ),
    tensorView: t(
      "Each branch outputs a vector of width D_MODEL or a compatible partial width before fusion.",
      "Каждая ветка выдает вектор ширины D_MODEL или совместимой частичной ширины до fusion."
    )
  },
  {
    id: "global-features",
    phaseId: "tokens",
    phase: t("Component representation", "Представление компонента"),
    eyebrow: "07",
    title: t("Build a global recipe descriptor in parallel", "Параллельно собрать глобальный дескриптор рецепта"),
    teaser: t(
      "While tokens describe local ingredients, a separate branch summarizes the whole recipe and test regime.",
      "Пока токены описывают локальные ингредиенты, отдельная ветка суммирует весь рецепт и режим испытания."
    ),
    purpose: t(
      "Give the model a scenario-level summary of chemistry, structure, and experimental severity.",
      "Дать модели scenario-level сводку по химии, структуре и жесткости эксперимента."
    ),
    inputs: t(
      ["Scenario conditions", "Family shares", "Weighted chemistry aggregates", "Quality metrics", "Structure statistics"],
      ["Условия сценария", "Доли семейств", "Взвешенные химические агрегаты", "Метрики качества", "Структурные статистики"]
    ),
    operations: t(
      [
        "Compute family totals and diversity.",
        "Compute weighted means, ranges, and edge statistics for key chemistry groups.",
        "Build severity proxies from temperature, time, catalyst, and biofuel.",
        "Track structural signals such as entropy, top-share mass, and component count."
      ],
      [
        "Посчитать family totals и diversity.",
        "Посчитать weighted mean, range и edge-статистики для ключевых химических групп.",
        "Построить severity-прокси из температуры, времени, катализатора и биотоплива.",
        "Отследить структурные сигналы: entropy, mass top-share и число компонентов."
      ]
    ),
    outputs: t(
      ["Global recipe feature vector"],
      ["Глобальный вектор признаков рецепта"]
    ),
    whyThisFitsDataset: t(
      [
        "Recipe-level behavior depends on more than one ingredient at a time.",
        "The test conditions strongly change chemistry and must be visible globally."
      ],
      [
        "Поведение рецепта зависит не от одного ингредиента, а от всего состава.",
        "Условия испытания сильно меняют химию и должны быть видны глобально."
      ]
    ),
    tensorView: t(
      "One scenario becomes one dense global vector that later conditions the whole token sequence.",
      "Один сценарий превращается в один плотный global-вектор, который потом модулирует всю последовательность токенов."
    )
  },
  {
    id: "film-conditioning",
    phaseId: "encoder",
    phase: t("Recipe encoder", "Recipe encoder"),
    eyebrow: "08",
    title: t("Inject recipe context with FiLM before attention", "Встроить контекст рецепта через FiLM до attention"),
    teaser: t(
      "The global recipe vector modulates token features before tokens interact with each other.",
      "Глобальный вектор рецепта модулирует признаки токенов до того, как токены начнут взаимодействовать."
    ),
    purpose: t(
      "Make token meaning context-aware: the same component can matter differently in different recipes and test conditions.",
      "Сделать смысл токена зависимым от контекста: один и тот же компонент может по-разному влиять в разных рецептах и условиях."
    ),
    inputs: t(
      ["Fused component tokens", "Global recipe vector"],
      ["Слитые токены компонентов", "Глобальный вектор рецепта"]
    ),
    operations: t(
      [
        "Encode the global vector with an MLP.",
        "Project it into FiLM parameters gamma and beta.",
        "Modulate token sequence features before the Transformer."
      ],
      [
        "Закодировать global-вектор через MLP.",
        "Спроецировать его в FiLM-параметры gamma и beta.",
        "Промодулировать последовательность токенов до Transformer."
      ]
    ),
    outputs: t(
      ["Context-conditioned token sequence"],
      ["Контекстно-модулированная последовательность токенов"]
    ),
    whyThisFitsDataset: t(
      [
        "DOT conditions matter a lot and should affect local token interpretation.",
        "This is a principled bridge between local and global chemistry."
      ],
      [
        "DOT-условия очень важны и должны влиять на интерпретацию локальных токенов.",
        "Это принципиальный мост между локальной и глобальной химией."
      ]
    ),
    tensorView: t(
      "tokens [B, L, D] + global [B, G] -> FiLM(tokens) [B, L, D]",
      "tokens [B, L, D] + global [B, G] -> FiLM(tokens) [B, L, D]"
    ),
    formula: t(
      "token' = gamma(global) * token + beta(global)",
      "token' = gamma(global) * token + beta(global)"
    )
  },
  {
    id: "transformer",
    phaseId: "encoder",
    phase: t("Recipe encoder", "Recipe encoder"),
    eyebrow: "09",
    title: t("Model interactions with a Transformer over components", "Смоделировать взаимодействия через Transformer по компонентам"),
    teaser: t(
      "Attention treats the recipe as a variable-length set-like sequence with masks.",
      "Attention рассматривает рецепт как последовательность переменной длины с масками, близкую к множеству."
    ),
    purpose: t(
      "Learn interactions between ingredients after each token already carries chemistry and recipe context.",
      "Выучить взаимодействия между ингредиентами после того, как каждый токен уже несет химию и контекст рецепта."
    ),
    inputs: t(
      ["FiLM-conditioned token sequence", "Padding mask"],
      ["FiLM-модулированная последовательность токенов", "Padding mask"]
    ),
    operations: t(
      [
        "Apply multi-head self-attention over component tokens.",
        "Stack encoder blocks with residual connections and feed-forward layers.",
        "Respect variable recipe length through masks."
      ],
      [
        "Применить multi-head self-attention к токенам компонентов.",
        "Сложить encoder-блоки с residual-связями и feed-forward слоями.",
        "Учитывать переменную длину рецепта через маски."
      ]
    ),
    outputs: t(
      ["Contextualized token sequence"],
      ["Контекстуализированная последовательность токенов"]
    ),
    whyThisFitsDataset: t(
      [
        "Recipe quality is controlled by interactions, not by ingredients in isolation.",
        "Attention can learn pairwise and higher-order relations inside one scenario."
      ],
      [
        "Качество рецепта определяется взаимодействиями, а не отдельными ингредиентами поодиночке.",
        "Attention может выучивать попарные и более высокие связи внутри одного сценария."
      ]
    ),
    tensorView: t(
      "tokens [B, L, D] -> contextual tokens [B, L, D]",
      "tokens [B, L, D] -> contextual tokens [B, L, D]"
    ),
    codeFocus: t(
      "Notebook anchor: Transformer encoder stack inside NeuralDOTRegressor.",
      "Привязка к коду: стек Transformer encoder внутри NeuralDOTRegressor."
    )
  },
  {
    id: "multi-pooling",
    phaseId: "encoder",
    phase: t("Recipe encoder", "Recipe encoder"),
    eyebrow: "10",
    title: t("Read the recipe embedding through several pooling views", "Считать recipe embedding через несколько видов pooling"),
    teaser: t(
      "The model does not trust one pooling strategy. It reads the encoded recipe from several angles at once.",
      "Модель не доверяет одной стратегии pooling. Она считывает рецепт сразу с нескольких углов."
    ),
    purpose: t(
      "Keep both smooth global behavior and sharp dominant-component behavior before final regression.",
      "Сохранить и плавное глобальное поведение, и резкие эффекты доминирующих компонентов до финальной регрессии."
    ),
    inputs: t(
      ["Contextualized token sequence", "Global branch output", "Component shares"],
      ["Контекстуализированная последовательность токенов", "Выход global-ветки", "Доли компонентов"]
    ),
    operations: t(
      [
        "Compute mean pooling over valid tokens.",
        "Compute max pooling to keep extreme signals.",
        "Compute mass-weighted pooling using dosage.",
        "Compute attention pooling conditioned by the global branch.",
        "Concatenate all pooled views with the global vector."
      ],
      [
        "Посчитать mean pooling по валидным токенам.",
        "Посчитать max pooling для экстремальных сигналов.",
        "Посчитать mass-weighted pooling с учетом дозировки.",
        "Посчитать attention pooling, зависящий от global-ветки.",
        "Сконкатенировать все pooled-виды с global-вектором."
      ]
    ),
    outputs: t(
      ["Unified recipe embedding"],
      ["Единый recipe embedding"]
    ),
    whyThisFitsDataset: t(
      [
        "Some targets depend on broad recipe balance, others on a few extreme ingredients.",
        "Multiple pooling views reduce the chance of losing an important mode of behavior."
      ],
      [
        "Часть таргетов зависит от общего баланса рецепта, часть — от нескольких экстремальных ингредиентов.",
        "Несколько видов pooling уменьшают риск потерять важный режим поведения."
      ]
    ),
    tensorView: t(
      "mean [B, D], max [B, D], mass [B, D], attn [B, D], global [B, D] -> fusion [B, 5D]",
      "mean [B, D], max [B, D], mass [B, D], attn [B, D], global [B, D] -> fusion [B, 5D]"
    )
  },
  {
    id: "moe-head",
    phaseId: "encoder",
    phase: t("Recipe encoder", "Recipe encoder"),
    eyebrow: "11",
    title: t("Predict with a gated Mixture-of-Experts head", "Предсказать через gated Mixture-of-Experts"),
    teaser: t(
      "Several experts see the same fused recipe embedding, and a gate decides how to mix them.",
      "Несколько экспертов видят один и тот же fused recipe embedding, а gate решает, как их смешать."
    ),
    purpose: t(
      "Handle different chemical regimes without forcing one regression head to explain everything.",
      "Обрабатывать разные химические режимы, не заставляя одну голову объяснять все случаи сразу."
    ),
    inputs: t(
      ["Fused recipe embedding"],
      ["Fused recipe embedding"]
    ),
    operations: t(
      [
        "Run the fused vector through several expert MLPs.",
        "Run the same fused vector through a gating network.",
        "Mix expert outputs into final two-target predictions."
      ],
      [
        "Пропустить fused-вектор через несколько expert MLP.",
        "Пропустить тот же fused-вектор через gating network.",
        "Смешать выходы экспертов в финальные предсказания двух таргетов."
      ]
    ),
    outputs: t(
      ["Model-space prediction for 2 targets"],
      ["Model-space предсказание для 2 таргетов"]
    ),
    whyThisFitsDataset: t(
      [
        "Different recipe families can follow different response regimes.",
        "Experts provide flexibility while the gate preserves one shared backbone."
      ],
      [
        "Разные типы рецептов могут подчиняться разным режимам отклика.",
        "Эксперты дают гибкость, а gate сохраняет общий backbone."
      ]
    ),
    tensorView: t(
      "fusion [B, 5D] -> experts [B, E, 2] + gate [B, E] -> pred [B, 2]",
      "fusion [B, 5D] -> experts [B, E, 2] + gate [B, E] -> pred [B, 2]"
    )
  },
  {
    id: "loss",
    phaseId: "training",
    phase: t("Optimization", "Оптимизация"),
    eyebrow: "12",
    title: t("Optimize with a scale-aware multi-target loss", "Оптимизировать scale-aware multi-target loss"),
    teaser: t(
      "The model does not use plain raw-value MSE. It normalizes errors and combines MSE with a gentler robust term.",
      "Модель не использует простой MSE по raw-значениям. Она нормализует ошибки и объединяет MSE с более мягким robust-термом."
    ),
    purpose: t(
      "Balance two targets with different scales and volatility while keeping gradients stable.",
      "Сбалансировать два таргета с разными масштабами и волатильностью, сохранив стабильные градиенты."
    ),
    inputs: t(
      ["Predictions", "Transformed targets", "Target scales", "Learned log_vars"],
      ["Предсказания", "Преобразованные таргеты", "Масштабы таргетов", "Learned log_vars"]
    ),
    operations: t(
      [
        "Normalize per-target errors.",
        "Compute MSE and SmoothL1 terms.",
        "Balance targets through learned log_vars.",
        "Return one scalar loss."
      ],
      [
        "Нормализовать ошибки по каждому таргету.",
        "Посчитать MSE и SmoothL1 термы.",
        "Сбалансировать таргеты через learned log_vars.",
        "Вернуть один скалярный loss."
      ]
    ),
    outputs: t(
      ["Scalar optimization objective"],
      ["Скалярная цель оптимизации"]
    ),
    whyThisFitsDataset: t(
      [
        "The targets live on different numerical scales.",
        "One target is heavier-tailed and benefits from a softer term."
      ],
      [
        "Таргеты живут в разных численных шкалах.",
        "Один таргет более тяжелохвостый и выигрывает от более мягкого терма."
      ]
    ),
    tensorView: t(
      "pred [B, 2], target [B, 2], scales [2] -> scalar loss",
      "pred [B, 2], target [B, 2], scales [2] -> scalar loss"
    ),
    trainRole: t(
      "This loss is applied inside every epoch of every fold and every seed.",
      "Этот loss применяется внутри каждой эпохи каждого fold-а и каждого seed-а."
    ),
    formula: t(
      "Loss = mean(softmax(-log_vars) * (normalized_MSE + 0.20 * SmoothL1)) + regularization(log_vars)",
      "Loss = mean(softmax(-log_vars) * (normalized_MSE + 0.20 * SmoothL1)) + regularization(log_vars)"
    )
  },
  {
    id: "fold-training",
    phaseId: "training",
    phase: t("Optimization", "Оптимизация"),
    eyebrow: "13",
    title: t("Train fold by fold with scheduler, AMP, and early stopping", "Обучать по fold-ам с scheduler, AMP и early stopping"),
    teaser: t(
      "The notebook trains mini-batches with AdamW, cosine warm restarts, gradient clipping, and validation-driven checkpoint selection.",
      "Ноутбук обучает mini-batch-ами с AdamW, cosine warm restarts, gradient clipping и выбором checkpoint по validation."
    ),
    purpose: t(
      "Turn the architecture into a stable training process rather than a one-off experiment.",
      "Превратить архитектуру в стабильный training process, а не в одноразовый эксперимент."
    ),
    inputs: t(
      ["Train DataLoader", "Validation DataLoader", "Model", "Loss function"],
      ["Train DataLoader", "Validation DataLoader", "Модель", "Loss function"]
    ),
    operations: t(
      [
        "Optimize with AdamW.",
        "Use cosine scheduler with restarts.",
        "Train with mixed precision on CUDA.",
        "Clip gradients and monitor validation NRMSE.",
        "Save the best checkpoint for the fold."
      ],
      [
        "Оптимизировать через AdamW.",
        "Использовать cosine scheduler с рестартами.",
        "Обучать в mixed precision на CUDA.",
        "Клипать градиенты и мониторить validation NRMSE.",
        "Сохранять лучший checkpoint fold-а."
      ]
    ),
    outputs: t(
      ["Best fold checkpoint", "Validation predictions", "Test predictions"],
      ["Лучший checkpoint fold-а", "Validation-предсказания", "Test-предсказания"]
    ),
    whyThisFitsDataset: t(
      [
        "The network is expressive enough to overfit without careful training control.",
        "The dataset is small enough that early stopping matters a lot."
      ],
      [
        "Сеть достаточно выразительна, чтобы переобучаться без аккуратного контроля обучения.",
        "Датасет достаточно маленький, чтобы early stopping был очень важен."
      ]
    ),
    tensorView: t(
      "Mini-batch tensors are streamed through the model; outputs are fold-level validation and test predictions.",
      "Mini-batch тензоры проходят через модель; на выходе получаются fold-level validation и test predictions."
    ),
    trainRole: t(
      "This stage repeats for every seed and every fold of cross-validation.",
      "Этот этап повторяется для каждого seed-а и каждого fold-а кросс-валидации."
    )
  },
  {
    id: "oof-submission",
    phaseId: "delivery",
    phase: t("Submission", "Submission"),
    eyebrow: "14",
    title: t("Aggregate OOF, average seeds, and write submission.csv", "Агрегировать OOF, усреднить сиды и записать submission.csv"),
    teaser: t(
      "The final answer is not one model output. It is an averaged and controlled result of many fold-seed runs.",
      "Финальный ответ — это не выход одной модели. Это усредненный и контролируемый результат многих fold-seed запусков."
    ),
    purpose: t(
      "Convert many noisy neural predictions into one stable competition submission.",
      "Преобразовать множество шумных нейросетевых предсказаний в один стабильный competition submission."
    ),
    inputs: t(
      ["Fold metrics", "OOF predictions", "Fold-level test predictions", "Target ranges"],
      ["Fold metrics", "OOF-предсказания", "Fold-level test-предсказания", "Диапазоны таргетов"]
    ),
    operations: t(
      [
        "Collect OOF predictions over all folds.",
        "Average test predictions over folds and seeds.",
        "Optionally fit linear calibration on OOF.",
        "Optionally clip predictions to train ranges.",
        "Validate scenario_id coverage and save predictions.csv."
      ],
      [
        "Собрать OOF-предсказания по всем fold-ам.",
        "Усреднить test-предсказания по fold-ам и seed-ам.",
        "При необходимости обучить linear calibration на OOF.",
        "При необходимости clip-нуть предсказания к train-диапазонам.",
        "Проверить покрытие scenario_id и сохранить predictions.csv."
      ]
    ),
    outputs: t(
      ["OOF metrics", "Final submission file"],
      ["OOF-метрики", "Финальный submission-файл"]
    ),
    whyThisFitsDataset: t(
      [
        "On a small noisy dataset, the ensemble pipeline often matters as much as the raw neural architecture.",
        "OOF predictions make controlled post-processing possible."
      ],
      [
        "На маленьком шумном датасете ансамблевый пайплайн часто важен не меньше, чем сырая нейросетевая архитектура.",
        "OOF-предсказания делают возможным управляемый постпроцессинг."
      ]
    ),
    tensorView: t(
      "Model outputs become dataframes again: OOF tables, averaged test table, final predictions.csv.",
      "Выходы модели снова превращаются в датафреймы: OOF-таблицы, усредненная test-таблица, финальный predictions.csv."
    ),
    trainRole: t(
      "This is where training is finally turned into a leaderboard file.",
      "Именно здесь обучение превращается в файл для лидерборда."
    )
  }
];

export const trainingCards: TrainingCard[] = [
  {
    title: t("Target transform", "Преобразование таргета"),
    body: t(
      "The notebook uses a stable target transform so that large values do not dominate the loss too early.",
      "Ноутбук использует устойчивое преобразование таргета, чтобы большие значения не доминировали в loss слишком рано."
    )
  },
  {
    title: t("Optimization stack", "Стек оптимизации"),
    body: t(
      "AdamW, cosine schedule, AMP, GradScaler, and gradient clipping make the large architecture trainable on GPU.",
      "AdamW, cosine schedule, AMP, GradScaler и gradient clipping делают большую архитектуру обучаемой на GPU."
    )
  },
  {
    title: t("Cross-validation", "Кросс-валидация"),
    body: t(
      "Fold training is used both for more honest validation and for stronger final ensembles.",
      "Обучение по fold-ам нужно и для более честной валидации, и для более сильных финальных ансамблей."
    )
  },
  {
    title: t("OOF post-processing", "OOF-постпроцессинг"),
    body: t(
      "Out-of-fold predictions allow safe calibration and other controlled post-processing steps before creating the final CSV.",
      "Out-of-fold предсказания позволяют безопасно делать калибровку и другие контролируемые шаги постпроцессинга до финального CSV."
    )
  }
];

export const takeaways = t(
  [
    "The architecture is hybrid by design: data recovery, feature engineering, sequence modeling, and ensemble control all matter.",
    "Fallback is a core architectural choice because the chemistry table is sparse.",
    "FiLM is the bridge between recipe-level context and ingredient-level meaning.",
    "The final score comes from the whole conveyor, not from one layer or one checkpoint."
  ],
  [
    "Архитектура изначально гибридная: важны и восстановление данных, и feature engineering, и sequence-моделирование, и ансамблевый контроль.",
    "Fallback — это центральный архитектурный выбор, потому что таблица химии разреженная.",
    "FiLM — это мост между контекстом рецепта и смыслом отдельного ингредиента.",
    "Финальный скор рождается из всего конвейера, а не из одного слоя или одного checkpoint."
  ]
);
