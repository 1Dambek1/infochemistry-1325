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

type Tab = "description" | "map";

const STEP_INTERVAL_MS = 1350;

const pick = <T,>(value: Localized<T>, lang: Lang): T => value[lang];

export function ArchitectureExplorer() {
  const [lang, setLang] = useState<Lang>("ru");
  const [tab, setTab] = useState<Tab>("map");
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
    setTab("map");
  };

  const goToStepIndex = (index: number) => {
    const bounded = Math.max(0, Math.min(index, architectureSteps.length - 1));
    setIsRunning(false);
    setActiveStepId(architectureSteps[bounded].id);
  };

  const handleStart = () => {
    if (isLastStep) {
      setActiveStepId(architectureSteps[0].id);
    }
    setTab("map");
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setActiveStepId(architectureSteps[0].id);
  };

  const liveTag = lang === "ru" ? "Живая карта" : "Live map";
  const liveTitle =
    lang === "ru"
      ? "Запусти конвейер и смотри, как данные проходят через всю архитектуру"
      : "Start the conveyor and watch data travel through the full architecture";
  const liveBody =
    lang === "ru"
      ? "Нажми Start: пакеты данных побегут по стрелкам, активный этап начнет переключаться сам, а справа будет видно, во что превращаются данные на каждом шаге."
      : "Press Start: data packets will run along the arrows, the active stage will advance automatically, and the detail view will show how the data changes at each step.";
  const runningLabel = lang === "ru" ? "Идет прогон" : "Run in progress";
  const pausedLabel = lang === "ru" ? "Пауза" : "Paused";
  const completedLabel = lang === "ru" ? "Прогон завершен" : "Run complete";
  const startLabel = lang === "ru" ? "Запустить" : "Start";
  const pauseLabel = lang === "ru" ? "Пауза" : "Pause";
  const resetLabel = lang === "ru" ? "Сброс" : "Reset";
  const stageBoardLabel = lang === "ru" ? "Board всех стадий" : "Full stage board";
  const clickHint =
    lang === "ru"
      ? "Можно кликать по любому узлу, чтобы вручную переключиться на нужную стадию."
      : "You can click any node to jump manually to that stage.";
  const transformTag = lang === "ru" ? "Текущая трансформация" : "Current transformation";
  const transformInput = lang === "ru" ? "Что вошло" : "What came in";
  const transformEngine = lang === "ru" ? "Что сделал блок" : "What the block did";
  const transformOutput = lang === "ru" ? "Что вышло" : "What came out";
  const boardStatus = isRunning ? runningLabel : isLastStep ? completedLabel : pausedLabel;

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
              <span className="control-label">Mode</span>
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
              {tab === "description" ? pick(uiText.descriptionTag, lang) : pick(uiText.mapTag, lang)}
            </p>
            <h2>
              {tab === "description"
                ? pick(uiText.descriptionTitle, lang)
                : pick(uiText.mapTitle, lang)}
            </h2>
            <p>
              {tab === "description"
                ? pick(uiText.descriptionBody, lang)
                : pick(uiText.mapBody, lang)}
            </p>
          </div>
        </header>

        {tab === "description" ? (
          <div className="description-stack">
            <section className="intro-grid">
              {introCards.map((card, index) => (
                <article
                  key={`${index}-${pick(card.title, lang)}`}
                  className={`intro-card reveal delay-${(index % 3) + 1}`}
                >
                  <h3>{pick(card.title, lang)}</h3>
                  <p>{pick(card.body, lang)}</p>
                </article>
              ))}
            </section>

            <section className="description-grid">
              {descriptionSections.map((section, index) => (
                <article
                  key={section.id}
                  className={`description-card reveal delay-${(index % 3) + 1}`}
                >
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
                  <figure
                    key={`${diagram.image}-${index}`}
                    className={`diagram-card reveal delay-${(index % 2) + 1}`}
                  >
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
                  <article
                    key={`${index}-${pick(card.title, lang)}`}
                    className={`training-card reveal delay-${(index % 4) + 1}`}
                  >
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
        ) : (
          <div className="map-stack">
            <section className="machine-shell reveal delay-1">
              <div className="section-heading">
                <p className="section-tag">{liveTag}</p>
                <h2>{liveTitle}</h2>
                <p>{liveBody}</p>
              </div>

              <div className="machine-controls">
                <div className="machine-status">
                  <span className={`status-dot ${isRunning ? "is-running" : isLastStep ? "is-complete" : ""}`} />
                  <strong>{boardStatus}</strong>
                  <small>
                    {pick(uiText.stageCounter, lang)} {activeStepIndex + 1} / {architectureSteps.length}
                  </small>
                </div>

                <div className="machine-button-row">
                  <button type="button" className="machine-button is-primary" onClick={handleStart}>
                    {startLabel}
                  </button>
                  <button type="button" className="machine-button" onClick={handlePause}>
                    {pauseLabel}
                  </button>
                  <button type="button" className="machine-button" onClick={handleReset}>
                    {resetLabel}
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
                    <p className="section-tag">{stageBoardLabel}</p>
                    <h3>{pick(activeStep.title, lang)}</h3>
                    <p>{clickHint}</p>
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
                <p className="section-tag">{transformTag}</p>
                <h2>{pick(activeStep.title, lang)}</h2>
                <p>{pick(activeStep.purpose, lang)}</p>
              </div>

              <div className="transformation-flow">
                <article className="material-card material-input">
                  <span>{transformInput}</span>
                  <h3>{activeInputs[0]}</h3>
                  <p>{activeInputs.slice(1, 3).join(" • ") || pick(activeStep.phase, lang)}</p>
                </article>

                <div className="transformation-core">
                  <div className="core-pulse pulse-1" />
                  <div className="core-pulse pulse-2" />
                  <div className="core-shell">
                    <span>{transformEngine}</span>
                    <h3>{activeOperations[0]}</h3>
                    <p>{pick(activeStep.tensorView, lang)}</p>
                  </div>
                </div>

                <article className="material-card material-output">
                  <span>{transformOutput}</span>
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
                {phaseGroups.map((phase, index) => {
                  const isActive = phase.id === activeStep.phaseId;

                  return (
                    <button
                      key={phase.id}
                      type="button"
                      className={`phase-card ${isActive ? "is-active" : ""}`}
                      style={{ "--phase-tone": phase.tone } as CSSProperties}
                      onClick={() => setStep(phase.steps[0])}
                    >
                      <div className="phase-card-top">
                        <span>{index + 1}</span>
                        <strong>{pick(phase.title, lang)}</strong>
                      </div>
                      <p>{pick(phase.caption, lang)}</p>
                    </button>
                  );
                })}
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

                    <section className="conveyor-mini">
                      <div className="conveyor-node is-input">
                        <span>IN</span>
                        <p>{activeInputs[0]}</p>
                      </div>
                      <div className="conveyor-arrow" />
                      <div className="conveyor-node is-process">
                        <span>CORE</span>
                        <p>{pick(activeStep.teaser, lang)}</p>
                      </div>
                      <div className="conveyor-arrow" />
                      <div className="conveyor-node is-output">
                        <span>OUT</span>
                        <p>{activeOutputs[0]}</p>
                      </div>
                    </section>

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

                    {activeStep.codeFocus ? (
                      <section className="detail-block detail-code">
                        <h4>{pick(uiText.detailsCode, lang)}</h4>
                        <p>{pick(activeStep.codeFocus, lang)}</p>
                      </section>
                    ) : null}
                  </div>
                </div>
              </aside>
            </section>
          </div>
        )}
      </section>
    </main>
  );
}
