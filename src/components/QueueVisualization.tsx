import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useGameStore } from '../store/gameStore';
import { DataItem } from '../game/engine/types';

// ─── Queue Item ───────────────────────────────────────────────────────────────

function QueueItem({ item, isFirst, isLast }: { item: DataItem; isFirst: boolean; isLast: boolean }) {
  return (
    <div className="relative flex-shrink-0 flex flex-col items-center">
      {!isFirst && (
        <div className="absolute -left-5 top-1/2 -translate-y-1/2 text-blue-500/60 text-xl select-none pointer-events-none">
          →
        </div>
      )}
      <div
        className={`
          w-16 h-16 rounded-2xl flex flex-col items-center justify-center gap-0.5
          border-2 shadow-lg select-none animate-pop-in
          ${isFirst
            ? 'bg-blue-500/30 border-blue-400 shadow-blue-500/30 scale-110'
            : 'bg-gray-700/60 border-gray-600'
          }
        `}
      >
        <span className="text-2xl leading-none">{item.emoji ?? '📦'}</span>
        <span className="text-[10px] text-gray-300 font-mono">{item.value}</span>
      </div>
      <div className="h-5 flex items-center">
        {isFirst && <span className="text-[10px] text-blue-400 font-bold">FRONT</span>}
        {isLast && !isFirst && <span className="text-[10px] text-gray-500 font-bold">BACK</span>}
      </div>
    </div>
  );
}

// ─── Queue Visualization (Droppable) ─────────────────────────────────────────

export function QueueVisualization() {
  const gameState = useGameStore((s) => s.gameState);
  const { setNodeRef, isOver } = useDroppable({ id: 'structure-drop' });

  if (!gameState) return null;

  return (
    <div id="queue" className={`rounded-2xl p-5 border-2 transition-colors duration-200 ${
      isOver
        ? 'bg-blue-500/20 border-blue-400 shadow-lg shadow-blue-500/20'
        : 'bg-gray-800/60 border-blue-500/20'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-blue-400 text-lg">↔</span>
          <h3 className="text-blue-400 font-bold">Fila (Queue)</h3>
          <span className="text-gray-500 text-xs">— FIFO</span>
        </div>
        <div className="flex items-center gap-2">
          {isOver && <span className="text-blue-300 text-xs font-bold animate-pulse">⬇ Solte aqui!</span>}
          <span className="text-gray-500 text-sm">
            {gameState.structureData.length} item{gameState.structureData.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Drop zone + track */}
      <div
        ref={setNodeRef}
        className={`
          relative flex items-center bg-gray-900/50 rounded-xl px-4 py-4 min-h-[104px]
          overflow-x-auto border border-gray-700/50 transition-colors
          ${isOver ? 'border-blue-500/60 bg-blue-900/20' : ''}
        `}
      >
        {/* EXIT side */}
        <div className="flex-shrink-0 flex flex-col items-center mr-4 gap-1">
          <span className="text-green-400 text-xs font-bold">SAÍDA</span>
          <span className="text-green-400 text-lg">⬅</span>
        </div>

        {gameState.structureData.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-1 opacity-40">
            {isOver
              ? <span className="text-blue-400 text-2xl animate-bounce">⬇</span>
              : <span className="text-3xl">📭</span>
            }
            <span className="text-gray-400 text-sm">
              {isOver ? 'Solte para enfileirar!' : 'Arraste itens aqui para enfileirar'}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-8 px-2 flex-1">
            {gameState.structureData.map((item, idx) => (
              <QueueItem
                key={item.id}
                item={item}
                isFirst={idx === 0}
                isLast={idx === gameState.structureData.length - 1}
              />
            ))}
          </div>
        )}

        {/* ENTRY side */}
        <div className="flex-shrink-0 flex flex-col items-center ml-4 gap-1">
          <span className="text-gray-400 text-xs font-bold">ENTRADA</span>
          <span className="text-gray-400 text-lg">⬅</span>
        </div>
      </div>
    </div>
  );
}
