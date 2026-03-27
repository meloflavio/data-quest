import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Drives the in-game timer for classic mode: increments gameState.timeElapsed
 * every second while the game status is 'playing'.
 */
export function useTimer(): number {
  const gameState = useGameStore((s) => s.gameState);
  const dispatch = useGameStore((s) => s.dispatch);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const statusRef = useRef(gameState?.status);

  statusRef.current = gameState?.status;

  useEffect(() => {
    if (gameState?.status === 'playing') {
      intervalRef.current = setInterval(() => {
        if (statusRef.current === 'playing') {
          dispatch({ type: 'TICK' });
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [gameState?.status, dispatch]);

  return gameState?.timeElapsed ?? 0;
}

/**
 * Drives the in-game timer for sort mode: increments sortGameState.timeElapsed
 * every second while the game status is 'playing'.
 */
export function useSortTimer(): number {
  const sortGameState = useGameStore((s) => s.sortGameState);
  const sortDispatch = useGameStore((s) => s.sortDispatch);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const statusRef = useRef(sortGameState?.status);

  statusRef.current = sortGameState?.status;

  useEffect(() => {
    if (sortGameState?.status === 'playing') {
      intervalRef.current = setInterval(() => {
        if (statusRef.current === 'playing') {
          sortDispatch({ type: 'TICK' });
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [sortGameState?.status, sortDispatch]);

  return sortGameState?.timeElapsed ?? 0;
}
