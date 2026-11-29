import styles from './QuestBar.module.css'
import { QUEST_STEPS, stepState, type QuestStepId } from './questSteps.ts'

/** Shows where the player is in the bug hunt. State is never shown by color alone. */
export function QuestBar({ current }: { current: QuestStepId }) {
  return (
    <nav aria-label="Quest progress">
      <ol className={styles.bar}>
        {QUEST_STEPS.map((step, index) => {
          const state = stepState(index, current)
          return (
            <li
              key={step.id}
              className={styles.step}
              data-state={state}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              <span className={styles.dot} aria-hidden="true">
                {state === 'done' ? '✓' : index + 1}
              </span>
              <span className={styles.label}>{step.label}</span>
              {state === 'done' && <span className={styles.sr}>(done)</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
