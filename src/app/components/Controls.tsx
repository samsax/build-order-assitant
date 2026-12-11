import styles from "../styles/BuildOrder.module.css";
import type { BuildOrder } from "../data/buildOrders";

interface ControlsProps {
  isRunning: boolean;
  isElectron: boolean;
  stepIndex: number;
  build: BuildOrder;
  onStart: () => void;
  onPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
}

const Controls = ({
  isRunning,
  isElectron,
  stepIndex,
  build,
  onStart,
  onPause,
  onPrev,
  onNext,
  onReset,
}: ControlsProps) => (
  <div
    className={styles.controlsContainer}
    role="group"
    aria-label="Controles de partida"
  >
    <button
      type="button"
      onClick={isRunning ? onPause : onStart}
      className={`${styles.button} ${
        isRunning ? styles.buttonPause : styles.buttonStart
      }`}
      aria-keyshortcuts={isElectron ? (isRunning ? "F7" : "F6") : undefined}
    >
      <span className={styles.buttonIcon} aria-hidden="true">
        {isRunning ? "Ⅱ" : "▶"}
      </span>
      <span>{isRunning ? "Pausar" : "Iniciar"}</span>
      {isElectron && <kbd>F{isRunning ? "7" : "6"}</kbd>}
    </button>
    <button
      type="button"
      onClick={onPrev}
      disabled={stepIndex === 0}
      className={`${styles.button} ${styles.buttonControl}`}
    >
      <span className={styles.buttonIcon} aria-hidden="true">
        ‹
      </span>
      <span>Anterior</span>
    </button>
    <button
      type="button"
      onClick={onNext}
      disabled={stepIndex >= build.steps.length - 1}
      className={`${styles.button} ${styles.buttonControl}`}
      aria-keyshortcuts={isElectron ? "F8" : undefined}
    >
      <span className={styles.buttonIcon} aria-hidden="true">
        ›
      </span>
      <span>Siguiente</span>
      {isElectron && <kbd>F8</kbd>}
    </button>
    <button
      type="button"
      onClick={onReset}
      className={`${styles.button} ${styles.buttonReset}`}
      aria-keyshortcuts={isElectron ? "F9" : undefined}
    >
      <span className={styles.buttonIcon} aria-hidden="true">
        ↺
      </span>
      <span>Reiniciar</span>
      {isElectron && <kbd>F9</kbd>}
    </button>
  </div>
);

export default Controls;
