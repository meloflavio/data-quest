import { GameState, Action } from './types';
import { processQueueAction } from '../mechanics/queue/queueMechanics';
import { processStackAction } from '../mechanics/stack/stackMechanics';

/**
 * Main game reducer — delegates to structure-specific mechanics.
 */
export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'ENQUEUE_FROM_HAND':
    case 'DEQUEUE_TO_OUTPUT':
      return processQueueAction(state, action);

    case 'PUSH_FROM_HAND':
    case 'POP_TO_OUTPUT':
      return processStackAction(state, action);

    case 'SET_FEEDBACK':
      return { ...state, feedback: action.feedback };

    case 'TICK':
      if (state.status !== 'playing') return state;
      return { ...state, timeElapsed: state.timeElapsed + 1 };

    default:
      return state;
  }
}
