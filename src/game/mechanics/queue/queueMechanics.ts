import { GameState, Action, OutputEntry } from '../../engine/types';
import { checkWinCondition, nextExpected } from '../../engine/utils';

/**
 * Queue (FIFO) mechanics.
 *
 * ENQUEUE_FROM_HAND → move item from hand to back of queue (no correctness check)
 * DEQUEUE_TO_OUTPUT → remove front of queue, compare to next goal item
 */
export function processQueueAction(state: GameState, action: Action): GameState {
  // ── ENQUEUE FROM HAND ─────────────────────────────────────────────────────
  if (action.type === 'ENQUEUE_FROM_HAND') {
    const idx = state.hand.findIndex((i) => i.id === action.itemId);
    if (idx === -1) return state;

    const item = state.hand[idx];
    const newHand = state.hand.filter((_, i) => i !== idx);

    return {
      ...state,
      hand: newHand,
      structureData: [...state.structureData, item], // FIFO: add to back
      moves: state.moves + 1,
      feedback: 'none',
    };
  }

  // ── DEQUEUE TO OUTPUT ─────────────────────────────────────────────────────
  if (action.type === 'DEQUEUE_TO_OUTPUT') {
    if (state.structureData.length === 0) {
      return { ...state, feedback: 'wrong' };
    }

    // FIFO: remove from front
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
