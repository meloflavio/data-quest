import { GameState, Action, OutputEntry } from '../../engine/types';
import { checkWinCondition, nextExpected } from '../../engine/utils';

/**
 * Stack (LIFO) mechanics.
 *
 * PUSH_FROM_HAND → move item from hand to TOP of stack (index 0)
 * POP_TO_OUTPUT  → remove top of stack, compare to next goal item
 *
 * KEY LEARNING: To output items in order [A, B, C], you must PUSH in [C, B, A]
 *               because the stack reverses the order! (LIFO)
 */
export function processStackAction(state: GameState, action: Action): GameState {
  // ── PUSH FROM HAND ────────────────────────────────────────────────────────
  if (action.type === 'PUSH_FROM_HAND') {
    const idx = state.hand.findIndex((i) => i.id === action.itemId);
    if (idx === -1) return state;

    const item = state.hand[idx];
    const newHand = state.hand.filter((_, i) => i !== idx);

    return {
      ...state,
      hand: newHand,
      structureData: [item, ...state.structureData], // LIFO: add to top (front)
      moves: state.moves + 1,
      feedback: 'none',
    };
  }

  // ── POP TO OUTPUT ─────────────────────────────────────────────────────────
  if (action.type === 'POP_TO_OUTPUT') {
    if (state.structureData.length === 0) {
      return { ...state, feedback: 'wrong' };
    }

    // LIFO: remove from top (front of array)
    const [removed, ...remaining] = state.structureData;
    const expected = nextExpected(state);
    const isCorrect = !!expected && removed.value === expected.value;

    const newEntry: OutputEntry = { item: removed, correct: isCorrect };
    const newOutputBay = [...state.outputBay, newEntry];
    const newCorrectCount = isCorrect ? state.correctOutputCount + 1 : state.correctOutputCount;
    const newScore = isCorrect ? state.score + 10 : Math.max(0, state.score - 5);
    const newMoves = state.moves + 1;

    const newState: GameState = {
      ...state,
      structureData: remaining,
      outputBay: newOutputBay,
      correctOutputCount: newCorrectCount,
      score: newScore,
      moves: newMoves,
      feedback: isCorrect ? 'correct' : 'wrong',
      lastOutputItem: removed,
    };

    // Check win
    if (checkWinCondition(newState)) {
      return { ...newState, status: 'won' };
    }
    // Check loss by moves
    if (newState.maxMoves !== undefined && newMoves >= newState.maxMoves) {
      return { ...newState, status: 'lost' };
    }

    return newState;
  }

  return state;
}
