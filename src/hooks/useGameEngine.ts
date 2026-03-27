import { useCallback } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Convenience hook: exposes typed action helpers for Queue and Stack operations.
 */
export function useGameEngine() {
  const gameState = useGameStore((s) => s.gameState);
  const currentLevel = useGameStore((s) => s.currentLevel);
  const dispatch = useGameStore((s) => s.dispatch);

  const enqueueFromHand = useCallback(
    (itemId: string) => dispatch({ type: 'ENQUEUE_FROM_HAND', itemId }),
    [dispatch]
  );

  const dequeueToOutput = useCallback(
    () => dispatch({ type: 'DEQUEUE_TO_OUTPUT' }),
    [dispatch]
  );

  const pushFromHand = useCallback(
    (itemId: string) => dispatch({ type: 'PUSH_FROM_HAND', itemId }),
    [dispatch]
  );

  const popToOutput = useCallback(
    () => dispatch({ type: 'POP_TO_OUTPUT' }),
    [dispatch]
  );

  const clearFeedback = useCallback(
    () => dispatch({ type: 'SET_FEEDBACK', feedback: 'none' }),
    [dispatch]
  );

  return {
    gameState,
    currentLevel,
    enqueueFromHand,
    dequeueToOutput,
    pushFromHand,
    popToOutput,
    clearFeedback,
  };
}
