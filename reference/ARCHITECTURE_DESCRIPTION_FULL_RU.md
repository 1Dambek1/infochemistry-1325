# Полное подробное описание архитектуры решения

![Подробная схема архитектуры](/D:/mine/code/2026/projects/student_infochem/architecture_detailed.svg)

![Поток данных со стрелками](/D:/mine/code/2026/projects/student_infochem/architecture_flow_arrows.svg)

## 0. Что именно описывается в этом документе

Этот документ подробно разбирает архитектуру и весь путь данных в боевом решении из:

- [inference.ipynb](/D:/mine/code/2026/projects/student_infochem/inference.ipynb)
- [train_model.ipynb](/D:/mine/code/2026/projects/student_infochem/train_model.ipynb)

Речь идет не просто о “нейросети”, а о полном пайплайне:

1. чтение и нормализация данных,
2. восстановление разреженных свойств компонентов,
3. построение token-level и global-level признаков,
4. кодирование рецепта гибридной нейросетью,
5. обучение через CV и ансамбль по сидам,
6. OOF-постпроцессинг,
7. сбор итогового `predictions.csv`.

То есть здесь описывается **вся архитектура системы**, а не только один блок `nn.Module`.

---

## 1. Почему задача требует специальной архитектуры

### 1.1. Объект предсказания — это рецепт, а не строка

В стандартной табличной задаче одна строка часто соответствует одному объекту.

Здесь это не так.

В [dataset](/D:/mine/code/2026/projects/student_infochem/data_input):
- одна строка в `mixtures_train` или `mixtures_test` — это **один компонент внутри рецепта**;
- реальный объект предсказания — это **`scenario_id`**, то есть весь рецепт целиком.

Один сценарий:
- содержит от нескольких до десятков компонентов;
- имеет общие условия испытания;
- имеет два итоговых target-а на уровне рецепта.

Это означает, что у задачи есть **структура набора токенов переменной длины**.

### 1.2. Свойства компонентов разрежены

Свойства лежат отдельно в `component_properties`.
Для многих пар `компонент + batch` свойств мало.
Если брать только `exact`, модель теряет слишком много химии.

Поэтому архитектура обязана:
- уметь работать с пропусками,
- понимать разницу между reliable и fallback значениями,
- не путать “значения нет” и “значение известно через typical/family/global”.

### 1.3. Условия теста сильно меняют поведение смеси

В DOT важны:
- температура,
- время,
- биотопливо,
- катализатор.

Это не просто обычные табличные признаки. Они реально меняют механизм старения смеси.

Значит, нужно:
- не только добавить эти признаки в конец модели,
- а позволить им **влиять на интерпретацию каждого компонента**.

Именно для этого здесь используется FiLM.

### 1.4. Нужны взаимодействия компонентов

В рецептурной химии результат редко равен сумме вкладов ингредиентов.
Есть:
- синергия,
- антагонизм,
- family-level interaction,
- режимная зависимость от условий теста.

Поэтому нужен модуль, который моделирует **межкомпонентные взаимодействия**.
Здесь это делает Transformer Encoder.

---

## 2. Общая идея решения

Архитектура строится на трех уровнях:

### Уровень 1. Компонент

Каждый компонент внутри рецепта превращается в **token embedding**.

Для этого используются:
- embedding по `component_id`,
- embedding по `family`,
- embedding по `batch`,
- numeric token features,
- char-CNN по строке `component | batch | family`.

### Уровень 2. Рецепт

Весь рецепт превращается в:
- **последовательность токенов компонентов**,
- плюс отдельный **глобальный вектор рецепта**.

### Уровень 3. Взаимодействие и прогноз

Дальше:
- глобальный вектор модифицирует токены через FiLM;
- Transformer моделирует взаимодействия компонентов;
- несколько pooling-операций сжимают рецепт в компактный вектор;
- mixture-of-experts head выдает 2 числа.

---

## 3. Точная конфигурация модели из ноутбука

Из [inference.ipynb](/D:/mine/code/2026/projects/student_infochem/inference.ipynb) используются следующие основные гиперпараметры:

### Данные и обучение

- `N_FOLDS = 7`
- `ENSEMBLE_SEEDS = [500, 100, 13, 1999, 9]`
- `EPOCHS = 1100`
- `PATIENCE = 500`
- `MIN_DELTA = 1e-3`
- `BATCH_SIZE = 16`
- `LEARNING_RATE = 2e-4`
- `WEIGHT_DECAY = 7e-5`
- `GRAD_CLIP = 2.0`
- `USE_AMP = True`
- `USE_LOG_TARGETS = True`
- `MAX_SEQ_LEN = 28`

### Архитектура

- `D_MODEL = 320`
- `N_HEADS = 10`
- `N_LAYERS = 6`
- `FF_DIM = 1280`
- `DROPOUT = 0.13`
- `CHAR_MAX_LEN = 120`
- `CHAR_EMB_DIM = 24`
- `CHAR_CHANNELS = 112`
- `CHAR_KERNELS = [3, 5, 7, 9]`
- `N_EXPERTS = 5`

### Feature-engineering knobs

- `SEVERITY_ALPHA = 0.055`
- `SEVERITY_CATALYST_COEF = 0.30`
- `SEVERITY_BIOFUEL_COEF = 0.08`
- `WEIGHTED_QUANTILES = [0.10, 0.25, 0.50, 0.75, 0.90]`
- `MIN_NUMERIC_PROPERTY_COUNT = 18`

### Постпроцессинг

- `APPLY_OOF_LINEAR_CALIBRATION = True`
- `CLIP_TO_TRAIN_TARGET_RANGE = True`

---

## 4. Data ingestion: как данные читаются и проверяются

### 4.1. Используемые CSV

Из ноутбука:

- `TRAIN_CSV = data_input/daimler_mixtures_train.csv`
- `TEST_CSV = data_input/daimler_mixtures_test.csv`
- `PROPERTIES_CSV = data_input/daimler_component_properties.csv`

### 4.2. Проверки структуры

При запуске проверяется наличие обязательных колонок:

Для `train`:
- `scenario_id`
- `Компонент`
- `Наименование партии`
- `Массовая доля, %`
- температура DOT
- время DOT
- биотопливо
- катализатор
- оба таргета

Для `test`:
- все то же, кроме таргетов.

Это важно, потому что финальная архитектура сильно завязана на конкретные поля.

---

## 5. Property reference layer: как строится база свойств

Это один из центральных блоков всего решения.

### 5.1. Смысл

Таблица свойств не подается в модель “как есть”.
Сначала из нее строится структурированный reference layer:

- `exact`
- `typical`
- property map
- набор property columns, которые считаются числовыми и полезными

### 5.2. Exact и typical

Из property table выделяются:
- exact batch-specific свойства,
- typical-свойства.

Далее они pivot-ятся в wide формат:
- одна строка на компонент/batch,
- колонки — свойства.

### 5.3. Отбор свойств

В модель идут только свойства, которые:
- распарсились как числа,
- имеют достаточное покрытие,
- проходят порог `MIN_NUMERIC_PROPERTY_COUNT`.

Это важно, потому что в raw property table есть:
- настоящие числовые свойства,
- псевдочисловые/категориальные,
- текстовые сигналы,
- CAS/SMILES-подобные поля.

Без фильтрации модель легко бы переобучалась на мусор.

---

## 6. Hierarchical property fallback: самое важное в предобработке

### 6.1. Иерархия fallback

Для каждого свойства у конкретного компонента внутри сценария выполняется:

1. взять `exact`, если есть;
2. иначе взять `typical`, если есть;
3. иначе взять агрегат по компоненту;
4. иначе по family;
5. иначе глобальный fallback.

В терминах логики:

`exact -> typical -> component -> family -> global`

### 6.2. Почему это важно

Если использовать только `exact`, модель получает мало свойств.
Если использовать только `typical`, теряется batch-specific информация.
Если использовать только грубые family medians, теряется индивидуальность компонента.

Текущая схема делает разумный компромисс:
- сначала максимально точный источник,
- потом менее точный, но все еще химически осмысленный.

### 6.3. Source channels

Для каждого свойства дополнительно строятся:

- `property__source`
- `property__is_exact`
- `property__is_typical`

`source` кодируется как число:
- `0 = exact`
- `1 = typical`
- `2 = component`
- `3 = family`
- `4 = global`

Это очень важный design choice:
сеть видит не только само значение свойства, но и **доверие к нему**.

---

## 7. Component frame: как каждая строка превращается в химически осмысленный объект

После fallback строится `component_frame`.

Он содержит уже не “сырой CSV”, а нормализованное представление компонентной строки.

### 7.1. Базовые числовые поля

Из смеси парсятся:
- `mass_value`
- `temperature_value`
- `time_value`
- `biofuel_value`
- `catalyst_value`

### 7.2. Таргеты

Если это `train`, добавляются:
- `target_kv`
- `target_ox`

### 7.3. Долевые признаки

Из `mass_value` строятся:
- `share_raw`
- `share_log1p`
- `share_sqrt`
- `share_norm`
- `share_norm_family`

Это сразу дает модели несколько геометрий дозировки:
- линейную,
- логарифмическую,
- корневую,
- нормированную в рецепте,
- нормированную внутри family.

### 7.4. Структурные identity/helper features

Для каждого токена считаются:
- `component_suffix_num`
- `batch_is_missing`
- `batch_is_typical`
- `batch_hash`
- `component_hash`

Эти фичи не должны доминировать, но дают дополнительный слабый сигнал.

### 7.5. Context-in-scenario features

На уровне компонента добавляются:
- `component_repeat_in_scenario`
- `family_component_count_in_scenario`
- `family_share_in_scenario`
- `scenario_component_count`
- `scenario_unique_component_count`
- `scenario_unique_family_count`

То есть токен знает не только про себя, но и свое положение в рецепте.

### 7.6. Severity features

Из условий теста строятся engineered severity axes:

### `severity_base`

\[
severity\_base = time \cdot \exp(\alpha \cdot (T - 150))
\]

где `alpha = 0.055`.

### `severity_catalyst`

\[
severity\_catalyst = severity\_base \cdot (1 + 0.30 \cdot (catalyst - 1))
\]

### `severity_biofuel`

\[
severity\_biofuel = severity\_base \cdot (1 + 0.08 \cdot biofuel)
\]

### `severity_combo`

\[
severity\_combo = severity\_catalyst \cdot (1 + 0.08 \cdot biofuel)
\]

То есть у модели есть не только сырые `T/time/bio/cat`, но и инженерная ось “жесткости” режима.

---

## 8. Token features: полное содержание одного токена

Итоговый `token_numeric` для каждого компонента содержит:

### Группа A. Массовые признаки

- `mass_value`
- `share_raw`
- `share_log1p`
- `share_sqrt`
- `share_norm`
- `share_norm_family`

### Группа B. Условия испытания

- `temperature_value`
- `time_value`
- `biofuel_value`
- `catalyst_value`

### Группа C. Severity-признаки

- `severity_base`
- `severity_catalyst`
- `severity_biofuel`
- `severity_combo`

### Группа D. Identity/helper

- `component_suffix_num`
- `batch_is_missing`
- `batch_is_typical`
- `batch_hash`
- `component_hash`

### Группа E. Положение внутри рецепта

- `component_repeat_in_scenario`
- `family_component_count_in_scenario`
- `family_share_in_scenario`
- `scenario_component_count`
- `scenario_unique_component_count`
- `scenario_unique_family_count`

### Группа F. Химические свойства

Для каждого property:
- само значение,
- `source`,
- `is_exact`,
- `is_typical`.

Именно поэтому `token_numeric_dim` получается большим.

---

## 9. Global features: полное содержание одного scenario-level вектора

Глобальный вектор собирается функцией `build_global_features`.

### 9.1. Условия

- `temperature`
- `time`
- `biofuel`
- `catalyst`
- `severity_base`
- `severity_catalyst`
- `severity_biofuel`
- `severity_combo`

### 9.2. Структура рецепта

- `n_components`
- `n_unique_components`
- `n_unique_families`
- `n_unique_batches`

### 9.3. Статистика масс и долей

- `mass_sum`
- `mass_mean`
- `mass_std`
- `mass_min`
- `mass_max`
- `share_std`
- `share_max`
- `share_top2`
- `share_entropy`
- `share_hhi`
- weighted quantiles

### 9.4. Family composition

Для каждого family:
- `family_present`
- `family_share`
- `family_count`
- `family_severity_share`

### 9.5. Pairwise family interactions

Для выбранных пар family:
- `family_pair_share_product`
- `family_pair_severity_product`

Это явное моделирование idea “AO x detergent”, “base oil x thickener” и т.д.

### 9.6. Property aggregates

Для каждого свойства строятся:
- `wm__prop`
- `wstd__prop`
- `max__prop`
- `source_wmean__prop`
- `exact_share__prop`

Это превращает разреженную компонентную химию в плотную recipe-level summary.

---

## 10. ScenarioExample: как один рецепт превращается в набор тензоров

На выходе feature-builder создает объект:

- `scenario_id`
- `components`
- `families`
- `batches`
- `char_texts`
- `token_numeric`
- `token_share`
- `global_features`
- `target`

То есть один сценарий описан:
- списком компонентных токенов,
- весами токенов,
- отдельным глобальным рецептурным вектором.

---

## 11. FoldPreprocessor: что подготавливается отдельно на каждом фолде

Для каждого train-fold независимо обучается `FoldPreprocessor`.

Это важно для честности CV.

Он содержит:
- `component_vocab`
- `family_vocab`
- `batch_vocab`
- `char_vocab`
- `token_mean`
- `token_std`
- `global_mean`
- `global_std`
- `target_shift`
- `target_scale_raw`
- `target_scale_model`

### 11.1. Vocab

ID-словарь строится отдельно на train-fold.
Это нужно, чтобы не было утечки структуры val-fold.

### 11.2. Нормализация токенов и global features

Все continuous features стандартизуются по train-fold:

\[
x' = \frac{x - \mu_{train}}{\sigma_{train}}
\]

### 11.3. Target transform

Если `USE_LOG_TARGETS = True`, target проходит transform:

\[
y_{model} = \log(1 + y + shift)
\]

где `shift` нужен, чтобы корректно обработать отрицательные значения `KV`.

Обратное преобразование:

\[
y_{raw} = \exp(y_{model}) - 1 - shift
\]

Это снижает влияние тяжелого хвоста у первого таргета.

---

## 12. CharVocab и char branch

Для текстовой ветки строится словарь символов `CharVocab`.

Каждая строка:

`component | batch | family`

кодируется в массив длины `CHAR_MAX_LEN = 120`.

Это не полноценная молекулярная структура в химическом смысле.
Это скорее:
- шаблон имен,
- batch-pattern,
- family-pattern.

Плюс:
- может ловить полезные регулярности.

Минус:
- может запоминать слишком много identity-сигнала.

---

## 13. Neural model: точная структура `NeuralDOTRegressor`

Основной класс модели:

`NeuralDOTRegressor`

Он принимает:
- размеры словарей,
- число символов,
- `token_numeric_dim`,
- `global_dim`.

Дальше строит все ветки.

---

## 14. ResidualBlock

Это базовый строительный блок.

Структура:

- `LayerNorm(dim)`
- `Linear(dim, 2 * dim)`
- `GELU`
- `Dropout`
- `Linear(2 * dim, dim)`
- `Dropout`
- residual add

То есть:

\[
out = x + f(x)
\]

Он используется:
- в token fusion,
- в global encoder,
- внутри expert-heads.

---

## 15. MolecularCharCNN

Структура char-ветки:

1. `nn.Embedding(n_chars, CHAR_EMB_DIM, padding_idx=0)`
2. несколько `Conv1d`:
   - kernel `3`
   - kernel `5`
   - kernel `7`
   - kernel `9`
3. для каждого conv:
   - `GELU`
   - `amax` по длине последовательности
4. concatenate pooled outputs
5. projection block:
   - `Linear(CHAR_CHANNELS * len(kernel_list), D_MODEL)`
   - `LayerNorm(D_MODEL)`
   - `GELU`
   - `Dropout`

На выходе:
- один dense-вектор размерности `D_MODEL` на токен.

---

## 16. Точные входные ветки модели

У каждого токена есть 5 параллельных веток:

### 16.1. `component_embedding`

`component_ids -> Embedding(n_components, D_MODEL)`

### 16.2. `family_embedding`

`family_ids -> Embedding(n_families, D_MODEL)`

### 16.3. `batch_embedding`

`batch_ids -> Embedding(n_batches, D_MODEL)`

### 16.4. `char_encoder`

`char_ids -> MolecularCharCNN -> R^D_MODEL`

### 16.5. `token_numeric_proj`

`token_numeric -> Linear -> LayerNorm -> GELU -> Dropout`

Все пять веток дают векторы размерности `D_MODEL`.

Дальше они конкатенируются.

---

## 17. Token fusion block

После конкатенации:

\[
token\_concat \in R^{5 \cdot D\_MODEL}
\]

Дальше:

- `Linear(5 * D_MODEL, D_MODEL)`
- `LayerNorm`
- `GELU`
- `Dropout`
- `ResidualBlock`

Это дает итоговый `token_repr`.

Смысл:
- объединить ручные признаки и learned embeddings в единое пространство.

---

## 18. Global encoder branch

`global_features` проходят:

- `Linear(global_dim, D_MODEL)`
- `LayerNorm`
- `GELU`
- `Dropout`
- `ResidualBlock`
- `ResidualBlock`

Результат:

\[
global\_repr \in R^{D\_MODEL}
\]

Это отдельный “сценарный” embedding рецепта.

---

## 19. FiLM block: главный контекстный механизм

Из `global_repr` вычисляется:

\[
[gamma, beta] = Linear(global\_repr)
\]

затем:

\[
token = token \cdot (1 + 0.1 \cdot gamma) + 0.1 \cdot beta
\]

Почему это сильно:
- token branch знает локальную химию;
- global branch знает условия и общую композицию;
- FiLM связывает их **до Transformer**.

Это значит:
- компонентный embedding зависит от всего рецепта и режима DOT;
- один и тот же компонент в разных сценариях может входить в Transformer уже по-разному отмасштабированным.

---

## 20. Transformer encoder

Используется `nn.TransformerEncoder` на основе `TransformerEncoderLayer`.

Параметры:

- `d_model = 320`
- `nhead = 10`
- `dim_feedforward = 1280`
- `dropout = 0.13`
- `activation = gelu`
- `batch_first = True`
- `norm_first = True`

Используется маска:

`src_key_padding_mask = attention_mask.eq(0)`

То есть модель умеет работать с variable-length рецептами.

### Что делает Transformer здесь

Он позволяет каждому компоненту “смотреть” на другие компоненты.

Практически это означает моделирование:
- сочетаний присадок,
- конкурирующих и усиливающих эффектов,
- контекстных зависимостей внутри рецепта.

---

## 21. Pooling layer: четыре способа сжатия рецепта

После Transformer на выходе все еще последовательность токенов.

Нужно сжать ее в один вектор рецепта.

Используются четыре способа:

### 21.1. `masked_mean`

Обычное усреднение по валидным токенам:

\[
mean = \frac{\sum token_i \cdot mask_i}{\sum mask_i}
\]

### 21.2. `masked_max`

Берется максимум по токенам с учетом mask.
Это ловит экстремальный сигнал.

### 21.3. `weighted_pool`

Использует `token_share`:

\[
w_i = \frac{share_i}{\sum share_i}
\]

\[
mass\_pool = \sum w_i \cdot token_i
\]

Это dosage-aware агрегация.

### 21.4. `attention_pool`

Для каждого токена вычисляется attention logit:

- локальная часть через `attn_pool(encoded)`,
- плюс alignment с глобальным query:

\[
query = global\_query(global\_repr)
\]

\[
logit_i = local_i + \frac{encoded_i \cdot query}{\sqrt{D}}
\]

Потом:
- mask,
- softmax,
- взвешенная сумма токенов.

Это позволяет модели выбирать наиболее важные компоненты с учетом глобального режима.

---

## 22. Fusion vector

Пять векторов объединяются:

- `mean_pool`
- `max_pool`
- `mass_pool`
- `attn_pool`
- `global_repr`

Итог:

\[
fusion \in R^{5 \cdot D\_MODEL}
\]

Это главное представление рецепта перед head.

---

## 23. Mixture-of-Experts head

Финальная голова состоит из:
- gating network,
- 5 expert-heads.

### 23.1. Gate

Структура:
- `LayerNorm(fusion_dim)`
- `Linear(fusion_dim, D_MODEL)`
- `GELU`
- `Dropout`
- `Linear(D_MODEL, N_EXPERTS)`
- `softmax`

На выходе:

\[
gates \in R^{5}
\]

### 23.2. Experts

Каждый эксперт:
- `LayerNorm`
- `Linear(fusion_dim, 2 * D_MODEL)`
- `GELU`
- `Dropout`
- `ResidualBlock(2 * D_MODEL)`
- `Linear(2 * D_MODEL, D_MODEL)`
- `GELU`
- `Dropout`
- `Linear(D_MODEL, 2)`

То есть каждый expert — это полноценная MLP-голова на 2 таргета.

### 23.3. Итоговое предсказание

Все предсказания складываются с весами gate:

\[
pred = \sum_{k=1}^{5} gate_k \cdot expert_k(fusion)
\]

Смысл:
- разные эксперты могут специализироваться на разных режимах рецептуры,
- а gate выбирает их смесь для конкретного сценария.

---

## 24. `log_vars`: learned target balancing

В модели присутствует параметр:

`self.log_vars = nn.Parameter(torch.zeros(2))`

Он не используется как классическая heteroscedastic uncertainty формула, а идет в `loss_fn` для target balancing.

### Как это работает

В `loss_fn`:

\[
target\_weights = softmax(-log\_vars) \cdot 2
\]

То есть модель сама учится перераспределять относительный вклад двух таргетов в loss.

Это полезно, потому что:
- один таргет тяжелее и более выбросный,
- второй более стабильный.

---

## 25. Loss function: точная формула

В ноутбуке используется custom multi-target loss.

### Шаг 1. Нормализация ошибки по масштабу target-а

Берется:

\[
scale = target\_scale\_model
\]

\[
normalized\_error = \frac{pred - target}{scale}
\]

### Шаг 2. MSE по каждому таргету

\[
MSE_t = mean(normalized\_error_t^2)
\]

### Шаг 3. Huber по каждому таргету

Используется `smooth_l1_loss` на масштабиронных значениях:

\[
Huber_t = SmoothL1\left(\frac{pred_t}{scale_t}, \frac{target_t}{scale_t}\right)
\]

с `beta = 0.5`.

### Шаг 4. Взвешивание таргетов

\[
w = softmax(-log\_vars) \cdot 2
\]

### Шаг 5. Финальный loss

\[
L = mean\left(w_t \cdot (MSE_t + 0.20 \cdot Huber_t)\right) + 0.01 \cdot mean(log\_vars^2)
\]

То есть это:
- в основном normalized MSE,
- немного robust smoothing через Huber,
- плюс мягкая регуляризация на `log_vars`.

### Почему так

Это очень разумно для вашей задачи:
- `KV` тяжелохвостый,
- `EOT` более спокойный,
- шкалы разные,
- нужен баланс между target-ами.

---

## 26. Обучение на одном фолде

На каждом фолде:

1. строится свой `FoldPreprocessor`,
2. train/val/test кодируются отдельно,
3. создаются `DataLoader`,
4. собирается новая модель,
5. запускается optimizer + scheduler + AMP.

### 26.1. Optimizer

Используется:

`AdamW(lr=2e-4, weight_decay=7e-5)`

### 26.2. Scheduler

Используется:

`CosineAnnealingWarmRestarts`

с:

\[
T_0 = \max(8, EPOCHS / 4)
\]

### 26.3. AMP

Если устройство `cuda`, используется mixed precision:
- `autocast`
- `GradScaler`

Это ускоряет обучение и позволяет держать более тяжелую модель.

### 26.4. Gradient clipping

После backward:

`clip_grad_norm_(model.parameters(), 2.0)`

Это стабилизирует обучение.

### 26.5. Early stopping

Модель отслеживает:
- `best_score = best mean_normalized_rmse on val`

и сохраняет лучший `state_dict`.

Если улучшения нет `PATIENCE` эпох, срабатывает early stop.

---

## 27. Валидационная метрика

После inverse-transform предсказаний на raw-space считаются:
- RMSE,
- MAE,
- normalized RMSE.

Нормировка идет по `target_scale_raw`.

Финальный score на фолде:

\[
mean\_normalized\_rmse = \frac{NRMSE_{KV} + NRMSE_{OX}}{2}
\]

Именно этот score используется как основной критерий выбора лучшей эпохи.

---

## 28. CV-стратегия

### 28.1. Split

Фолды строятся функцией `make_folds`:
- случайная перестановка индексов,
- разбиение на `N_FOLDS`.

Это не стратифицированный split, а random KFold-like split.

### 28.2. Multi-seed ensemble

Обучение делается не только по fold-ам, но и по нескольким seed:

`[500, 100, 13, 1999, 9]`

То есть фактически обучается:

\[
7 \text{ folds} \times 5 \text{ seeds} = 35 \text{ моделей}
\]

Это уже очень серьезный ансамбль.

---

## 29. OOF и test aggregation

### 29.1. OOF

Для каждого фолда сохраняются OOF-предсказания по val-части.

Потом они агрегируются в один `oof_df`.

### 29.2. Test

Предсказания по test для всех fold/seed моделей складываются в `test_pred_df`.

Потом усредняются:

\[
submission = mean(predictions\ over\ all\ fold-seed\ models)
\]

---

## 30. OOF linear calibration

После ансамблирования может применяться линейная калибровка.

### Как она строится

На OOF-предсказаниях:
- для каждого target-а берется `x = pred`,
- `y = true`,
- строится линейная регрессия `y = slope * x + intercept`.

### Как применяется

Для test:

\[
pred' = intercept + slope \cdot pred
\]

### Зачем

Это может поправить systematic bias:
- модель может слегка занижать,
- или слегка завышать амплитуду.

---

## 31. Clipping to train target range

После calibration может применяться clipping:

\[
pred = clip(pred, min_{train}, max_{train})
\]

отдельно по каждому таргету.

### Зачем

Чтобы убрать явно нереалистичные хвосты.

### Риск

Это может ухудшить экстраполяцию, если hidden test реально выходит за train-диапазон.

Поэтому это сильный, но не всегда безопасный постпроцесс.

---

## 32. Почему архитектура получилась именно такой

Эта архитектура — результат компромисса между четырьмя требованиями задачи.

### Требование 1. Рецепт переменной длины

Решение:
- токены + mask + Transformer.

### Требование 2. Разреженные свойства

Решение:
- fallback + source channels.

### Требование 3. Сильное влияние условий теста

Решение:
- global branch + severity features + FiLM.

### Требование 4. Несколько режимов химии

Решение:
- multi-pooling + Mixture of Experts.

---

## 33. Что здесь особенно сильное

### 33.1. Не одна “магическая” сеть, а продуманный стек

Сильнее всего здесь не отдельный Transformer сам по себе, а сочетание:
- хорошего feature engineering,
- fallback логики,
- токенизации рецепта,
- global branch,
- FiLM,
- MoE.

### 33.2. Уважение к структуре данных

Рецепт не разрушается в лоб до одной плоской строки.

### 33.3. Сильная работа с пропусками

Система не игнорирует пропуски, а превращает их в осмысленный источник uncertainty.

### 33.4. Mass-aware pooling

Это особенно важно для рецептур.
Не все компоненты должны влиять одинаково.

### 33.5. Multi-view aggregation

Mean, max, weighted и attention pooling ловят разные типы сигналов.

---

## 34. Где модель может ошибаться

### 34.1. Переобучение на identity

Риск идет через:
- component embedding,
- batch embedding,
- char-CNN.

### 34.2. Слишком тяжелая модель для маленького train

Даже с CV это очень богатая архитектура.

### 34.3. Слабая интерпретируемость части learned-веток

Global feature engineering интерпретируем.
Transformer + MoE уже менее прозрачен.

### 34.4. Зависимость от качества property parsing

Если какой-то property был плохо нормализован или неверно классифицирован как numeric, это может портить токены.

---

## 35. Как это объяснять на защите максимально сильным языком

### Короткая формулировка

> Мы представляем рецептуру как последовательность компонентных токенов с богатой химической и структурной аннотацией. Параллельно строим сценарный вектор смеси и условий DOT. Затем глобальный контекст через FiLM модулирует токены до attention, Transformer моделирует межкомпонентные взаимодействия, multi-pooling собирает несколько разных проекций рецепта, а mixture-of-experts head предсказывает два целевых показателя старения масла.

### Формулировка для технического жюри

> Архитектура представляет собой hybrid token-global regressor для variable-length lubricant formulations. Она сочетает hierarchical property fallback, token-level numeric and categorical encoding, character CNN over component identity strings, context-conditioned token modulation via FiLM, Transformer-based interaction modeling, multi-view recipe pooling и MoE-head for multi-target regression.

---

## 36. Ключевой итог

Если сжать всю архитектуру до одной идеи, она звучит так:

> Сначала максимально аккуратно восстанавливаем химию каждого компонента и контекст рецепта, потом позволяем компонентам взаимодействовать в общей последовательности, после этого сжимаем рецепт несколькими способами и делаем предсказание через экспертную голову.

То есть вся система построена вокруг следующего принципа:

### **не просто “считать числа из CSV”, а восстановить иерархию**

- компонент,
- family,
- рецепт,
- режим испытания,
- взаимодействие,
- экспертный прогноз.

И именно поэтому эта архитектура намного сильнее простого MLP по плоской таблице.
