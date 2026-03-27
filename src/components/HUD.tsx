import React from 'react';
import { useGameStore } from '../store/gameStore';
import { ClassicLevel } from '../game/engine/types';

interface HUDProps {
  timeElapsed: number;
}

export function HUD({ timeElapsed }: HUDProps) {
  const gameState = useGameStore((s) => s.gameState);
  const currentLevel = useGameStore((s) => s.currentLevel) as ClassicLevel | null;

  if (!gameState || !currentLevel) return null;

  const progress =
    gameState.goal.length > 0
      ? (gameState.correctOutputCount / gameState.goal.length) * 100
      : 0;

  const minutes = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
  const seconds = (timeElapsed % 60).toString().padStart(2, '0');
  const movesWarning =
    gameState.maxMoves !== undefined && gameState.moves >= gameState.maxMoves * 0.7;

  return (
    <div className="bg-gray-800 rounded-2xl p-4 flex flex-wrap items-center gap-4 shadow-lg border border-gray-700">
      {/* Score */}
      <div className="flex flex-col items-center min-w-[56px]">
        <span className="text-[10px] text-gray-400 uppercase tracking-widest">Score</span>
        <span className="text-2xl font-black text-yellow-400 tabular-nums">{gameState.score}</span>
      </div>

      <div className="w-px h-10 bg-gray-700 hidden sm:block" />

      {/* Moves */}
      <div className="flex flex-col items-center min-w-[56px]">
        <span className="text-[10px] text-gray-400 uppercase tracking-widest">Movimentos</span>
        <span className={`text-2xl font-black tabular-nums transition-colors ${movesWarning ? 'text-red-400' : 'text-blue-400'}`}>
          {gameState.moves}
          {gameState.maxMoves != null && (
            <span className="text-sm text-gray-500">/{gameState.maxMoves}</span>
          )}
        </span>
      </div>

      <div className="w-px h-10 bg-gray-700 hidden sm:block" />

      {/* Timer */}
      <div className="flex flex-col items-center min-w-[56px]">
        <span className="text-[10px] text-gray-400 uppercase tracking-widest">Tempo</span>
        <span className="text-2xl font-black text-green-400 font-mono tabular-nums">{minutes}:{seconds}</span>
      </div>

      {/* Progress bar */}
      <div className="flex-1 min-w-[120px]">
        <div className="flex justify-between text-[10px] text-gray-400 mb-1">
          <span>Saídas corretas</span>
          <span>{gameState.correctOutputCount}/{gameState.goal.length}</span>
        </div>
        <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-green-500 to-emerald-400"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Structure badge */}
      <div className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
        currentLevel.structure === 'queue'
          ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
          : 'bg-purple-500/20 text-purple-400 border-purple-500/40'
      }`}>
        {currentLevel.structure === 'queue' ? '↔ Queue · FIFO' : '↕ Stack · LIFO'}
      </div>
    </div>
  );
}
