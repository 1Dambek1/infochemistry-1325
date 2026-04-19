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
    "A research-grade visual map of the full infochemistry pipeline: from sparse lubricant recipes to two DOT regression targets.",
    "Исследовательская визуальная карта полного инфохимического пайплайна: от разреженных рецептур масел до двух DOT-таргетов."
  ),
  heroSummary: t(
    "The page explains the competition notebook as a working system: chemistry recovery, component tokens, global recipe context, FiLM, Transformer blocks, multi-pooling, MoE prediction, cross-validation, OOF aggregation, and final submission.",
    "Страница объясняет соревновательный ноутбук как работающую систему: восстановление химии, токены компонентов, глобальный контекст рецепта, FiLM, Transformer-блоки, multi-pooling, MoE-предсказание, кросс-валидация, OOF-агрегация и финальный submission."
  ),
  heroFlow: t(
    ["CSV tables", "chemistry recovery", "tokens", "Transformer", "OOF", "submission.csv"],
    ["CSV-таблицы", "восстановление химии", "токены", "Transformer", "OOF", "submission.csv"]
  ),
  languageLabel: t("Language", "Язык"),
  tabDescription: t("Text description", "Текстовое описание"),
  tabMap: t("Pipeline map", "Карта-конвейер"),
  descriptionTag: t("Description mode", "Режим описания"),
  descriptionTitle: t("Why the architecture is shaped this way", "Почему архитектура устроена именно так"),
  descriptionBody: t(
    "This mode reads the system as a technical explanation: what the data is, why recipes are sets, how chemistry is recovered, and how the neural model turns the recipe into two predictions.",
    "Этот режим читает систему как техническое объяснение: что такое данные, почему рецепт является множеством, как восстанавливается химия и как нейросеть превращает рецепт в два предсказания."
  ),
  mapTag: t("Animated conveyor", "Анимированный конвейер"),
  mapTitle: t("Run the data through the pipeline", "Запустите данные по пайплайну"),
  mapBody: t(
    "Press Start and watch the active stage move from raw CSV rows to recovered chemistry, token encoding, recipe attention, training, and final submission.",
    "Нажмите Start и смотрите, как активный этап движется от сырых CSV-строк к восстановленной химии, токенизации, attention по рецепту, обучению и финальному submission."
  ),
  phaseLabel: t("Pipeline phases", "Фазы пайплайна"),
  stepLabel: t("Stage navigator", "Навигатор этапов"),
  detailsPurpose: t("Purpose", "Зачем нужен этап"),
  detailsInputs: t("Inputs", "Что входит"),
  detailsOperations: t("Process", "Что происходит"),
  detailsOutputs: t("Outputs", "Что выходит"),
  detailsWhy: t("Why it fits the dataset", "Почему подходит под датасет"),
  detailsTensor: t("Tensor / object view", "Вид тензора / объекта"),
  detailsTrainRole: t("Training role", "Роль в обучении"),
  detailsFormula: t("Key formula / logic", "Ключевая формула / логика"),
  detailsCode: t("Notebook anchor", "Привязка к коду"),
  stageCounter: t("Stage", "Этап"),
  previous: t("Previous", "Назад"),
  next: t("Next", "Дальше"),
  diagramsTag: t("Reference diagrams", "Справочные схемы"),
  diagramsTitle: t("Static architecture drawings", "Статические чертежи архитектуры"),
  diagramsBody: t(
    "These diagrams are useful for reports and slides. The interactive tabs below turn the same logic into a navigable model map.",
    "Эти схемы удобно использовать в отчете и презентации. Интерактивные вкладки ниже превращают ту же логику в навигационную карту модели."
  ),
  trainingTag: t("Training stack", "Стек обучения"),
  trainingTitle: t("How the model is trained and delivered", "Как модель обучается и доводится до submission"),
  takeawaysTag: t("Takeaways", "Выводы"),
  takeawaysTitle: t("Why this is an infochemistry architecture", "Почему это именно инфохимическая архитектура")
};

export const overviewStats: OverviewStat[] = [
  {
    label: t("Recipe object", "Объект модели"),
    value: "scenario_id",
    note: t("One sample is a variable-length recipe, not one CSV row.", "Один объект — рецепт переменной длины, а не одна строка CSV.")
  },
  {
    label: t("Property recovery", "Восстановление свойств"),
    value: "5-level fallback",
    note: t("exact, typical, component, family, global.", "exact, typical, component, family, global.")
  },
  {
    label: t("Interaction block", "Блок взаимодействий"),
    value: "Transformer Nx",
    note: t("Attention models relationships between ingredients.", "Attention моделирует связи между ингредиентами.")
  },
  {
    label: t("Final head", "Финальная голова"),
    value: "MoE x 2 targets",
    note: t("Several experts predict KV and oxidation together.", "Несколько экспертов вместе предсказывают KV и oxidation.")
  }
];

export const introCards: IntroCard[] = [
  {
    title: t("The data is relational", "Данные реляционные"),
    body: t(
      "The target is attached to a scenario, but the rows describe ingredients. The architecture first restores the scenario as a full recipe.",
      "Таргет привязан к сценарию, а строки описывают ингредиенты. Архитектура сначала восстанавливает сценарий как полный рецепт."
    )
  },
  {
    title: t("Chemistry is incomplete", "Химия неполная"),
    body: t(
      "The model must use sparse properties without pretending that every recovered value is equally reliable.",
      "Модель должна использовать разреженные свойства, не притворяясь, что каждое восстановленное значение одинаково надежно."
    )
  },
  {
    title: t("The model is hybrid", "Модель гибридная"),
    body: t(
      "Quality comes from the whole stack: features, fallback logic, neural encoding, CV, ensemble, and post-processing.",
      "Качество дает весь стек: признаки, fallback-логика, нейронное кодирование, CV, ансамбль и постпроцессинг."
    )
  }
];

export const descriptionSections: DescriptionSection[] = [
  {
    id: "problem",
    tag: t("Problem geometry", "Геометрия задачи"),
    title: t("A recipe is a set of components", "Рецепт — это множество компонентов"),
    body: t(
      "The model cannot treat mixture rows as independent samples. It must group them by scenario_id and encode the whole recipe at once.",
      "Модель не может считать строки смеси независимыми объектами. Она должна сгруппировать их по scenario_id и кодировать весь рецепт целиком."
    ),
    bullets: t(
      ["Variable number of ingredients.", "Shared DOT conditions per scenario.", "Two continuous targets per recipe."],
      ["Переменное число ингредиентов.", "Общие DOT-условия для сценария.", "Два непрерывных таргета на рецепт."]
    )
  },
  {
    id: "sparse",
    tag: t("Sparse chemistry", "Разреженная химия"),
    title: t("Fallback is part of the model design", "Fallback — часть дизайна модели"),
    body: t(
      "The property table is incomplete. The pipeline recovers missing values through progressively broader chemical context and tracks the source.",
      "Таблица свойств неполная. Пайплайн восстанавливает пропуски через все более широкий химический контекст и отслеживает источник."
    ),
    bullets: t(
      ["The value itself is used.", "The source of the value is also used.", "Coverage becomes an informative feature."],
      ["Используется само значение.", "Источник значения тоже используется.", "Покрытие становится информативным признаком."]
    )
  },
  {
    id: "tokens",
    tag: t("Representation", "Представление"),
    title: t("Local tokens plus global recipe context", "Локальные токены плюс глобальный контекст"),
    body: t(
      "Each component becomes a token, while the whole recipe is summarized into global features. FiLM connects both worlds before attention.",
      "Каждый компонент становится токеном, а весь рецепт суммируется в global-признаки. FiLM соединяет оба мира до attention."
    ),
    bullets: t(
      ["Token view: ingredient identity and properties.", "Global view: recipe balance and test severity.", "FiLM injects global context into tokens."],
      ["Токеновый вид: identity и свойства ингредиента.", "Глобальный вид: баланс рецепта и жесткость теста.", "FiLM встраивает глобальный контекст в токены."]
    )
  },
  {
    id: "attention",
    tag: t("Neural core", "Нейронное ядро"),
    title: t("Transformer learns ingredient interactions", "Transformer учит взаимодействия ингредиентов"),
    body: t(
      "After token fusion, Multi-Head Attention lets every ingredient look at every other ingredient in the same recipe.",
      "После token fusion Multi-Head Attention позволяет каждому ингредиенту смотреть на все остальные ингредиенты в том же рецепте."
    ),
    bullets: t(
      ["Attention is permutation-friendly for recipes.", "Feed-forward layers refine token states.", "Add & Norm stabilizes deep blocks."],
      ["Attention хорошо подходит для рецептов как множеств.", "Feed-forward слои уточняют состояния токенов.", "Add & Norm стабилизирует глубокие блоки."]
    )
  },
  {
    id: "output",
    tag: t("Prediction", "Предсказание"),
    title: t("Several pooling views feed a Mixture-of-Experts head", "Несколько pooling-видов идут в Mixture-of-Experts"),
    body: t(
      "Mean, max, mass-weighted, and attention pooling preserve different physical views of the same recipe before two-target prediction.",
      "Mean, max, mass-weighted и attention pooling сохраняют разные физические взгляды на один рецепт перед предсказанием двух таргетов."
    ),
    bullets: t(
      ["Mean captures background.", "Max catches extreme components.", "Mass-weighted pooling respects dosage.", "MoE handles different chemical regimes."],
      ["Mean ловит общий фон.", "Max ловит экстремальные компоненты.", "Mass-weighted pooling учитывает дозировку.", "MoE обрабатывает разные химические режимы."]
    )
  },
  {
    id: "training",
    tag: t("Training", "Обучение"),
    title: t("The final score depends on the training conveyor", "Финальный скор зависит от конвейера обучения"),
    body: t(
      "The network is trained fold by fold, across seeds, with OOF predictions and final averaging. This is why the solution is more than one checkpoint.",
      "Сеть обучается по fold-ам и сидам, с OOF-предсказаниями и финальным усреднением. Поэтому решение — это больше, чем один checkpoint."
    ),
    bullets: t(
      ["KFold controls split variance.", "Seed averaging stabilizes neural noise.", "OOF enables safe calibration checks."],
      ["KFold контролирует дисперсию сплитов.", "Усреднение по сидам стабилизирует нейронный шум.", "OOF позволяет безопасно проверять калибровку."]
    )
  }
];

export const diagrams: DiagramItem[] = [
  {
    title: t("Detailed architecture map", "Детальная карта архитектуры"),
    image: "/architecture_detailed.svg",
    caption: t("A broad map of the complete model and training pipeline.", "Широкая карта полной модели и обучающего пайплайна.")
  },
  {
    title: t("Arrow flow", "Поток со стрелками"),
    image: "/architecture_flow_arrows.svg",
    caption: t("A strict flow from CSV tables to final predictions.", "Строгий поток от CSV-таблиц до финальных предсказаний.")
  }
];

export const conveyorPhases: ConveyorPhase[] = [
  { id: "data", title: t("Raw data", "Сырые данные"), caption: t("Tables become scenarios.", "Таблицы становятся сценариями."), tone: "var(--phase-data)" },
  { id: "recovery", title: t("Chemistry recovery", "Восстановление химии"), caption: t("Sparse properties are recovered.", "Разреженные свойства восстанавливаются."), tone: "var(--phase-recovery)" },
  { id: "tokens", title: t("Tokens and context", "Токены и контекст"), caption: t("Components become neural tokens.", "Компоненты становятся нейронными токенами."), tone: "var(--phase-tokens)" },
  { id: "encoder", title: t("Recipe encoder", "Recipe encoder"), caption: t("Attention models interactions.", "Attention моделирует взаимодействия."), tone: "var(--phase-encoder)" },
  { id: "training", title: t("Training", "Обучение"), caption: t("Loss and folds train the network.", "Loss и fold-ы обучают сеть."), tone: "var(--phase-training)" },
  { id: "delivery", title: t("Submission", "Submission"), caption: t("OOF and averaging build the final CSV.", "OOF и усреднение создают финальный CSV."), tone: "var(--phase-delivery)" }
];

const step = (
  id: string,
  phaseId: string,
  eyebrow: string,
  titleEn: string,
  titleRu: string,
  teaserEn: string,
  teaserRu: string,
  purposeEn: string,
  purposeRu: string,
  inputsEn: string[],
  inputsRu: string[],
  operationsEn: string[],
  operationsRu: string[],
  outputsEn: string[],
  outputsRu: string[],
  whyEn: string[],
  whyRu: string[],
  tensorEn: string,
  tensorRu: string,
  formula?: string,
  trainRoleEn?: string,
  trainRoleRu?: string
): ArchitectureStep => {
  const phase = conveyorPhases.find((item) => item.id === phaseId) ?? conveyorPhases[0];

  return {
    id,
    phaseId,
    phase: phase.title,
    eyebrow,
    title: t(titleEn, titleRu),
    teaser: t(teaserEn, teaserRu),
    purpose: t(purposeEn, purposeRu),
    inputs: t(inputsEn, inputsRu),
    operations: t(operationsEn, operationsRu),
    outputs: t(outputsEn, outputsRu),
    whyThisFitsDataset: t(whyEn, whyRu),
    tensorView: t(tensorEn, tensorRu),
    formula: formula ? t(formula, formula) : undefined,
    trainRole: trainRoleEn && trainRoleRu ? t(trainRoleEn, trainRoleRu) : undefined
  };
};

export const architectureSteps: ArchitectureStep[] = [
  step(
    "raw-csv",
    "data",
    "01",
    "Load linked CSV tables",
    "Загрузить связанные CSV-таблицы",
    "The pipeline starts from train/test mixtures and component properties.",
    "Пайплайн начинается с train/test смесей и таблицы свойств компонентов.",
    "Recover the relational structure of the task before modeling.",
    "Восстановить реляционную структуру задачи до моделирования.",
    ["mixtures_train.csv", "mixtures_test.csv", "component_properties.csv"],
    ["mixtures_train.csv", "mixtures_test.csv", "component_properties.csv"],
    ["Read mixture rows.", "Read long-form properties.", "Identify scenario targets."],
    ["Прочитать строки смесей.", "Прочитать long-form свойства.", "Выделить таргеты сценария."],
    ["Raw dataframes", "scenario_id keys"],
    ["Сырые датафреймы", "scenario_id ключи"],
    ["The object is relational.", "Properties live outside the mixture table."],
    ["Объект реляционный.", "Свойства живут отдельно от таблицы смесей."],
    "dataframes -> scenario/component records",
    "dataframes -> записи сценариев и компонентов"
  ),
  step(
    "scenario-rebuild",
    "data",
    "02",
    "Group rows into recipe scenarios",
    "Собрать строки в сценарии-рецепты",
    "Rows with the same scenario_id become one variable-length recipe.",
    "Строки с одним scenario_id становятся рецептом переменной длины.",
    "Build the real sample used for regression.",
    "Построить настоящий объект для регрессии.",
    ["Mixture rows", "scenario_id", "DOT conditions"],
    ["Строки смеси", "scenario_id", "DOT-условия"],
    ["Group by scenario.", "Attach shared conditions.", "Preserve component order only as an index."],
    ["Сгруппировать по сценарию.", "Прикрепить общие условия.", "Сохранить порядок только как индекс."],
    ["Recipe object", "Component list"],
    ["Объект рецепта", "Список компонентов"],
    ["Recipe length varies.", "The target belongs to the whole recipe."],
    ["Длина рецепта меняется.", "Таргет относится ко всему рецепту."],
    "scenario = {components: [1..N], conditions, targets}",
    "scenario = {components: [1..N], conditions, targets}"
  ),
  step(
    "fallback-ladder",
    "recovery",
    "03",
    "Recover sparse properties with fallback",
    "Восстановить разреженные свойства через fallback",
    "Missing chemistry is recovered through exact, typical, component, family, and global context.",
    "Пропущенная химия восстанавливается через exact, typical, component, family и global контекст.",
    "Use as much chemical information as possible without dropping sparse rows.",
    "Использовать максимум химической информации, не выбрасывая разреженные строки.",
    ["Component id", "Batch id", "Family", "Property table"],
    ["Component id", "Batch id", "Семейство", "Таблица свойств"],
    ["Try exact value.", "Fallback to typical.", "Fallback to component, family, global summaries."],
    ["Искать exact значение.", "Откатиться к typical.", "Откатиться к component, family, global summary."],
    ["Dense property vector"],
    ["Плотный вектор свойств"],
    ["The property table is incomplete.", "Fallback keeps useful chemistry alive."],
    ["Таблица свойств неполная.", "Fallback сохраняет полезную химию."],
    "property vector [P]",
    "вектор свойств [P]",
    "exact -> typical -> component -> family -> global"
  ),
  step(
    "source-aware-matrix",
    "recovery",
    "04",
    "Encode source and confidence",
    "Закодировать источник и доверие",
    "Every recovered value carries source metadata and coverage features.",
    "Каждое восстановленное значение несет source-метаданные и признаки покрытия.",
    "Let the model know whether a value is measured or imputed.",
    "Дать модели понять, измерено значение или восстановлено.",
    ["Recovered properties", "Source labels"],
    ["Восстановленные свойства", "Source-метки"],
    ["Create exact/typical/family/global masks.", "Compute coverage fractions."],
    ["Создать exact/typical/family/global маски.", "Посчитать доли покрытия."],
    ["Source-aware features"],
    ["Source-aware признаки"],
    ["Source quality is informative.", "Imputed values should not look identical to exact values."],
    ["Качество источника информативно.", "Imputed значения не должны выглядеть как exact."],
    "values [P] + source [P]",
    "values [P] + source [P]"
  ),
  step(
    "component-token",
    "tokens",
    "05",
    "Build one component token",
    "Построить токен компонента",
    "Each ingredient becomes a neural token with dosage, identity, chemistry, and local context.",
    "Каждый ингредиент становится нейронным токеном с дозировкой, identity, химией и локальным контекстом.",
    "Create the unit processed by attention.",
    "Создать единицу, которую будет обрабатывать attention.",
    ["Component id", "Family id", "Batch id", "Share features", "Properties"],
    ["Component id", "Family id", "Batch id", "Share-признаки", "Свойства"],
    ["Encode raw share.", "Encode normalized share.", "Add family-local context."],
    ["Закодировать raw share.", "Закодировать normalized share.", "Добавить family-local контекст."],
    ["Component token features"],
    ["Признаки токена компонента"],
    ["Dosage matters.", "Family role matters.", "Local recipe structure matters."],
    ["Дозировка важна.", "Роль семейства важна.", "Локальная структура рецепта важна."],
    "component token = ids + numeric features",
    "токен компонента = id + числовые признаки"
  ),
  step(
    "token-branches",
    "tokens",
    "06",
    "Fuse ID embeddings, numeric MLP, and char CNN",
    "Слить ID embeddings, numeric MLP и char CNN",
    "Different modalities describe the same ingredient before being projected into D_MODEL.",
    "Разные модальности описывают один ингредиент до проекции в D_MODEL.",
    "Avoid mixing categorical identity and chemistry too early.",
    "Не смешивать категориальную identity и химию слишком рано.",
    ["IDs", "Numeric features", "String-like token text"],
    ["ID", "Числовые признаки", "Строковый token text"],
    ["Embed ids.", "Project numeric features.", "Encode strings with 1D CNN.", "Fuse branches."],
    ["Сделать embedding id.", "Спроецировать числовые признаки.", "Закодировать строки 1D CNN.", "Слить ветки."],
    ["Fused token vector"],
    ["Слитый token vector"],
    ["The dataset mixes numeric chemistry and anonymous ids.", "Separate branches regularize the representation."],
    ["Датасет смешивает числовую химию и анонимные id.", "Раздельные ветки регуляризуют представление."],
    "branches -> token [D_MODEL]",
    "branches -> token [D_MODEL]"
  ),
  step(
    "global-features",
    "tokens",
    "07",
    "Build global recipe context",
    "Собрать глобальный контекст рецепта",
    "The recipe also gets scenario-level features: conditions, severity, family balances, and weighted chemistry.",
    "Рецепт также получает scenario-level признаки: условия, severity, балансы семейств и взвешенную химию.",
    "Describe the whole system around the component tokens.",
    "Описать всю систему вокруг токенов компонентов.",
    ["DOT conditions", "Family shares", "Weighted aggregates"],
    ["DOT-условия", "Доли семейств", "Взвешенные агрегаты"],
    ["Compute severity.", "Compute family totals.", "Compute weighted chemistry statistics."],
    ["Посчитать severity.", "Посчитать суммы семейств.", "Посчитать взвешенные химические статистики."],
    ["Global vector"],
    ["Global-вектор"],
    ["Conditions dominate reaction pathways.", "Recipe-level balance affects both targets."],
    ["Условия сильно меняют пути реакции.", "Баланс рецепта влияет на оба таргета."],
    "global [G]",
    "global [G]"
  ),
  step(
    "film-conditioning",
    "encoder",
    "08",
    "Condition tokens with FiLM",
    "Промодулировать токены через FiLM",
    "Global recipe context changes token meaning before attention.",
    "Глобальный контекст рецепта меняет смысл токена до attention.",
    "Make ingredient interpretation depend on test regime and recipe balance.",
    "Сделать интерпретацию ингредиента зависимой от режима теста и баланса рецепта.",
    ["Token sequence", "Global vector"],
    ["Последовательность токенов", "Global-вектор"],
    ["Encode global vector.", "Generate gamma and beta.", "Modulate tokens."],
    ["Закодировать global-вектор.", "Получить gamma и beta.", "Промодулировать токены."],
    ["Conditioned token sequence"],
    ["Модулированная последовательность токенов"],
    ["Same component can behave differently under different conditions.", "FiLM connects local and global chemistry."],
    ["Один компонент может вести себя по-разному при разных условиях.", "FiLM соединяет локальную и глобальную химию."],
    "tokens [B,L,D] + global [B,G] -> tokens' [B,L,D]",
    "tokens [B,L,D] + global [B,G] -> tokens' [B,L,D]",
    "token' = gamma(global) * token + beta(global)"
  ),
  step(
    "transformer",
    "encoder",
    "09",
    "Run Transformer encoder blocks",
    "Прогнать Transformer encoder-блоки",
    "Multi-Head Attention lets components exchange information inside the recipe.",
    "Multi-Head Attention позволяет компонентам обмениваться информацией внутри рецепта.",
    "Learn interactions and synergy between ingredients.",
    "Выучить взаимодействия и синергию между ингредиентами.",
    ["Conditioned tokens", "Padding mask"],
    ["Модулированные токены", "Padding mask"],
    ["Apply Multi-Head Attention.", "Apply Add & Norm.", "Apply Feed Forward.", "Repeat Nx."],
    ["Применить Multi-Head Attention.", "Применить Add & Norm.", "Применить Feed Forward.", "Повторить Nx."],
    ["Contextualized tokens"],
    ["Контекстуализированные токены"],
    ["Mixture behavior is interaction-driven.", "Transformer naturally handles variable-length token sequences with masks."],
    ["Поведение смеси определяется взаимодействиями.", "Transformer естественно работает с последовательностями переменной длины и масками."],
    "tokens [B,L,D] -> contextual tokens [B,L,D]",
    "tokens [B,L,D] -> contextual tokens [B,L,D]"
  ),
  step(
    "multi-pooling",
    "encoder",
    "10",
    "Read the recipe through multiple pooling views",
    "Считать рецепт через несколько pooling-видов",
    "Mean, max, mass-weighted, and attention pooling preserve different physical signals.",
    "Mean, max, mass-weighted и attention pooling сохраняют разные физические сигналы.",
    "Compress variable-length tokens into one recipe embedding without losing important modes.",
    "Сжать токены переменной длины в один recipe embedding, не потеряв важные режимы.",
    ["Contextual tokens", "Component shares"],
    ["Контекстные токены", "Доли компонентов"],
    ["Mean pool.", "Max pool.", "Mass-weighted pool.", "Attention pool."],
    ["Mean pool.", "Max pool.", "Mass-weighted pool.", "Attention pool."],
    ["Recipe embedding"],
    ["Recipe embedding"],
    ["Average behavior and extreme components both matter.", "Dosage must remain visible."],
    ["Важны и среднее поведение, и экстремальные компоненты.", "Дозировка должна остаться видимой."],
    "pooling views -> fusion [B, several D]",
    "pooling views -> fusion [B, several D]"
  ),
  step(
    "moe-head",
    "encoder",
    "11",
    "Predict with a Mixture-of-Experts head",
    "Предсказать через Mixture-of-Experts",
    "Several experts produce two-target outputs, and a gate mixes them.",
    "Несколько экспертов выдают два таргета, а gate смешивает их.",
    "Handle different chemical regimes with one shared backbone.",
    "Обработать разные химические режимы одним общим backbone.",
    ["Recipe embedding"],
    ["Recipe embedding"],
    ["Run expert MLPs.", "Compute gate weights.", "Mix expert outputs."],
    ["Прогнать expert MLP.", "Посчитать gate weights.", "Смешать выходы экспертов."],
    ["Delta KV100", "Oxidation EOT"],
    ["Delta KV100", "Oxidation EOT"],
    ["Different recipes may follow different response regimes.", "MoE adds flexibility without separate models."],
    ["Разные рецепты могут следовать разным режимам отклика.", "MoE добавляет гибкость без отдельных моделей."],
    "fusion [B,F] -> experts [B,E,2] -> pred [B,2]",
    "fusion [B,F] -> experts [B,E,2] -> pred [B,2]"
  ),
  step(
    "loss",
    "training",
    "12",
    "Optimize a scale-aware multi-target loss",
    "Оптимизировать scale-aware multi-target loss",
    "The loss balances two targets with different scales and volatility.",
    "Loss балансирует два таргета с разными масштабами и волатильностью.",
    "Train both targets together without one dominating gradients.",
    "Обучать оба таргета вместе так, чтобы один не доминировал в градиентах.",
    ["Predictions", "Targets", "Target scales"],
    ["Предсказания", "Таргеты", "Масштабы таргетов"],
    ["Normalize target errors.", "Combine MSE with robust terms.", "Backpropagate scalar loss."],
    ["Нормализовать ошибки таргетов.", "Смешать MSE с robust-термами.", "Сделать backprop по скалярному loss."],
    ["Training loss"],
    ["Training loss"],
    ["Targets have different scales.", "One target is heavier-tailed."],
    ["Таргеты имеют разные масштабы.", "Один таргет более тяжелохвостый."],
    "pred [B,2], target [B,2] -> scalar loss",
    "pred [B,2], target [B,2] -> scalar loss",
    "Loss = normalized MSE + robust regularization",
    "Applied in every fold and seed.",
    "Применяется в каждом fold-е и seed-е."
  ),
  step(
    "fold-training",
    "training",
    "13",
    "Train folds with AdamW, AMP, scheduler, and early stopping",
    "Обучать fold-ы с AdamW, AMP, scheduler и early stopping",
    "Each fold is trained as a controlled experiment.",
    "Каждый fold обучается как контролируемый эксперимент.",
    "Make a large neural recipe model train reliably on a small dataset.",
    "Надежно обучить большую нейронную recipe-модель на маленьком датасете.",
    ["Train loader", "Valid loader", "Model", "Loss"],
    ["Train loader", "Valid loader", "Модель", "Loss"],
    ["Optimize with AdamW.", "Use AMP on GPU.", "Clip gradients.", "Pick best epoch by validation."],
    ["Оптимизировать AdamW.", "Использовать AMP на GPU.", "Клипать градиенты.", "Выбирать лучшую эпоху по validation."],
    ["Best fold checkpoint", "Validation predictions", "Test predictions"],
    ["Лучший checkpoint fold-а", "Validation-предсказания", "Test-предсказания"],
    ["Small data requires early stopping.", "Multiple folds reduce split luck."],
    ["Малые данные требуют early stopping.", "Несколько fold-ов уменьшают удачу сплита."],
    "mini-batches -> fold predictions",
    "mini-batch-и -> fold-предсказания",
    undefined,
    "Repeated for every fold and seed.",
    "Повторяется для каждого fold-а и seed-а."
  ),
  step(
    "oof-submission",
    "delivery",
    "14",
    "Aggregate OOF and write submission.csv",
    "Агрегировать OOF и записать submission.csv",
    "Fold and seed predictions become one final CSV.",
    "Предсказания fold-ов и seed-ов превращаются в один финальный CSV.",
    "Convert neural training into a stable competition answer.",
    "Превратить нейронное обучение в стабильный ответ для соревнования.",
    ["OOF predictions", "Fold test predictions", "scenario_id order"],
    ["OOF-предсказания", "Fold test predictions", "Порядок scenario_id"],
    ["Average fold predictions.", "Average seed predictions.", "Validate ids.", "Write CSV."],
    ["Усреднить fold predictions.", "Усреднить seed predictions.", "Проверить id.", "Записать CSV."],
    ["OOF metrics", "submission.csv"],
    ["OOF-метрики", "submission.csv"],
    ["Final quality depends on aggregation.", "OOF makes post-processing measurable."],
    ["Финальное качество зависит от агрегации.", "OOF делает постпроцессинг измеримым."],
    "predictions -> dataframe -> submission.csv",
    "predictions -> dataframe -> submission.csv",
    undefined,
    "The last stage of the full competition conveyor.",
    "Последний этап полного соревновательного конвейера."
  )
];

export const trainingCards: TrainingCard[] = [
  {
    title: t("Target transform", "Преобразование таргета"),
    body: t("Stabilizes heavy-tailed target behavior before loss calculation.", "Стабилизирует тяжелохвостое поведение таргетов до расчета loss.")
  },
  {
    title: t("Optimization", "Оптимизация"),
    body: t("AdamW, AMP, scheduler, and gradient clipping keep the model trainable.", "AdamW, AMP, scheduler и gradient clipping делают модель обучаемой.")
  },
  {
    title: t("Cross-validation", "Кросс-валидация"),
    body: t("Fold training estimates generalization and creates stronger ensembles.", "Fold-обучение оценивает обобщение и создает более сильные ансамбли.")
  },
  {
    title: t("OOF control", "OOF-контроль"),
    body: t("Out-of-fold predictions make post-processing and calibration measurable.", "Out-of-fold предсказания делают постпроцессинг и калибровку измеримыми.")
  }
];

export const takeaways = t(
  [
    "The model is designed around recipe structure, not around flat rows.",
    "Property fallback is a scientific assumption layer, not just preprocessing.",
    "FiLM and Transformer blocks connect global test regime with ingredient interactions.",
    "The leaderboard answer is produced by the full training conveyor."
  ],
  [
    "Модель спроектирована вокруг структуры рецепта, а не вокруг плоских строк.",
    "Property fallback — это слой научных предположений, а не просто preprocessing.",
    "FiLM и Transformer-блоки соединяют глобальный режим теста с взаимодействиями ингредиентов.",
    "Ответ для лидерборда рождается из полного обучающего конвейера."
  ]
);
