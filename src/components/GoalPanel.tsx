import React from 'react';
import { useGameStore } from '../store/gameStore';

export function GoalPanel() {
  const gameState = useGameStore((s) => s.gameState);
  const currentLevel = useGameStore((s) => s.currentLevel);

  if (!gameState || !currentLevel) return null;

  const isQueue = currentLevel.structure === 'queue';

  return (
    <div id="goal" className="bg-gray-800/60 rounded-2xl p-4 border border-gray-700 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-gray-200 font-bold flex items-center gap-2">
          🎯 Objetivo de Saída
        </h3>
        <span className="text-gray-500 text-xs">
          {gameState.correctOutputCount}/{gameState.goal.length} corretos
        </span>
      </div>

      {/* Goal sequence */}
      <div className="flex flex-col gap-1.5 overflow-y-auto max-h-64">
        {gameState.goal.map((item, index) => {
          const isCorrectlyDone = index < gameState.correctOutputCount;
          // Check if this position had a wrong output
          const outputEntry = gameState.outputBay[index];
          const hadWrongHere = outputEntry && !outputEntry.correct;
          const isCurrent = index === gameState.correctOutputCount && gameState.outputBay.length <= index;

          return (
            <div
              key={`${item.id}-${index}`}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-xl border transition-all duration-300
                ${isCorrectlyDone
                  ? 'bg-green-500/15 border-green-500/30 opacity-70'
                  : hadWrongHere
                    ? 'bg-red-500/15 border-red-500/30'
                    : isCurrent
                      ? 'bg-yellow-400/15 border-yellow-400/50 scale-[1.02]'
                      : 'bg-gray-700/30 border-gray-700/50 opacity-40'
                }
              `}
            >
              <span className="text-gray-400 text-xs w-4 text-center font-mono">{index + 1}</span>
              <span className="text-xl leading-none">{item.emoji ?? '📦'}</span>
              <span className="font-mono text-sm font-medium text-gray-200 flex-1">{item.value}</span>

              {isCorrectlyDone && <span className="text-green-400 font-bold text-sm">✓</span>}
              {hadWrongHere && <span className="text-red-400 font-bold text-sm">✗</span>}
              {isCurrent && <span className="text-yellow-400 text-xs animate-pulse">← próx</span>}
            </div>
          );
        })}
      </div>

      {/* Hint */}
      {currentLevel.hint && (
        <div className={`text-xs p-2.5 rounded-xl leading-relaxed ${
          isQueue
            ? 'bg-blue-500/10 border border-blue-500/20 text-blue-300'
            : 'bg-purple-500/10 border border-purple-500/20 text-purple-300'
        }`}>
          {currentLevel.hint}
        </div>
      )}
    </div>
  );
}
