import styles from "../styles/BuildOrder.module.css";
import { resourceInfo, typeIcons } from "../data/buildOrders";
import type { Step } from "../data/buildOrders";

interface StepCardProps {
  step: Step;
  type: "current" | "next";
}

const StepCard = ({ step, type }: StepCardProps) => {
  const isCurrent = type === "current";
  const resource = step.resource || "default";
  const { icon: resourceIcon, cardClass: resourceCardClass } =
    resourceInfo[resource] || resourceInfo.default;
  const typeIcon = typeIcons[step.type] || typeIcons.default;

  return (
    <article
      className={`${styles.stepCard} ${
        isCurrent ? styles.currentStep : styles.nextStep
      } ${resourceCardClass}`}
      aria-current={isCurrent ? "step" : undefined}
    >
      <header className={styles.stepHeader}>
        <span
          className={`${styles.stepIndicator} ${
            isCurrent ? styles.stepIndicatorCurrent : styles.stepIndicatorNext
          }`}
          aria-hidden="true"
        />
        <h2 className={styles.stepTitle}>
          {isCurrent ? "PASO ACTUAL" : "PRÓXIMO PASO"}
        </h2>
        <span className={styles.typeIcon} aria-hidden="true">
          {typeIcon}
        </span>
      </header>
      <div className={styles.stepContent}>
        <div className={styles.populationInfo}>
          <span className={styles.populationIcon} aria-hidden="true">
            {resourceIcon}
          </span>
          <span className={styles.populationLabel}>Aldeano</span>
          <strong className={styles.populationValue}>
            {step.villager ?? "—"}
          </strong>
          {isCurrent && (
            <>
              <span className={styles.populationLabel}>Población</span>
              <strong className={styles.populationValue}>
                {step.pop ?? "—"}
              </strong>
            </>
          )}
        </div>
        <p className={styles.stepDescription}>{step.description}</p>
      </div>
    </article>
  );
};

export default StepCard;
