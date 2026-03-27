import React from 'react';
import { useGameStore } from '../store/gameStore';
import { LEVELS } from '../game/levels';
import { Level, ClassicLevel, SortLevel } from '../game/engine/types';

// ─── Classic Level Card ────────────────────────────────────────────────────────

interface ClassicCardProps {
  level: ClassicLevel;
  isCompleted: boolean;
  isLocked: boolean;
  bestScore?: number;
  onSelect: () => void;
}

function ClassicLevelCard({ level, isCompleted, isLocked, bestScore, onSelect }: ClassicCardProps) {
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
      <div className="absolute top-3 right-3 flex gap-1">
        {isLocked && <span className="text-gray-500">🔒</span>}
        {isCompleted && (
          <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-green-500/30">✓</span>
        )}
        {level.isTutorial && (
          <span className="bg-blue-500/20 text-blue-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-blue-500/30">Tutorial</span>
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

// ─── Sort Level Card ───────────────────────────────────────────────────────────

interface SortCardProps {
  level: SortLevel;
  isCompleted: boolean;
  isLocked: boolean;
  bestScore?: number;
  onSelect: () => void;
}

function SortLevelCard({ level, isCompleted, isLocked, bestScore, onSelect }: SortCardProps) {
  const structTypes = level.sortStructures.map((s) => s.type);
  const hasQueue = structTypes.includes('queue');
  const hasStack = structTypes.includes('stack');

  let typeBadge = '';
  if (hasQueue && hasStack) typeBadge = '↔↕ Misto';
  else if (hasQueue) typeBadge = '↔ Fila';
  else typeBadge = '↕ Pilha';

  return (
    <button
      onClick={onSelect}
      disabled={isLocked}
      className={`
        relative p-4 rounded-2xl text-left transition-all duration-200 border
        ${isLocked
          ? 'bg-gray-800/30 border-gray-700/50 opacity-40 cursor-not-allowed'
          : isCompleted
            ? 'border-green-500/30 bg-green-500/8 hover:bg-green-500/12'
            : 'bg-green-500/5 border-green-500/20 hover:bg-green-500/10 hover:border-green-500/40 hover:scale-[1.02]'
        }
      `}
    >
      <div className="absolute top-3 right-3 flex gap-1">
        {isLocked && <span className="text-gray-500">🔒</span>}
        {isCompleted && (
          <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-green-500/30">✓</span>
        )}
        {level.isTutorial && (
          <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold border border-green-500/30">Tutorial</span>
        )}
      </div>

      <div className="text-base font-bold mb-1 pr-14 text-green-400">{level.name}</div>
      <div className="text-gray-400 text-xs mb-3 leading-relaxed pr-8">{level.description}</div>

      <div className="flex items-center gap-2 flex-wrap text-[11px]">
        <span className="px-2 py-0.5 rounded-full font-bold bg-green-500/20 text-green-300">
          🔀 {typeBadge}
        </span>
        <span className="text-gray-600">·</span>
        <span className="text-gray-500">{level.sortStructures.length} estruturas</span>
        <span className="text-gray-600">·</span>
        <span className="text-gray-500">Ótimo: {level.optimalMoves} mov.</span>
        {level.maxMoves != null && (
          <span className="text-orange-400">⚡ Max {level.maxMoves}</span>
        )}
        {bestScore != null && bestScore > 0 && (
          <span className="text-yellow-400 ml-auto">⭐ {bestScore} pts</span>
        )}
      </div>
    </button>
  );
}

// ─── Level Selector ───────────────────────────────────────────────────────────

interface LevelSelectorProps {
  devMode?: boolean;
}

export function LevelSelector({ devMode = false }: LevelSelectorProps) {
  const startLevel = useGameStore((s) => s.startLevel);
  const progress = useGameStore((s) => s.progress);

  const classicLevels = LEVELS.filter((l): l is ClassicLevel => l.mode === 'classic');
  const sortLevels = LEVELS.filter((l): l is SortLevel => l.mode === 'sort');
  const queueLevels = classicLevels.filter((l) => l.structure === 'queue');
  const stackLevels = classicLevels.filter((l) => l.structure === 'stack');

  const isUnlocked = (levelIndex: number): boolean => {
    if (devMode) return true; // DEV: all unlocked
    if (levelIndex === 0) return true;
    return progress.completedLevels.includes(LEVELS[levelIndex - 1].id);
  };

  const renderClassicCard = (level: ClassicLevel) => {
    const idx = LEVELS.findIndex((l) => l.id === level.id);
    return (
      <ClassicLevelCard
        key={level.id}
        level={level}
        isCompleted={progress.completedLevels.includes(level.id)}
        isLocked={!isUnlocked(idx)}
        bestScore={progress.levelScores[level.id]}
        onSelect={() => startLevel(level)}
      />
    );
  };

  const renderSortCard = (level: SortLevel) => {
    const idx = LEVELS.findIndex((l) => l.id === level.id);
    return (
      <SortLevelCard
        key={level.id}
        level={level}
        isCompleted={progress.completedLevels.includes(level.id)}
        isLocked={!isUnlocked(idx)}
        bestScore={progress.levelScores[level.id]}
        onSelect={() => startLevel(level)}
      />
    );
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
          {queueLevels.map(renderClassicCard)}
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
          {stackLevels.map(renderClassicCard)}
        </div>
      </section>

      {/* Sort Mode */}
      <section>
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-green-400 font-black text-lg">🔀 Modo Ordenar</h3>
          <span className="text-gray-500 text-sm">Múltiplas estruturas</span>
          <span className="ml-auto text-gray-400 text-sm tabular-nums">
            {sortLevels.filter((l) => progress.completedLevels.includes(l.id)).length}/{sortLevels.length}
          </span>
        </div>
        <p className="text-gray-500 text-xs mb-4 leading-relaxed">
          Transfira itens entre filas e pilhas seguindo regras FIFO/LIFO para alcançar a ordem objetivo.
          Cada estrutura mantém suas regras de acesso — topo para pilhas, frente para filas.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {sortLevels.map(renderSortCard)}
        </div>
      </section>

    </div>
  );
}
