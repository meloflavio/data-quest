import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useGameStore } from '../store/gameStore';
import { DataItem } from '../game/engine/types';

// ─── Stack Item ───────────────────────────────────────────────────────────────

function StackItem({ item, isTop, isBottom }: { item: DataItem; isTop: boolean; isBottom: boolean }) {
  return (
    <div className="relative w-full max-w-[220px]">
      <div
        className={`
          w-full h-14 rounded-xl flex items-center justify-between px-4
          border-2 shadow-md select-none animate-pop-in transition-all duration-200
          ${isTop
            ? 'bg-purple-500/30 border-purple-400 shadow-purple-500/30 scale-105'
            : 'bg-gray-700/60 border-gray-600'
          }
        `}
      >
        <span className="text-2xl">{item.emoji ?? '📦'}</span>
        <span className="text-base font-mono font-bold text-white">{item.value}</span>
        <div className="text-right">
          {isTop && <span className="text-[10px] text-purple-400 font-bold block">TOPO</span>}
          {isBottom && !isTop && <span className="text-[10px] text-gray-500 font-bold block">BASE</span>}
        </div>
      </div>
    </div>
  );
}

// ─── Stack Visualization (Droppable) ─────────────────────────────────────────

export function StackVisualization() {
  const gameState = useGameStore((s) => s.gameState);
  const { setNodeRef, isOver } = useDroppable({ id: 'structure-drop' });

  if (!gameState) return null;

  return (
    <div id="stack" className={`rounded-2xl p-5 border-2 transition-colors duration-200 ${
      isOver
        ? 'bg-purple-500/20 border-purple-400 shadow-lg shadow-purple-500/20'
        : 'bg-gray-800/60 border-purple-500/20'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-purple-400 text-lg">↕</span>
          <h3 className="text-purple-400 font-bold">Pilha (Stack)</h3>
          <span className="text-gray-500 text-xs">— LIFO</span>
        </div>
        <div className="flex items-center gap-2">
          {isOver && <span className="text-purple-300 text-xs font-bold animate-pulse">⬇ Solte aqui!</span>}
          <span className="text-gray-500 text-sm">
            {gameState.structureData.length} item{gameState.structureData.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Drop zone */}
      <div ref={setNodeRef} className="flex flex-col items-center gap-2">
        {/* POP / PUSH indicator */}
        <div className={`flex items-center gap-2 text-xs font-bold transition-colors ${
          isOver ? 'text-purple-300' : 'text-purple-400/60'
        }`}>
          <span>↑ POP</span>
          <span className="text-gray-600">|</span>
          <span>PUSH ↓</span>
          {isOver && <span className="text-purple-300 animate-bounce ml-2">⬇ Solte!</span>}
        </div>

        {gameState.structureData.length === 0 ? (
          <div className={`flex flex-col items-center justify-center gap-1 py-8 opacity-40 transition-opacity ${isOver ? 'opacity-100' : ''}`}>
            {isOver
              ? <span className="text-purple-400 text-3xl animate-bounce">⬇</span>
              : <span className="text-3xl">📭</span>
            }
            <span className="text-gray-400 text-sm">
              {isOver ? 'Solte para empurrar!' : 'Arraste itens aqui para empurrar'}
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1.5 w-full">
            {gameState.structureData.map((item, idx) => (
              <StackItem
                key={item.id}
                item={item}
                isTop={idx === 0}
                isBottom={idx === gameState.structureData.length - 1}
              />
            ))}
          </div>
        )}

        {/* Base plate */}
        <div className="w-[220px] h-2.5 bg-gray-600 rounded-b-xl mt-1 border-t-0 border-2 border-gray-500" />
      </div>
    </div>
  );
}
