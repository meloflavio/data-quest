import React from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Shows the sequence of items that have been dequeued/popped,
 * with green (correct) or red (wrong) indicators.
 */
export function OutputBay() {
  const gameState = useGameStore((s) => s.gameState);

  if (!gameState || gameState.outputBay.length === 0) return null;

  return (
    <div className="bg-gray-800/40 rounded-2xl p-4 border border-gray-700/50">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">📤</span>
        <h3 className="text-gray-300 font-bold text-sm">Saída</h3>
        <span className="text-gray-600 text-xs">
          ({gameState.outputBay.length} item{gameState.outputBay.length !== 1 ? 's' : ''} retirado{gameState.outputBay.length !== 1 ? 's' : ''})
        </span>
      </div>

      <div className="flex gap-2 flex-wrap">
        {gameState.outputBay.map((entry, idx) => (
          <div
            key={`${entry.item.id}-${idx}`}
            className={`
              relative w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5
              border-2 shadow-sm animate-pop-in
              ${entry.correct
                ? 'bg-green-500/20 border-green-500/60'
                : 'bg-red-500/20 border-red-500/60'
              }
            `}
          >
            <span className="text-lg leading-none">{entry.item.emoji ?? '📦'}</span>
            <span className="text-[9px] font-mono text-gray-300">{entry.item.value}</span>
            {/* Status dot */}
            <span className={`absolute -top-1 -right-1 text-[10px] ${entry.correct ? 'text-green-400' : 'text-red-400'}`}>
              {entry.correct ? '✓' : '✗'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
