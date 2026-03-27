import React from 'react';
import { useGameStore } from '../store/gameStore';
import { LEVELS } from '../game/levels';
import { Level } from '../game/engine/types';

// ─── Level Card ───────────────────────────────────────────────────────────────

interface LevelCardProps {
  level: Level;
  isCompleted: boolean;
  isLocked: boolean;
  bestScore?: number;
  onSelect: () => void;
}

function LevelCard({ level, isCompleted, isLocked, bestScore, onSelect }: LevelCardProps) {
  const isQueue = level.structure === 'queue';

  return (
    <button
      onClick={onSelect}
      disabled={isLocked}
      className={`
        relative p-4 rounded-2xl text-left transition-all duration-200 border
        ${isLocked
          ? 'bg-gray-800/30 border-gray-700/50 opacity-40 cursor-not-allowed'
          : isCompleted
            ? `border-green-500/30 ${isQueue ? 'bg-blue-500/8 hover:bg-blue-500/15' : 'bg-purple-500/8 hover:bg-purple-500/15'}`
            : `${isQueue
                ? 'bg-blue-500/8 border-blue-500/20 hover:bg-blue-500/15 hover:border-blue-500/40'
                : 'bg-purple-500/8 border-purple-500/20 hover:bg-purple-500/15 hover:border-purple-500/40'
              } hover:scale-[1.02]`
        }
      `}
    >
      {/* Badges */}
      <div className="absolute top-3 right-3 flex gap-1">
        {isLocked && <span className="text-gray-500">🔒</span>}
        {isCompleted && (
          <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-green-500/30">
            ✓
          </span>
        )}
        {level.isTutorial && (
          <span className="bg-blue-500/20 text-blue-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-blue-500/30">
            Tutorial
          </span>
        )}
      </div>

      <div className={`text-base font-bold mb-1 pr-14 ${isQueue ? 'text-blue-400' : 'text-purple-400'}`}>
        {level.name}
      </div>
      <div className="text-gray-400 text-xs mb-3 leading-relaxed pr-8">{level.description}</div>

      <div className="flex items-center gap-2 flex-wrap text-[11px]">
        <span className={`px-2 py-0.5 rounded-full font-bold ${isQueue ? 'bg-blue-500/20 text-blue-300' : 'bg-purple-500/20 text-purple-300'}`}>
          {isQueue ? '↔ Queue' : '↕ Stack'}
        </span>
        <span className="text-gray-600">·</span>
        <span className="text-gray-500">{level.availableItems.length} itens</span>
        {level.maxMoves != null && (
          <span className="text-orange-400">⚡ Max {level.maxMoves} mov.</span>
        )}
        {bestScore != null && bestScore > 0 && (
          <span className="text-yellow-400 ml-auto">⭐ {bestScore} pts</span>
        )}
      </div>
    </button>
  );
}

// ─── Level Selector ───────────────────────────────────────────────────────────

export function LevelSelector() {
  const startLevel = useGameStore((s) => s.startLevel);
  const progress = useGameStore((s) => s.progress);

  const queueLevels = LEVELS.filter((l) => l.structure === 'queue');
  const stackLevels = LEVELS.filter((l) => l.structure === 'stack');

  const isUnlocked = (levelIndex: number): boolean => {
    if (levelIndex === 0) return true;
    return progress.completedLevels.includes(LEVELS[levelIndex - 1].id);
  };

  return (
    <div className="space-y-10">
      {/* Queue */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h3 className="text-blue-400 font-black text-lg">↔ Fila (Queue)</h3>
          <span className="text-gray-500 text-sm">FIFO</span>
          <span className="ml-auto text-gray-400 text-sm tabular-nums">
            {queueLevels.filter((l) => progress.completedLevels.includes(l.id)).length}/{queueLevels.length}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {queueLevels.map((level) => {
            const idx = LEVELS.findIndex((l) => l.id === level.id);
            return (
              <LevelCard
                key={level.id}
                level={level}
                isCompleted={progress.completedLevels.includes(level.id)}
                isLocked={!isUnlocked(idx)}
                bestScore={progress.levelScores[level.id]}
                onSelect={() => startLevel(level)}
              />
            );
          })}
        </div>
      </section>

      {/* Stack */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h3 className="text-purple-400 font-black text-lg">↕ Pilha (Stack)</h3>
          <span className="text-gray-500 text-sm">LIFO</span>
          <span className="ml-auto text-gray-400 text-sm tabular-nums">
            {stackLevels.filter((l) => progress.completedLevels.includes(l.id)).length}/{stackLevels.length}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {stackLevels.map((level) => {
            const idx = LEVELS.findIndex((l) => l.id === level.id);
            return (
              <LevelCard
                key={level.id}
                level={level}
                isCompleted={progress.completedLevels.includes(level.id)}
                isLocked={!isUnlocked(idx)}
                bestScore={progress.levelScores[level.id]}
                onSelect={() => startLevel(level)}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
