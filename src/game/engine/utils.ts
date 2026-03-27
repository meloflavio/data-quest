import { DataItem, GameState } from './types';

/**
 * Checks whether the player has successfully output all goal items in order.
 */
export function checkWinCondition(state: GameState): boolean {
  return state.correctOutputCount === state.goal.length;
}

/**
 * Returns the next expected output item (the one at the current goal position).
 */
export function nextExpected(state: GameState): DataItem | undefined {
  return state.goal[state.correctOutputCount];
}

/**
 * Creates a shuffled copy of an array (Fisher-Yates).
 */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
