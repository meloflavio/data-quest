import { SortGameState, SortAction, DataItem } from './types';

// ─── Win Condition ─────────────────────────────────────────────────────────────

function checkSortWin(state: SortGameState): boolean {
  const goal = state.structures.find((s) => s.id === state.goalStructureId);
  if (!goal) return false;
  if (goal.items.length !== state.goalOrder.length) return false;
  return state.goalOrder.every((item, i) => goal.items[i]?.id === item.id);
}

// ─── Score calculation ─────────────────────────────────────────────────────────

function calcScore(moves: number, optimal: number): number {
  if (moves <= optimal) return 100;
  if (moves <= Math.ceil(optimal * 1.5)) return 70;
  if (moves <= optimal * 2) return 40;
  return 20;
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

export function sortReducer(state: SortGameState, action: SortAction): SortGameState {
  switch (action.type) {

    case 'SORT_SELECT': {
      if (state.status !== 'playing') return state;
      // Toggle: clicking selected structure deselects; otherwise select
      if (state.selectedId === action.id) {
        return { ...state, selectedId: null };
      }
      return { ...state, selectedId: action.id };
    }

    case 'SORT_DESELECT': {
      return { ...state, selectedId: null };
    }

    case 'SORT_TRANSFER': {
      if (state.status !== 'playing') return state;

      const fromStructure = state.structures.find((s) => s.id === action.fromId);
      const toStructure = state.structures.find((s) => s.id === action.toId);

      if (!fromStructure || !toStructure) return state;
      if (fromStructure.items.length === 0) return state; // nothing to transfer

      // Take from source: index 0 is always the accessible end
      //   Stack → index 0 = TOP (LIFO)
      //   Queue → index 0 = FRONT (FIFO)
      const item: DataItem = fromStructure.items[0];
      const newFromItems = fromStructure.items.slice(1);

      // Place on destination:
      //   Stack → prepend (becomes new TOP)
      //   Queue → append (goes to BACK)
      const newToItems =
        toStructure.type === 'stack'
          ? [item, ...toStructure.items]
          : [...toStructure.items, item];

      const newStructures = state.structures.map((s) => {
        if (s.id === action.fromId) return { ...s, items: newFromItems };
        if (s.id === action.toId) return { ...s, items: newToItems };
        return s;
      });

      const newMoves = state.moves + 1;

      // Build updated state for win/loss checks
      const updatedState: SortGameState = {
        ...state,
        structures: newStructures,
        moves: newMoves,
        selectedId: null,
        lastTransfer: { fromId: action.fromId, toId: action.toId, item },
      };

      // Check win
      if (checkSortWin(updatedState)) {
        const score = calcScore(newMoves, state.optimalMoves);
        return {
          ...updatedState,
          status: 'won',
          score,
          feedback: 'correct',
        };
      }

      // Check move limit
      if (state.maxMoves != null && newMoves >= state.maxMoves) {
        return { ...updatedState, status: 'lost', feedback: 'wrong' };
      }

      return updatedState;
    }

    case 'SORT_SET_FEEDBACK': {
      return { ...state, feedback: action.feedback };
    }

    case 'TICK': {
      if (state.status !== 'playing') return state;
      return { ...state, timeElapsed: state.timeElapsed + 1 };
    }

    default:
      return state;
  }
}
