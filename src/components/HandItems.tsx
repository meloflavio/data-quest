import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useGameStore } from '../store/gameStore';
import { useGameEngine } from '../hooks/useGameEngine';
import { DataItem, ClassicLevel } from '../game/engine/types';

// ─── Single Draggable Card ────────────────────────────────────────────────────

interface HandCardProps {
  item: DataItem;
  isQueue: boolean;
  onClick: () => void;
  disabled: boolean;
}

function HandCard({ item, isQueue, onClick, disabled }: HandCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    disabled,
  });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 999 : undefined,
    opacity: isDragging ? 0.5 : 1,
  };

  const accentClass = isQueue
    ? 'border-blue-500/60 bg-blue-500/15 hover:bg-blue-500/30 hover:border-blue-400'
    : 'border-purple-500/60 bg-purple-500/15 hover:bg-purple-500/30 hover:border-purple-400';

  const draggingClass = isDragging
    ? 'scale-110 shadow-2xl ring-2 ring-white/30'
    : 'hover:scale-105 hover:-translate-y-1';

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={disabled ? undefined : onClick}
      className={`
        relative w-20 h-24 rounded-2xl flex flex-col items-center justify-center gap-1
        border-2 cursor-grab active:cursor-grabbing shadow-lg select-none
        transition-all duration-150
        ${disabled ? 'opacity-30 cursor-not-allowed' : accentClass}
        ${draggingClass}
      `}
      title={`${isQueue ? 'Clique ou arraste para enfileirar' : 'Clique ou arraste para empurrar'}`}
    >
      <span className="text-3xl leading-none">{item.emoji ?? '📦'}</span>
      <span className="text-xs font-mono font-bold text-white/80">{item.value}</span>

      {/* Drag indicator */}
      {!disabled && (
        <span className="absolute top-1 right-1.5 text-[9px] text-white/30">
          ⠿
        </span>
      )}
    </div>
  );
}

// ─── Hand Items Area ──────────────────────────────────────────────────────────

export function HandItems() {
  const gameState = useGameStore((s) => s.gameState);
  const currentLevel = useGameStore((s) => s.currentLevel) as ClassicLevel | null;
  const { enqueueFromHand, pushFromHand } = useGameEngine();

  if (!gameState || !currentLevel) return null;

  const isQueue = currentLevel.structure === 'queue';
  const isPlaying = gameState.status === 'playing';
  const isEmpty = gameState.hand.length === 0;

  const handleCardClick = (itemId: string) => {
    if (!isPlaying) return;
    if (isQueue) enqueueFromHand(itemId);
    else pushFromHand(itemId);
  };

  return (
    <div className={`rounded-2xl p-4 border ${
      isQueue
        ? 'bg-blue-500/5 border-blue-500/20'
        : 'bg-purple-500/5 border-purple-500/20'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">🤚</span>
          <h3 className={`font-bold text-sm ${isQueue ? 'text-blue-300' : 'text-purple-300'}`}>
            Sua Mão
          </h3>
          <span className="text-gray-500 text-xs">
            ({gameState.hand.length} item{gameState.hand.length !== 1 ? 's' : ''})
          </span>
        </div>
        <div className={`text-xs px-2 py-1 rounded-lg ${
          isQueue
            ? 'bg-blue-500/20 text-blue-300'
            : 'bg-purple-500/20 text-purple-300'
        }`}>
          {isQueue ? '↓ Arraste/clique para ENFILEIRAR' : '↓ Arraste/clique para EMPURRAR'}
        </div>
      </div>

      {/* Cards */}
      {isEmpty ? (
        <div className="flex items-center justify-center h-24 text-gray-600 text-sm gap-2">
          <span>📭</span>
          <span>Mão vazia — todos os itens foram colocados!</span>
        </div>
      ) : (
        <div className="flex gap-3 flex-wrap">
          {gameState.hand.map((item) => (
            <HandCard
              key={item.id}
              item={item}
              isQueue={isQueue}
              onClick={() => handleCardClick(item.id)}
              disabled={!isPlaying}
            />
          ))}
        </div>
      )}
    </div>
  );
}
