"use client";

import { CSSProperties, useEffect, useMemo, useState } from "react";
import {
  architectureSteps,
  conveyorPhases,
  descriptionSections,
  diagrams,
  introCards,
  overviewStats,
  takeaways,
  trainingCards,
  type ArchitectureStep,
  type Lang,
  type Localized,
  uiText
} from "@/data/architecture";

type Tab = "description" | "map" | "field";

const STEP_INTERVAL_MS = 1350;

const pick = <T,>(value: Localized<T>, lang: Lang): T => value[lang];

export function ArchitectureExplorer() {
  const [lang, setLang] = useState<Lang>("ru");
  const [tab, setTab] = useState<Tab>("field");
  const [activeStepId, setActiveStepId] = useState(architectureSteps[0].id);
  const [isRunning, setIsRunning] = useState(false);

  const activeStep = useMemo(
    () => architectureSteps.find((step) => step.id === activeStepId) ?? architectureSteps[0],
    [activeStepId]
  );

  const activeStepIndex = useMemo(
    () => architectureSteps.findIndex((step) => step.id === activeStep.id),
    [activeStep.id]
  );

  const phaseLookup = useMemo(
    () => Object.fromEntries(conveyorPhases.map((phase) => [phase.id, phase])),
    []
  );

  const phaseGroups = useMemo(
    () =>
      conveyorPhases.map((phase) => ({
        ...phase,
        steps: architectureSteps.filter((step) => step.phaseId === phase.id)
      })),
    []
  );

  const activePhase = phaseLookup[activeStep.phaseId] ?? conveyorPhases[0];
  const completion = ((activeStepIndex + 1) / architectureSteps.length) * 100;
  const activeInputs = pick(activeStep.inputs, lang);
  const activeOutputs = pick(activeStep.outputs, lang);
  const activeOperations = pick(activeStep.operations, lang);
  const isLastStep = activeStepIndex === architectureSteps.length - 1;

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStepId((prevId) => {
        const currentIndex = architectureSteps.findIndex((step) => step.id === prevId);

        if (currentIndex >= architectureSteps.length - 1) {
          window.clearInterval(timer);
          setIsRunning(false);
          return prevId;
        }

        return architectureSteps[currentIndex + 1].id;
      });
    }, STEP_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  const setStep = (step: ArchitectureStep) => {
    setIsRunning(false);
    setActiveStepId(step.id);
  };

  const goToStepIndex = (index: number) => {
    const bounded = Math.max(0, Math.min(index, architectureSteps.length - 1));
    setIsRunning(false);
    setActiveStepId(architectureSteps[bounded].id);
  };

  const getStep = (id: string) => architectureSteps.find((step) => step.id === id) ?? architectureSteps[0];
  const jumpToStep = (id: string) => setStep(getStep(id));
  const isFieldActive = (ids: string[]) => ids.includes(activeStep.id);

  const handleStart = () => {
    if (isLastStep) {
      setActiveStepId(architectureSteps[0].id);
    }
    setIsRunning(true);
  };

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setActiveStepId(architectureSteps[0].id);
  };

  const labels = {
    mode: lang === "ru" ? "Режим" : "Mode",
    fieldTab: lang === "ru" ? "Поле архитектуры" : "Architecture field",
    liveTag: lang === "ru" ? "Живая карта" : "Live map",
    liveTitle:
      lang === "ru"
        ? "Запустите конвейер и посмотрите, как данные проходят через архитектуру"
        : "Start the conveyor and watch data travel through the architecture",
    liveBody:
      lang === "ru"
        ? "Пакеты данных движутся по стрелкам, активный этап переключается автоматически, а справа видно, во что превращается объект на каждом шаге."
        : "Data packets move along the arrows, the active stage advances automatically, and the detail panel shows how the object changes at each step.",
    running: lang === "ru" ? "Идет прогон" : "Run in progress",
    paused: lang === "ru" ? "Пауза" : "Paused",
    complete: lang === "ru" ? "Прогон завершен" : "Run complete",
    start: lang === "ru" ? "Запустить" : "Start",
    pause: lang === "ru" ? "Пауза" : "Pause",
    reset: lang === "ru" ? "Сброс" : "Reset",
    fieldTag: lang === "ru" ? "Научное поле" : "Research field",
    fieldTitle:
      lang === "ru"
        ? "Схема модели в стиле Transformer paper"
        : "Transformer-paper-style model diagram",
    fieldBody:
      lang === "ru"
        ? "Большая доска показывает путь данных от таблиц к токенам, FiLM, Transformer Nx, pooling, MoE, обучению и submission. Кликайте по блокам, чтобы открыть объяснение."
        : "The large board shows the path from tables to tokens, FiLM, Transformer Nx, pooling, MoE, training, and submission. Click blocks to inspect each stage.",
    board: lang === "ru" ? "Board всех стадий" : "Full stage board",
    clickHint:
      lang === "ru"
        ? "Клик по узлу переключает активный этап без потери контекста."
        : "Click any node to change the active stage without losing context.",
    transformTag: lang === "ru" ? "Текущая трансформация" : "Current transformation",
    transformInput: lang === "ru" ? "Что вошло" : "Input",
    transformEngine: lang === "ru" ? "Что сделал блок" : "Block action",
    transformOutput: lang === "ru" ? "Что вышло" : "Output",
    data: lang === "ru" ? "Данные" : "Data",
    chemistry: lang === "ru" ? "Химия" : "Chemistry",
    token: lang === "ru" ? "Токен вещества" : "Ingredient token",
    output: lang === "ru" ? "Выход" : "Output"
  };

  const boardStatus = isRunning ? labels.running : isLastStep ? labels.complete : labels.paused;

  return (
    <main className="atlas-page">
      <section className="hero-shell">
        <div className="hero-copy reveal delay-1">
          <p className="hero-kicker">{pick(uiText.heroKicker, lang)}</p>
          <h1>{pick(uiText.heroTitle, lang)}</h1>
          <p className="hero-summary">{pick(uiText.heroSummary, lang)}</p>

          <div className="hero-flow">
            {pick(uiText.heroFlow, lang).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="hero-panel reveal delay-2">
          <div className="controls-panel">
            <div className="control-block">
              <span className="control-label">{pick(uiText.languageLabel, lang)}</span>
              <div className="chip-row">
                {(["ru", "en"] as Lang[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`chip-button ${lang === option ? "is-active" : ""}`}
                    onClick={() => setLang(option)}
                  >
                    {option.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-block">
              <span className="control-label">{labels.mode}</span>
              <div className="chip-row">
                <button
                  type="button"
                  className={`chip-button ${tab === "description" ? "is-active" : ""}`}
                  onClick={() => setTab("description")}
                >
                  {pick(uiText.tabDescription, lang)}
                </button>
                <button
                  type="button"
                  className={`chip-button ${tab === "map" ? "is-active" : ""}`}
                  onClick={() => setTab("map")}
                >
                  {pick(uiText.tabMap, lang)}
                </button>
                <button
                  type="button"
                  className={`chip-button ${tab === "field" ? "is-active" : ""}`}
                  onClick={() => setTab("field")}
                >
                  {labels.fieldTab}
                </button>
              </div>
            </div>
          </div>

          <div className="hero-stat-grid">
            {overviewStats.map((stat) => (
              <article key={`${stat.value}-${pick(stat.label, lang)}`} className="hero-stat-card">
                <p>{pick(stat.label, lang)}</p>
                <h3>{stat.value}</h3>
                <span>{pick(stat.note, lang)}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mode-shell">
        <header className="mode-header">
          <div>
            <p className="section-tag">
              {tab === "description"
                ? pick(uiText.descriptionTag, lang)
                : tab === "map"
                  ? pick(uiText.mapTag, lang)
                  : labels.fieldTag}
            </p>
            <h2>
              {tab === "description"
                ? pick(uiText.descriptionTitle, lang)
                : tab === "map"
                  ? pick(uiText.mapTitle, lang)
                  : labels.fieldTitle}
            </h2>
            <p>
              {tab === "description"
                ? pick(uiText.descriptionBody, lang)
                : tab === "map"
                  ? pick(uiText.mapBody, lang)
                  : labels.fieldBody}
            </p>
          </div>
        </header>

        {tab === "description" ? (
          <DescriptionView lang={lang} />
        ) : tab === "field" ? (
          <FieldView
            activeInputs={activeInputs}
            activeOperations={activeOperations}
            activeOutputs={activeOutputs}
            activePhase={activePhase}
            activeStep={activeStep}
            activeStepIndex={activeStepIndex}
            completion={completion}
            goToStepIndex={goToStepIndex}
            handlePause={handlePause}
            handleReset={handleReset}
            handleStart={handleStart}
            isFieldActive={isFieldActive}
            isRunning={isRunning}
            jumpToStep={jumpToStep}
            labels={labels}
            lang={lang}
            boardStatus={boardStatus}
          />
        ) : (
          <MapView
            activeInputs={activeInputs}
            activeOperations={activeOperations}
            activeOutputs={activeOutputs}
            activePhase={activePhase}
            activeStep={activeStep}
            activeStepIndex={activeStepIndex}
            boardStatus={boardStatus}
            completion={completion}
            goToStepIndex={goToStepIndex}
            handlePause={handlePause}
            handleReset={handleReset}
            handleStart={handleStart}
            isRunning={isRunning}
            labels={labels}
            lang={lang}
            phaseGroups={phaseGroups}
            phaseLookup={phaseLookup}
            setStep={setStep}
          />
        )}
      </section>
    </main>
  );
}

function DescriptionView({ lang }: { lang: Lang }) {
  return (
    <div className="description-stack">
      <section className="intro-grid">
        {introCards.map((card, index) => (
          <article key={`${index}-${pick(card.title, lang)}`} className={`intro-card reveal delay-${(index % 3) + 1}`}>
            <h3>{pick(card.title, lang)}</h3>
            <p>{pick(card.body, lang)}</p>
          </article>
        ))}
      </section>

      <section className="description-grid">
        {descriptionSections.map((section, index) => (
          <article key={section.id} className={`description-card reveal delay-${(index % 3) + 1}`}>
            <p className="description-tag">{pick(section.tag, lang)}</p>
            <h3>{pick(section.title, lang)}</h3>
            <p>{pick(section.body, lang)}</p>
            <ul>
              {pick(section.bullets, lang).map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="diagram-section">
        <div className="section-heading">
          <p className="section-tag">{pick(uiText.diagramsTag, lang)}</p>
          <h2>{pick(uiText.diagramsTitle, lang)}</h2>
          <p>{pick(uiText.diagramsBody, lang)}</p>
        </div>

        <div className="diagram-grid">
          {diagrams.map((diagram, index) => (
            <figure key={`${diagram.image}-${index}`} className={`diagram-card reveal delay-${(index % 2) + 1}`}>
              <div className="diagram-frame">
                <img src={diagram.image} alt={pick(diagram.title, lang)} />
              </div>
              <figcaption>
                <h3>{pick(diagram.title, lang)}</h3>
                <p>{pick(diagram.caption, lang)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="training-section">
        <div className="section-heading">
          <p className="section-tag">{pick(uiText.trainingTag, lang)}</p>
          <h2>{pick(uiText.trainingTitle, lang)}</h2>
        </div>

        <div className="training-grid">
          {trainingCards.map((card, index) => (
            <article key={`${index}-${pick(card.title, lang)}`} className={`training-card reveal delay-${(index % 4) + 1}`}>
              <h3>{pick(card.title, lang)}</h3>
              <p>{pick(card.body, lang)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="takeaways-section">
        <div className="section-heading">
          <p className="section-tag">{pick(uiText.takeawaysTag, lang)}</p>
          <h2>{pick(uiText.takeawaysTitle, lang)}</h2>
        </div>

        <div className="takeaways-grid">
          {pick(takeaways, lang).map((item) => (
            <article key={item} className="takeaway-card">
              <span />
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

type SharedViewProps = {
  activeInputs: string[];
  activeOperations: string[];
  activeOutputs: string[];
  activePhase: (typeof conveyorPhases)[number];
  activeStep: ArchitectureStep;
  activeStepIndex: number;
  boardStatus?: string;
  completion?: number;
  goToStepIndex: (index: number) => void;
  handlePause?: () => void;
  handleReset?: () => void;
  handleStart?: () => void;
  isRunning?: boolean;
  labels: Record<string, string>;
  lang: Lang;
};

type FieldViewProps = SharedViewProps & {
  isFieldActive: (ids: string[]) => boolean;
  jumpToStep: (id: string) => void;
};

function FieldView({
  activeInputs,
  activeOperations,
  activeOutputs,
  activePhase,
  activeStep,
  activeStepIndex,
  goToStepIndex,
  handlePause,
  handleReset,
  handleStart,
  isFieldActive,
  isRunning,
  jumpToStep,
  labels,
  lang
}: FieldViewProps) {
  return (
    <div className="field-stack">
      <section className="architecture-field-shell reveal delay-1">
        <div className="field-toolbar">
          <div>
            <p className="section-tag">{labels.fieldTag}</p>
            <h2>{labels.fieldTitle}</h2>
            <p>{labels.fieldBody}</p>
          </div>

          <div className="machine-button-row">
            <button type="button" className="machine-button is-primary" onClick={handleStart}>
              {labels.start}
            </button>
            <button type="button" className="machine-button" onClick={handlePause}>
              {labels.pause}
            </button>
            <button type="button" className="machine-button" onClick={handleReset}>
              {labels.reset}
            </button>
          </div>
        </div>

        <div className={`architecture-field ${isRunning ? "is-running" : ""}`}>
          <div className="field-grid-bg" />
          <div className="field-packet-stream">
            <span className="field-packet packet-one" />
            <span className="field-packet packet-two" />
            <span className="field-packet packet-three" />
          </div>

          <div className="field-main-flow">
            <FieldColumn title={labels.data} index="01">
              <FieldBlock id="raw-csv" kind="data" isFieldActive={isFieldActive} jumpToStep={jumpToStep} lang={lang} tag="CSV" />
              <div className="field-arrow-down" />
              <FieldBlock id="scenario-rebuild" kind="data" isFieldActive={isFieldActive} jumpToStep={jumpToStep} lang={lang} tag="scenario_id" />
            </FieldColumn>

            <div className="field-bridge" />

            <FieldColumn title={labels.chemistry} index="02">
              <FieldBlock
                id="fallback-ladder"
                kind="recovery"
                isFieldActive={isFieldActive}
                jumpToStep={jumpToStep}
                lang={lang}
                tag="fallback ladder"
                overrideText="exact -> typical -> component -> family -> global"
              />
              <div className="field-arrow-down" />
              <FieldBlock id="source-aware-matrix" kind="recovery" isFieldActive={isFieldActive} jumpToStep={jumpToStep} lang={lang} tag="source masks" />
            </FieldColumn>

            <div className="field-bridge" />

            <FieldColumn title={labels.token} index="03" className="wide-column">
              <FieldBlock id="component-token" kind="token" isFieldActive={isFieldActive} jumpToStep={jumpToStep} lang={lang} tag="component row" />
              <div className="token-branch-grid">
                {["ID embeddings", "Numeric MLP", "Char CNN"].map((label) => (
                  <button
                    key={label}
                    type="button"
                    className={`field-mini-block ${isFieldActive(["token-branches"]) ? "is-active" : ""}`}
                    onClick={() => jumpToStep("token-branches")}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </FieldColumn>

            <div className="field-bridge" />

            <FieldColumn title="Recipe encoder" index="04" className="transformer-column">
              <FieldBlock
                id="global-features"
                kind="global"
                isFieldActive={isFieldActive}
                jumpToStep={jumpToStep}
                lang={lang}
                tag="global vector"
                overrideText="T, time, biofuel, catalyst, severity, family shares"
              />
              <div className="field-arrow-down" />
              <FieldBlock
                id="film-conditioning"
                kind="film"
                isFieldActive={isFieldActive}
                jumpToStep={jumpToStep}
                lang={lang}
                tag="FiLM"
                overrideText="token' = gamma(global) * token + beta(global)"
              />
              <div className="transformer-loop">
                <span>Nx</span>
                {["Multi-Head Attention", "Add & Norm", "Feed Forward", "Add & Norm"].map((label, index) => (
                  <button
                    key={`${label}-${index}`}
                    type="button"
                    className={`transformer-layer ${
                      label.includes("Attention") ? "attention-layer" : label.includes("Feed") ? "ff-layer" : "norm-layer"
                    } ${isFieldActive(["transformer"]) ? "is-active" : ""}`}
                    onClick={() => jumpToStep("transformer")}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </FieldColumn>

            <div className="field-bridge" />

            <FieldColumn title={labels.output} index="05">
              <FieldBlock
                id="multi-pooling"
                kind="pool"
                isFieldActive={isFieldActive}
                jumpToStep={jumpToStep}
                lang={lang}
                tag="multi-pooling"
                overrideText="mean + max + mass-weighted + attention"
              />
              <div className="field-arrow-down" />
              <FieldBlock
                id="moe-head"
                kind="moe"
                isFieldActive={isFieldActive}
                jumpToStep={jumpToStep}
                lang={lang}
                tag="5 experts"
                overrideText="Delta KV100 + Oxidation EOT"
              />
            </FieldColumn>
          </div>

          <div className="field-training-rail">
            <TrainingNode id="loss" label="Loss" isFieldActive={isFieldActive} jumpToStep={jumpToStep} />
            <div className="training-arrow" />
            <TrainingNode id="fold-training" label="AdamW + AMP + Early stopping" isFieldActive={isFieldActive} jumpToStep={jumpToStep} />
            <div className="training-arrow" />
            <TrainingNode id="oof-submission" label="OOF + seeds + submission.csv" isFieldActive={isFieldActive} jumpToStep={jumpToStep} />
          </div>
        </div>
      </section>

      <section className="map-layout field-detail-layout">
        <DetailPanel
          activeInputs={activeInputs}
          activeOperations={activeOperations}
          activeOutputs={activeOutputs}
          activePhase={activePhase}
          activeStep={activeStep}
          activeStepIndex={activeStepIndex}
          compact
          goToStepIndex={goToStepIndex}
          lang={lang}
          labels={labels}
        />
      </section>
    </div>
  );
}

function FieldColumn({
  children,
  className = "",
  index,
  title
}: {
  children: React.ReactNode;
  className?: string;
  index: string;
  title: string;
}) {
  return (
    <div className={`field-column ${className}`}>
      <div className="field-column-title">
        <span>{index}</span>
        <strong>{title}</strong>
      </div>
      {children}
    </div>
  );
}

function FieldBlock({
  id,
  isFieldActive,
  jumpToStep,
  kind,
  lang,
  overrideText,
  tag
}: {
  id: string;
  isFieldActive: (ids: string[]) => boolean;
  jumpToStep: (id: string) => void;
  kind: string;
  lang: Lang;
  overrideText?: string;
  tag: string;
}) {
  const step = architectureSteps.find((item) => item.id === id) ?? architectureSteps[0];

  return (
    <button
      type="button"
      className={`field-block ${kind}-block ${isFieldActive([id]) ? "is-active" : ""}`}
      onClick={() => jumpToStep(id)}
    >
      <small>{tag}</small>
      <strong>{pick(step.title, lang)}</strong>
      <p>{overrideText ?? pick(step.teaser, lang)}</p>
    </button>
  );
}

function TrainingNode({
  id,
  isFieldActive,
  jumpToStep,
  label
}: {
  id: string;
  isFieldActive: (ids: string[]) => boolean;
  jumpToStep: (id: string) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      className={`training-node ${isFieldActive([id]) ? "is-active" : ""}`}
      onClick={() => jumpToStep(id)}
    >
      {label}
    </button>
  );
}

type MapViewProps = SharedViewProps & {
  phaseGroups: Array<(typeof conveyorPhases)[number] & { steps: ArchitectureStep[] }>;
  phaseLookup: Record<string, (typeof conveyorPhases)[number]>;
  setStep: (step: ArchitectureStep) => void;
};

function MapView({
  activeInputs,
  activeOperations,
  activeOutputs,
  activePhase,
  activeStep,
  activeStepIndex,
  boardStatus,
  completion = 0,
  goToStepIndex,
  handlePause,
  handleReset,
  handleStart,
  isRunning,
  labels,
  lang,
  phaseGroups,
  phaseLookup,
  setStep
}: MapViewProps) {
  return (
    <div className="map-stack">
      <section className="machine-shell reveal delay-1">
        <div className="section-heading">
          <p className="section-tag">{labels.liveTag}</p>
          <h2>{labels.liveTitle}</h2>
          <p>{labels.liveBody}</p>
        </div>

        <div className="machine-controls">
          <div className="machine-status">
            <span className={`status-dot ${isRunning ? "is-running" : activeStepIndex === architectureSteps.length - 1 ? "is-complete" : ""}`} />
            <strong>{boardStatus}</strong>
            <small>
              {pick(uiText.stageCounter, lang)} {activeStepIndex + 1} / {architectureSteps.length}
            </small>
          </div>

          <div className="machine-button-row">
            <button type="button" className="machine-button is-primary" onClick={handleStart}>
              {labels.start}
            </button>
            <button type="button" className="machine-button" onClick={handlePause}>
              {labels.pause}
            </button>
            <button type="button" className="machine-button" onClick={handleReset}>
              {labels.reset}
            </button>
          </div>
        </div>

        <div className={`machine-board ${isRunning ? "is-running" : ""}`}>
          <div className="machine-ambient glow-left" />
          <div className="machine-ambient glow-right" />
          <div className="machine-grid" />
          <div className="machine-track" />
          <div className="machine-track-progress" style={{ width: `${completion}%` }} />

          <div className="machine-stream">
            <span className="data-pod pod-1" />
            <span className="data-pod pod-2" />
            <span className="data-pod pod-3" />
            <span className="data-pod pod-4" />
          </div>

          <div className="machine-board-head">
            <div>
              <p className="section-tag">{labels.board}</p>
              <h3>{pick(activeStep.title, lang)}</h3>
              <p>{labels.clickHint}</p>
            </div>
            <div className="machine-phase-pill" style={{ "--phase-tone": activePhase.tone } as CSSProperties}>
              <span>{pick(activePhase.title, lang)}</span>
              <strong>{pick(activePhase.caption, lang)}</strong>
            </div>
          </div>

          <div className="machine-row">
            {architectureSteps.map((step, index) => {
              const phase = phaseLookup[step.phaseId];
              const isActive = step.id === activeStep.id;
              const isPast = index <= activeStepIndex;

              return (
                <button
                  key={step.id}
                  type="button"
                  className={`machine-node ${isActive ? "is-active" : ""} ${isPast ? "is-past" : ""}`}
                  style={{ "--node-tone": phase?.tone } as CSSProperties}
                  onClick={() => setStep(step)}
                >
                  <div className="machine-node-pin" />
                  <div className="machine-node-card">
                    <div className="machine-node-top">
                      <span>{index + 1}</span>
                      <small>{pick(step.phase, lang)}</small>
                    </div>
                    <h3>{pick(step.title, lang)}</h3>
                    <p>{pick(step.teaser, lang)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="transformation-stage reveal delay-2">
        <div className="transformation-header">
          <p className="section-tag">{labels.transformTag}</p>
          <h2>{pick(activeStep.title, lang)}</h2>
          <p>{pick(activeStep.purpose, lang)}</p>
        </div>

        <div className="transformation-flow">
          <article className="material-card material-input">
            <span>{labels.transformInput}</span>
            <h3>{activeInputs[0]}</h3>
            <p>{activeInputs.slice(1, 3).join(" • ") || pick(activeStep.phase, lang)}</p>
          </article>

          <div className="transformation-core">
            <div className="core-pulse pulse-1" />
            <div className="core-pulse pulse-2" />
            <div className="core-shell">
              <span>{labels.transformEngine}</span>
              <h3>{activeOperations[0]}</h3>
              <p>{pick(activeStep.tensorView, lang)}</p>
            </div>
          </div>

          <article className="material-card material-output">
            <span>{labels.transformOutput}</span>
            <h3>{activeOutputs[0]}</h3>
            <p>{activeOutputs.slice(1, 3).join(" • ") || pick(activePhase.caption, lang)}</p>
          </article>
        </div>
      </section>

      <section className="phase-strip-shell">
        <div className="phase-strip-heading">
          <p className="section-tag">{pick(uiText.phaseLabel, lang)}</p>
        </div>

        <div className="phase-strip">
          {phaseGroups.map((phase, index) => (
            <button
              key={phase.id}
              type="button"
              className={`phase-card ${phase.id === activeStep.phaseId ? "is-active" : ""}`}
              style={{ "--phase-tone": phase.tone } as CSSProperties}
              onClick={() => setStep(phase.steps[0])}
            >
              <div className="phase-card-top">
                <span>{index + 1}</span>
                <strong>{pick(phase.title, lang)}</strong>
              </div>
              <p>{pick(phase.caption, lang)}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="map-layout">
        <div className="step-column">
          <div className="step-column-heading">
            <p className="section-tag">{pick(uiText.stepLabel, lang)}</p>
          </div>

          {phaseGroups.map((phase) => (
            <div key={phase.id} className="phase-group">
              <div className="phase-group-header" style={{ "--phase-tone": phase.tone } as CSSProperties}>
                <strong>{pick(phase.title, lang)}</strong>
                <span>{phase.steps.length}</span>
              </div>

              <div className="step-rail">
                {phase.steps.map((step) => {
                  const absoluteIndex = architectureSteps.findIndex((candidate) => candidate.id === step.id);

                  return (
                    <button
                      key={step.id}
                      type="button"
                      className={`step-card ${step.id === activeStep.id ? "is-active" : ""}`}
                      onMouseEnter={() => setStep(step)}
                      onFocus={() => setStep(step)}
                      onClick={() => setStep(step)}
                    >
                      <div className="step-card-top">
                        <span>
                          {pick(uiText.stageCounter, lang)} {absoluteIndex + 1}
                        </span>
                        <strong>{step.eyebrow}</strong>
                      </div>
                      <h3>{pick(step.title, lang)}</h3>
                      <p>{pick(step.teaser, lang)}</p>
                      <small>{pick(step.phase, lang)}</small>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <DetailPanel
          activeInputs={activeInputs}
          activeOperations={activeOperations}
          activeOutputs={activeOutputs}
          activePhase={activePhase}
          activeStep={activeStep}
          activeStepIndex={activeStepIndex}
          goToStepIndex={goToStepIndex}
          lang={lang}
          labels={labels}
        />
      </section>
    </div>
  );
}

function DetailPanel({
  activeInputs,
  activeOperations,
  activeOutputs,
  activePhase,
  activeStep,
  activeStepIndex,
  compact = false,
  goToStepIndex,
  labels,
  lang
}: SharedViewProps & { compact?: boolean }) {
  return (
    <aside className="detail-panel">
      <div className="detail-shell">
        <div className="detail-progress" style={{ "--phase-tone": activePhase.tone } as CSSProperties}>
          <div>
            <p>
              {pick(uiText.stageCounter, lang)} {activeStepIndex + 1} / {architectureSteps.length}
            </p>
            <h3>{pick(activeStep.title, lang)}</h3>
            <span>{pick(activeStep.phase, lang)}</span>
          </div>

          <div className="detail-nav">
            <button
              type="button"
              className="nav-button"
              onClick={() => goToStepIndex(activeStepIndex - 1)}
              disabled={activeStepIndex === 0}
            >
              {pick(uiText.previous, lang)}
            </button>
            <button
              type="button"
              className="nav-button"
              onClick={() => goToStepIndex(activeStepIndex + 1)}
              disabled={activeStepIndex === architectureSteps.length - 1}
            >
              {pick(uiText.next, lang)}
            </button>
          </div>
        </div>

        <div className="detail-copy">
          <section className="detail-block detail-purpose">
            <h4>{pick(uiText.detailsPurpose, lang)}</h4>
            <p>{pick(activeStep.purpose, lang)}</p>
          </section>

          {!compact ? (
            <section className="detail-io-grid">
              <article className="detail-block">
                <h4>{pick(uiText.detailsInputs, lang)}</h4>
                <ul>
                  {activeInputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-block">
                <h4>{pick(uiText.detailsOutputs, lang)}</h4>
                <ul>
                  {activeOutputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </section>
          ) : null}

          <section className="conveyor-mini">
            <div className="conveyor-node is-input">
              <span>IN</span>
              <p>{activeInputs[0]}</p>
            </div>
            <div className="conveyor-arrow" />
            <div className="conveyor-node is-process">
              <span>CORE</span>
              <p>{activeOperations[0]}</p>
            </div>
            <div className="conveyor-arrow" />
            <div className="conveyor-node is-output">
              <span>OUT</span>
              <p>{activeOutputs[0]}</p>
            </div>
          </section>

          {!compact ? (
            <>
              <section className="detail-block">
                <h4>{pick(uiText.detailsOperations, lang)}</h4>
                <ul>
                  {activeOperations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="detail-block detail-why">
                <h4>{pick(uiText.detailsWhy, lang)}</h4>
                <ul>
                  {pick(activeStep.whyThisFitsDataset, lang).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </>
          ) : null}

          <section className="detail-block detail-tensor">
            <h4>{pick(uiText.detailsTensor, lang)}</h4>
            <p>{pick(activeStep.tensorView, lang)}</p>
          </section>

          {activeStep.trainRole ? (
            <section className="detail-block detail-train">
              <h4>{pick(uiText.detailsTrainRole, lang)}</h4>
              <p>{pick(activeStep.trainRole, lang)}</p>
            </section>
          ) : null}

          {activeStep.formula ? (
            <section className="detail-block detail-formula">
              <h4>{pick(uiText.detailsFormula, lang)}</h4>
              <pre>{pick(activeStep.formula, lang)}</pre>
            </section>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
