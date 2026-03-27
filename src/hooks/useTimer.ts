import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Drives the in-game timer: increments gameState.timeElapsed every second
 * while the game status is 'playing'. Automatically pauses on win/loss.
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
        // Double-check status inside interval to avoid stale state issues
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
