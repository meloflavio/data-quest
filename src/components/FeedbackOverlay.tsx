import React, { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Brief animated feedback after each DEQUEUE/POP action.
 * Auto-clears after 700ms.
 */
export function FeedbackOverlay() {
  const gameState = useGameStore((s) => s.gameState);
  const dispatch = useGameStore((s) => s.dispatch);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (gameState?.feedback !== 'none') {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        dispatch({ type: 'SET_FEEDBACK', feedback: 'none' });
      }, 700);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [gameState?.feedback, dispatch]);

  if (!gameState || gameState.feedback === 'none') return null;

  const isCorrect = gameState.feedback === 'correct';
  const outputItem = gameState.lastOutputItem;

  return (
    <div className={`
      flex items-center justify-center gap-3 py-2.5 px-4 rounded-2xl font-bold text-base animate-pop-in
      ${isCorrect
        ? 'bg-green-500/20 border border-green-500/40 text-green-400'
        : 'bg-red-500/20 border border-red-500/40 text-red-400'
      }
    `}>
      {isCorrect ? (
        <>
          <span className="text-2xl">✅</span>
          <span>
            Correto! <span className="text-sm opacity-80">{outputItem?.emoji} {outputItem?.value}</span>
          </span>
          <span className="ml-auto font-black text-green-300">+10</span>
        </>
      ) : (
        <>
          <span className="text-2xl">❌</span>
          <span>
            Errou! <span className="text-sm opacity-80">{outputItem?.emoji} {outputItem?.value}</span>
          </span>
          <span className="ml-auto font-black text-red-300">−5</span>
        </>
      )}
    </div>
  );
}
