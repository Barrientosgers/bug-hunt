export const QUEST_STEPS = [
  { id: 'briefing', label: 'Briefing' },
  { id: 'journal', label: 'Journal' },
  { id: 'debug', label: 'Debug' },
  { id: 'review', label: 'Review' },
  { id: 'reward', label: 'Reward' },
] as const

/** A step id, or 'complete' once the bug is solved and every step is done. */
export type QuestStepId = (typeof QUEST_STEPS)[number]['id'] | 'complete'

export type StepState = 'done' | 'current' | 'todo'

/** Where one step stands. 'complete' is past the last step, so every step is done. */
export function stepState(index: number, current: QuestStepId): StepState {
  const currentIndex =
    current === 'complete'
      ? QUEST_STEPS.length
      : QUEST_STEPS.findIndex((step) => step.id === current)
  return index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'todo'
}
