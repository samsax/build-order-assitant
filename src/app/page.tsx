"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { buildOrders } from "./data/buildOrders";
import styles from "./styles/BuildOrder.module.css";
import Controls from "./components/Controls";
import StepCard from "./components/StepCard";
import { useBuildTimer } from "./hooks/useBuildTimer";

const STEP_DURATION = 25;
const GAME_SPEED = 1.7;
const TICK_INTERVAL_MS = 1000 / GAME_SPEED;

export default function BuildOrderAssistant() {
  const defaultBuildKey = Object.keys(buildOrders)[0] || "";
  const [selected, setSelected] = useState(defaultBuildKey);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepStartTime, setStepStartTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isElectron, setIsElectron] = useState(false);

  const build = buildOrders[selected];
  const step = build.steps[stepIndex];
  const nextStep = build.steps[stepIndex + 1];
  const progress = ((stepIndex + 1) / build.steps.length) * 100;

  const handleReset = useCallback(() => {
    setStepIndex(0);
    setSeconds(0);
    setIsRunning(false);
    setStepStartTime(0);
  }, []);

  const handleNext = useCallback(() => {
    if (stepIndex < build.steps.length - 1) {
      setStepIndex((previous) => previous + 1);
      setStepStartTime(seconds);
    }
  }, [build.steps.length, seconds, stepIndex]);

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((previous) => previous - 1);
      setStepStartTime(seconds);
    }
  };

  const electronActions = useRef({ handleNext, handleReset });

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    electronActions.current = { handleNext, handleReset };
  }, [handleNext, handleReset]);

  useEffect(() => {
    const electron = window.electron;
    setIsElectron(Boolean(electron));
    if (!electron) return;

    electron.on("start-build-order", () => setIsRunning(true));
    electron.on("pause-build-order", () => setIsRunning(false));
    electron.on("next-step", () => electronActions.current.handleNext());
    electron.on("reset-build-order", () => electronActions.current.handleReset());
  }, []);

  useBuildTimer(
    isRunning,
    () => {
      setSeconds((previousSeconds) => {
        const nextSeconds = previousSeconds + 1;
        const currentStepDuration = step?.duration ?? STEP_DURATION;

        if (
          nextSeconds - stepStartTime >= currentStepDuration &&
          stepIndex < build.steps.length - 1
        ) {
          setStepIndex((index) => index + 1);
          setStepStartTime(nextSeconds);
        }

        return nextSeconds;
      });
    },
    TICK_INTERVAL_MS
  );

  return (
    <div className={styles.container}>
      <div className={styles.dragBar} aria-hidden="true" />
      <header className={styles.header}>
        <div className={styles.brandGroup}>
          <span className={styles.brandMark} aria-hidden="true">
            II
          </span>
          <div className={styles.brandText}>
            <h1 className={styles.title}>Build Order Assistant</h1>
            <p className={styles.subtitle}>AGE OF EMPIRES II · STRATEGY COMPANION</p>
          </div>
        </div>
        <div className={styles.timerContainer}>
          <span className={styles.timerLabel}>TIEMPO DE PARTIDA</span>
          <time className={styles.timer} aria-label={`Tiempo ${formatTime(seconds)}`}>
            {formatTime(seconds)}
          </time>
          <span className={styles.stepCounter}>
            Paso {stepIndex + 1} de {build.steps.length}
          </span>
        </div>
      </header>

      <section className={styles.buildToolbar} aria-label="Configuración de build">
        <div className={styles.buildSelection}>
          <label className={styles.label} htmlFor="build-select">
            Orden de construcción
          </label>
          <select
            id="build-select"
            className={styles.select}
            value={selected}
            onChange={(event) => {
              setSelected(event.target.value);
              handleReset();
            }}
          >
            {Object.entries(buildOrders).map(([key, value]) => (
              <option key={key} value={key}>
                {value.name}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.progressContainer}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>Progreso</span>
            <span className={styles.progressValue}>{Math.round(progress)}%</span>
          </div>
          <div
            className={styles.progressBar}
            role="progressbar"
            aria-label="Progreso del build"
            aria-valuemin={0}
            aria-valuemax={build.steps.length}
            aria-valuenow={stepIndex + 1}
            aria-valuetext={`Paso ${stepIndex + 1} de ${build.steps.length}`}
          >
            <span
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      <main className={styles.mainContent}>
        <aside className={styles.leftPanel} aria-label="Controles de partida">
          <Controls
            isRunning={isRunning}
            isElectron={isElectron}
            stepIndex={stepIndex}
            build={build}
            onStart={() => setIsRunning(true)}
            onPause={() => setIsRunning(false)}
            onPrev={handlePrev}
            onNext={handleNext}
            onReset={handleReset}
          />
          <p className={styles.controlHint}>
            Sigue cada paso para mantener el ritmo de tu apertura.
          </p>
          {isElectron && (
            <p className={styles.overlayShortcut}>
              <kbd>F10</kbd>
              <span>Mostrar u ocultar el overlay</span>
            </p>
          )}
        </aside>

        <section className={styles.rightPanel} aria-label="Pasos del build">
          <StepCard step={step} type="current" />
          {nextStep && <StepCard step={nextStep} type="next" />}

          {stepIndex === build.steps.length - 1 && !isRunning && (
            <div className={`${styles.stepCard} ${styles.completedStep}`} role="status">
              <div className={styles.completionMessage}>
                <span className={styles.completionIcon} aria-hidden="true">
                  ★
                </span>
                <h2 className={styles.completionText}>
                  ¡Build order completado!
                </h2>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
