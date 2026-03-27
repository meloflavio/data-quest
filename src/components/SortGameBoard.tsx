import React, { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useSortTimer } from '../hooks/useTimer';
import { SortStructureView } from './SortStructureView';
import { Tutorial } from './Tutorial';
import { AchievementToast } from './AchievementToast';
import { SortLevel } from '../game/engine/types';

// ─── HUD ──────────────────────────────────────────────────────────────────────

function SortHUD({ timeElapsed }: { timeElapsed: number }) {
  const sortGameState = useGameStore((s) => s.sortGameState);
  const currentLevel = useGameStore((s) => s.currentLevel) as SortLevel | null;

  if (!sortGameState || !currentLevel) return null;

  const minutes = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
  const seconds = (timeElapsed % 60).toString().padStart(2, '0');
  const movesLeft = sortGameState.maxMoves != null
    ? sortGameState.maxMoves - sortGameState.moves
    : null;

  return (
    <div className="grid grid-cols-4 gap-2">
      <div className="bg-gray-800/50 rounded-xl p-2 text-center border border-gray-700/50">
        <div className="text-xl font-black text-yellow-400">{sortGameState.score}</div>
        <div className="text-[10px] text-gray-500 uppercase tracking-wider">Score</div>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-2 text-center border border-gray-700/50">
        <div className="text-xl font-black text-blue-400">{sortGameState.moves}</div>
        <div className="text-[10px] text-gray-500 uppercase tracking-wider">Movimentos</div>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-2 text-center border border-gray-700/50">
        <div className="text-xl font-black text-green-400">
          {sortGameState.optimalMoves}
        </div>
        <div className="text-[10px] text-gray-500 uppercase tracking-wider">Ótimo</div>
      </div>
      <div className="bg-gray-800/50 rounded-xl p-2 text-center border border-gray-700/50">
        {movesLeft != null ? (
          <>
            <div className={`text-xl font-black ${movesLeft <= 3 ? 'text-red-400' : 'text-orange-400'}`}>
              {movesLeft}
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Restantes</div>
          </>
        ) : (
          <>
            <div className="text-xl font-black text-gray-300 font-mono">{minutes}:{seconds}</div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">Tempo</div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Goal Preview ─────────────────────────────────────────────────────────────

function GoalPreview() {
  const [hintVisible, setHintVisible] = React.useState(false);
  const sortGameState = useGameStore((s) => s.sortGameState);
  const currentLevel = useGameStore((s) => s.currentLevel) as SortLevel | null;

  if (!sortGameState || !currentLevel) return null;

  const goalStruct = sortGameState.structures.find((s) => s.id === sortGameState.goalStructureId);
  const isQueue = goalStruct?.type === 'queue';

  return (
    <div className="bg-gray-800/40 rounded-2xl border border-green-500/20 p-4">
      <h3 className="text-green-400 font-black text-sm mb-3 flex items-center gap-2">
        🎯 Objetivo
        <span className="text-gray-500 text-xs font-normal">
          — Estrutura {currentLevel.sortStructures.find((s) => s.isGoal)?.label}
          ({isQueue ? 'Fila FIFO' : 'Pilha LIFO'})
        </span>
      </h3>
      <div className={`flex ${isQueue ? 'flex-row gap-2' : 'flex-col gap-1.5'} items-${isQueue ? 'center' : 'stretch'}`}>
        {sortGameState.goalOrder.map((item, i) => (
          <div
            key={item.id}
            className={`
              flex items-center gap-1.5 rounded-xl border font-bold
              ${isQueue
                ? 'flex-col px-2 py-2 text-xl bg-blue-500/10 border-blue-500/20'
                : 'flex-row px-3 py-1.5 text-base bg-purple-500/10 border-purple-500/20'
              }
            `}
          >
            <span>{item.emoji}</span>
            {isQueue && i === 0 && (
              <span className="text-[8px] text-blue-400 font-black">1º</span>
            )}
            {!isQueue && i === 0 && (
              <span className="ml-auto text-[8px] text-purple-400 font-black">TOPO</span>
            )}
          </div>
        ))}
      </div>
      {currentLevel.hint && (
        <div className="mt-3 border-t border-gray-700/50 pt-3">
          <button
            onClick={() => setHintVisible((v) => !v)}
            className="w-full text-left text-xs px-2.5 py-2 rounded-xl border border-green-500/20 text-green-400 hover:bg-green-500/10 transition-all flex items-center gap-2"
          >
            <span>{hintVisible ? '🙈' : '💡'}</span>
            <span className="font-semibold">{hintVisible ? 'Esconder dica' : 'Ver dica'}</span>
            <span className={`ml-auto transition-transform duration-200 ${hintVisible ? 'rotate-180' : ''}`}>▾</span>
          </button>
          {hintVisible && (
            <p className="mt-1 text-green-300/80 text-xs leading-relaxed bg-green-500/8 border border-green-500/15 rounded-xl px-2.5 py-2">
              {currentLevel.hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Last Transfer Indicator ──────────────────────────────────────────────────

function LastTransferInfo() {
  const sortGameState = useGameStore((s) => s.sortGameState);
  if (!sortGameState?.lastTransfer) return null;

  const { fromId, toId, item } = sortGameState.lastTransfer;
  const fromStruct = sortGameState.structures.find((s) => s.id === fromId);
  const toStruct = sortGameState.structures.find((s) => s.id === toId);

  return (
    <div className="text-center text-xs text-gray-500 animate-pop-in">
      {item.emoji} transferido: {fromStruct?.label} → {toStruct?.label}
    </div>
  );
}

// ─── Sort Game Board ──────────────────────────────────────────────────────────

export function SortGameBoard() {
  const sortGameState = useGameStore((s) => s.sortGameState);
  const currentLevel = useGameStore((s) => s.currentLevel) as SortLevel | null;
  const goToHome = useGameStore((s) => s.goToHome);
  const goToResult = useGameStore((s) => s.goToResult);
  const restartLevel = useGameStore((s) => s.restartLevel);
  const sortDispatch = useGameStore((s) => s.sortDispatch);

  const timeElapsed = useSortTimer();

  // Navigate to result after win/loss
  useEffect(() => {
    if (sortGameState?.status === 'won' || sortGameState?.status === 'lost') {
      const timer = setTimeout(goToResult, 1800);
      return () => clearTimeout(timer);
    }
  }, [sortGameState?.status, goToResult]);

  if (!sortGameState || !currentLevel) return null;

  const isPlaying = sortGameState.status === 'playing';
  const selectedId = sortGameState.selectedId;

  const handleStructureClick = (id: string) => {
    if (!isPlaying) return;

    if (selectedId === null) {
      // Select as source (only if has items)
      const struct = sortGameState.structures.find((s) => s.id === id);
      if (struct && struct.items.length > 0) {
        sortDispatch({ type: 'SORT_SELECT', id });
      }
    } else if (selectedId === id) {
      // Deselect
      sortDispatch({ type: 'SORT_DESELECT' });
    } else {
      // Transfer from selected to this
      sortDispatch({ type: 'SORT_TRANSFER', fromId: selectedId, toId: id });
    }
  };

  // Layout: 2 or 3 structures
  const structCount = sortGameState.structures.length;
  const gridClass = structCount === 2 ? 'grid-cols-2' : 'grid-cols-3';

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col gap-4">

        {/* ── Top bar ── */}
        <div className="flex items-center gap-4">
          <button
            onClick={goToHome}
            className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1.5 flex-shrink-0"
          >
            ← Menu
          </button>
          <div className="flex-1 text-center">
            <h2 className="text-lg font-bold leading-none">{currentLevel.name}</h2>
            <p className="text-gray-400 text-xs mt-0.5">{currentLevel.description}</p>
          </div>
          <div className="w-14 flex-shrink-0" />
        </div>

        {/* ── HUD ── */}
        <SortHUD timeElapsed={timeElapsed} />

        {/* ── Main layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">

          {/* Left: structures */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {/* Instruction banner */}
            {isPlaying && (
              <div className={`
                text-center text-sm px-4 py-2 rounded-xl border transition-all
                ${selectedId
                  ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-300'
                  : 'bg-gray-800/50 border-gray-700/50 text-gray-400'
                }
              `}>
                {selectedId
                  ? `✋ Origem selecionada → clique no DESTINO para transferir`
                  : '👆 Clique em uma estrutura com itens para selecionar como ORIGEM'
                }
              </div>
            )}

            {/* Structures grid */}
            <div className={`grid ${gridClass} gap-3`}>
              {sortGameState.structures.map((structure) => (
                <SortStructureView
                  key={structure.id}
                  structure={structure}
                  isSelected={selectedId === structure.id}
                  isGoal={structure.isGoal}
                  canReceive={selectedId !== null && selectedId !== structure.id}
                  isEmpty={structure.items.length === 0}
                  onClick={() => handleStructureClick(structure.id)}
                />
              ))}
            </div>

            {/* Last transfer info */}
            <LastTransferInfo />

            {/* Win/Loss banner */}
            {!isPlaying && (
              <div className={`text-center p-6 rounded-2xl border animate-pop-in ${
                sortGameState.status === 'won'
                  ? 'bg-green-500/15 border-green-500/30'
                  : 'bg-red-500/15 border-red-500/30'
              }`}>
                <div className="text-5xl mb-1">
                  {sortGameState.status === 'won' ? '🏆' : '💀'}
                </div>
                <div className={`text-2xl font-black ${
                  sortGameState.status === 'won' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {sortGameState.status === 'won' ? 'Ordenado! 🎉' : 'Tente Novamente!'}
                </div>
                {sortGameState.status === 'won' && (
                  <div className="text-yellow-400 font-bold mt-1">
                    {sortGameState.moves} movimentos
                    {sortGameState.moves <= sortGameState.optimalMoves && (
                      <span className="text-green-400 ml-2">⭐ Ótimo!</span>
                    )}
                  </div>
                )}
                <p className="text-gray-400 text-sm mt-1">Redirecionando…</p>
                <button
                  onClick={restartLevel}
                  className="mt-3 text-xs text-gray-400 underline hover:text-white"
                >
                  Reiniciar agora
                </button>
              </div>
            )}

            {/* Deselect button when something is selected */}
            {isPlaying && selectedId && (
              <button
                onClick={() => sortDispatch({ type: 'SORT_DESELECT' })}
                className="w-full py-2.5 bg-gray-700/50 hover:bg-gray-700 rounded-xl text-sm text-gray-400 border border-gray-600/50 transition-colors"
              >
                ✕ Cancelar seleção
              </button>
            )}

            {/* Restart */}
            {isPlaying && (
              <button
                onClick={restartLevel}
                className="w-full py-2.5 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl text-sm text-gray-500 border border-gray-700/30 transition-colors"
              >
                🔄 Reiniciar fase
              </button>
            )}
          </div>

          {/* Right: goal preview */}
          <GoalPreview />
        </div>
      </div>

      {/* ── Overlays ── */}
      <Tutorial />
      <AchievementToast />
    </div>
  );
}
