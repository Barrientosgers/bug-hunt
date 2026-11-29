import { describe, expect, it } from 'vitest'
import { stepState } from './questSteps.ts'

describe('stepState', () => {
  it('marks earlier steps done, the current one current, later ones todo', () => {
    expect([0, 1, 2, 3, 4].map((i) => stepState(i, 'debug'))).toEqual([
      'done',
      'done',
      'current',
      'todo',
      'todo',
    ])
  })

  it('marks every step done once the bug is complete, including Reward', () => {
    expect([0, 1, 2, 3, 4].map((i) => stepState(i, 'complete'))).toEqual(
      Array(5).fill('done'),
    )
  })
})
