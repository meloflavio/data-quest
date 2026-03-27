import React from 'react';
import { SortStructure } from '../game/engine/types';

interface SortStructureViewProps {
  structure: SortStructure;
  isSelected: boolean;
  isGoal: boolean;
  canReceive: boolean;  // another structure is selected — this can be a transfer target
  isEmpty: boolean;
  onClick: () => void;
}

export function SortStructureView({
  structure,
  isSelected,
  isGoal,
  canReceive,
  isEmpty,
  onClick,
}: SortStructureViewProps) {
  const isQueue = structure.type === 'queue';
  const accessibleItem = structure.items[0]; // TOP (stack) or FRONT (queue)

  // ── Border & background ────────────────────────────────────────────────────
  let borderClass = 'border-gray-700/50';
  let bgClass = 'bg-gray-800/30';

  if (isSelected) {
    borderClass = isQueue ? 'border-blue-400 shadow-blue-400/30 shadow-lg' : 'border-purple-400 shadow-purple-400/30 shadow-lg';
    bgClass = isQueue ? 'bg-blue-500/15' : 'bg-purple-500/15';
  } else if (isGoal) {
    borderClass = 'border-green-500/50';
    bgClass = 'bg-green-500/8';
  } else if (canReceive && !isEmpty) {
    borderClass = isQueue ? 'border-blue-400/60' : 'border-purple-400/60';
    bgClass = isQueue ? 'bg-blue-500/8' : 'bg-purple-500/8';
  } else if (!isEmpty) {
    borderClass = isQueue ? 'border-blue-500/30' : 'border-purple-500/30';
    bgClass = isQueue ? 'bg-blue-500/5' : 'bg-purple-500/5';
  }

  const accentColor = isQueue ? 'text-blue-400' : 'text-purple-400';
  const tagBg = isQueue ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'bg-purple-500/20 text-purple-300 border-purple-500/30';

  return (
    <button
      onClick={onClick}
      className={`
        w-full rounded-2xl border-2 p-3 transition-all duration-150 text-left
        ${borderClass} ${bgClass}
        ${canReceive && !isEmpty ? 'hover:scale-[1.02]' : ''}
        ${isSelected ? 'scale-[1.02]' : ''}
        ${isEmpty && !canReceive ? 'cursor-default' : 'cursor-pointer'}
      `}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xl font-black ${accentColor}`}>{structure.label}</span>
        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold border ${tagBg}`}>
          {isQueue ? '↔ Fila' : '↕ Pilha'}
        </span>
        {isGoal && (
          <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold border bg-green-500/20 text-green-300 border-green-500/30 ml-auto">
            🎯 Objetivo
          </span>
        )}
        {isSelected && (
          <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold border bg-yellow-500/20 text-yellow-300 border-yellow-500/30 ml-auto">
            ✋ Selecionada
          </span>
        )}
      </div>

      {/* Items visualization */}
      {structure.items.length === 0 ? (
        <div className="flex items-center justify-center h-16 rounded-xl border border-dashed border-gray-700/50 text-gray-600 text-sm">
          {canReceive ? (
            <span className="text-green-400 animate-pulse">+ Soltar aqui</span>
          ) : (
            'Vazia'
          )}
        </div>
      ) : isQueue ? (
        // Queue: horizontal, front on left
        <div className="flex gap-1.5 items-center overflow-x-auto pb-1 min-h-[64px]">
          <div className="flex-shrink-0 text-[10px] text-gray-500 writing-mode-vertical">frente→</div>
          {structure.items.map((item, i) => (
            <div
              key={item.id}
              className={`
                flex-shrink-0 flex flex-col items-center justify-center
                rounded-xl border font-bold transition-all
                ${i === 0
                  ? 'w-14 h-14 text-xl bg-blue-500/20 border-blue-400/60 shadow-sm shadow-blue-400/20'
                  : 'w-12 h-12 text-base bg-gray-700/40 border-gray-600/50 opacity-70'
                }
              `}
            >
              <span>{item.emoji}</span>
              {i === 0 && (
                <span className="text-[9px] text-blue-400 font-black mt-0.5">FRENTE</span>
              )}
            </div>
          ))}
        </div>
      ) : (
        // Stack: vertical, top on top
        <div className="flex flex-col gap-1.5 items-center min-h-[64px] justify-end">
          {structure.items.map((item, i) => (
            <div
              key={item.id}
              className={`
                w-full flex items-center gap-2 px-3 rounded-xl border font-bold transition-all
                ${i === 0
                  ? 'py-2 text-xl bg-purple-500/20 border-purple-400/60 shadow-sm shadow-purple-400/20'
                  : 'py-1.5 text-base bg-gray-700/40 border-gray-600/50 opacity-70'
                }
              `}
            >
              <span>{item.emoji}</span>
              <span className="text-gray-300 text-sm">{String(item.value)}</span>
              {i === 0 && (
                <span className="ml-auto text-[9px] text-purple-400 font-black">TOPO</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Accessible item indicator */}
      {accessibleItem && !isSelected && (
        <div className="mt-2 text-[11px] text-gray-500 text-center">
          {isQueue ? `Frente: ${accessibleItem.emoji}` : `Topo: ${accessibleItem.emoji}`}
        </div>
      )}
      {isSelected && accessibleItem && (
        <div className={`mt-2 text-[11px] text-center font-bold ${accentColor}`}>
          Clique em outra para transferir {accessibleItem.emoji}
        </div>
      )}
    </button>
  );
}
