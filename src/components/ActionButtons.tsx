import React from 'react';
import { useGameEngine } from '../hooks/useGameEngine';
import { useGameStore } from '../store/gameStore';
import { ClassicLevel } from '../game/engine/types';

export function ActionButtons() {
  const { dequeueToOutput, popToOutput } = useGameEngine();
  const gameState = useGameStore((s) => s.gameState);
  const currentLevel = useGameStore((s) => s.currentLevel) as ClassicLevel | null;
  const restartLevel = useGameStore((s) => s.restartLevel);

  if (!gameState || !currentLevel) return null;

  const isPlaying = gameState.status === 'playing';
  const isQueue = currentLevel.structure === 'queue';
  const canOutput = gameState.structureData.length > 0 && isPlaying;

  return (
    <div className="flex gap-3 justify-center flex-wrap items-center">
      {/* Output button — the main action */}
      {isQueue ? (
        <button
          id="dequeue-btn"
          onClick={dequeueToOutput}
          disabled={!canOutput}
          className={`
            px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-150
            flex items-center gap-3 shadow-lg
            ${canOutput
              ? 'bg-blue-500 hover:bg-blue-400 active:scale-95 shadow-blue-500/30 text-white'
              : 'bg-gray-700/50 text-gray-600 cursor-not-allowed'
            }
          `}
        >
          <span className="text-2xl">←</span>
          <div className="text-left">
            <div>DEQUEUE</div>
            <div className="text-xs font-normal opacity-70">remover da frente</div>
          </div>
        </button>
      ) : (
        <button
          id="pop-btn"
          onClick={popToOutput}
          disabled={!canOutput}
          className={`
            px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-150
            flex items-center gap-3 shadow-lg
            ${canOutput
              ? 'bg-purple-500 hover:bg-purple-400 active:scale-95 shadow-purple-500/30 text-white'
              : 'bg-gray-700/50 text-gray-600 cursor-not-allowed'
            }
          `}
        >
          <span className="text-2xl">↑</span>
          <div className="text-left">
            <div>POP</div>
            <div className="text-xs font-normal opacity-70">remover do topo</div>
          </div>
        </button>
      )}

      {/* Hint */}
      <div className={`text-xs text-center px-3 py-2 rounded-xl ${
        isQueue
          ? 'bg-blue-500/10 text-blue-300/70'
          : 'bg-purple-500/10 text-purple-300/70'
      }`}>
        {isQueue
          ? '1) Enfileire os itens certos\n2) Dê DEQUEUE para retirar'
          : '1) Empurre na ordem INVERSA\n2) Dê POP para retirar do topo'
        }
      </div>

      {/* Restart */}
      <button
        onClick={restartLevel}
        className="w-12 h-12 rounded-2xl font-bold text-gray-400 hover:text-white bg-gray-700/50 hover:bg-gray-700 transition-all duration-150 border border-gray-600 flex items-center justify-center text-xl"
        title="Reiniciar fase"
      >
        ↺
      </button>
    </div>
  );
}
