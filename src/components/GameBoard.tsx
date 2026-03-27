import React, { useEffect } from 'react';
import { DndContext, DragEndEvent, PointerSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useGameStore } from '../store/gameStore';
import { useGameEngine } from '../hooks/useGameEngine';
import { ClassicLevel } from '../game/engine/types';
import { useTimer } from '../hooks/useTimer';
import { HUD } from './HUD';
import { StructureRenderer } from './StructureRenderer';
import { GoalPanel } from './GoalPanel';
import { ActionButtons } from './ActionButtons';
import { FeedbackOverlay } from './FeedbackOverlay';
import { HandItems } from './HandItems';
import { OutputBay } from './OutputBay';
import { Tutorial } from './Tutorial';
import { AchievementToast } from './AchievementToast';

export function GameBoard() {
  const gameState = useGameStore((s) => s.gameState);
  const currentLevel = useGameStore((s) => s.currentLevel) as ClassicLevel | null;
  const goToHome = useGameStore((s) => s.goToHome);
  const goToResult = useGameStore((s) => s.goToResult);
  const restartLevel = useGameStore((s) => s.restartLevel);
  const { enqueueFromHand, pushFromHand } = useGameEngine();

  const timeElapsed = useTimer();

  // Navigate to result after win/loss
  useEffect(() => {
    if (gameState?.status === 'won' || gameState?.status === 'lost') {
      const timer = setTimeout(goToResult, 1800);
      return () => clearTimeout(timer);
    }
  }, [gameState?.status, goToResult]);

  // ── DnD sensors ────────────────────────────────────────────────────────────
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    if (!gameState || gameState.status !== 'playing') return;
    if (event.over?.id !== 'structure-drop') return;

    const itemId = String(event.active.id);
    if (currentLevel?.structure === 'queue') enqueueFromHand(itemId);
    else pushFromHand(itemId);
  };

  if (!gameState || !currentLevel) return null;

  const isPlaying = gameState.status === 'playing';

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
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
          <HUD timeElapsed={timeElapsed} />

          {/* ── Main layout ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">

            {/* Left: structure + hand + output + actions */}
            <div className="lg:col-span-2 flex flex-col gap-3">

              {/* Data structure visualization (droppable) */}
              <StructureRenderer />

              {/* Feedback */}
              <FeedbackOverlay />

              {/* Output bay */}
              <OutputBay />

              {/* Action buttons */}
              <ActionButtons />

              {/* Win/Loss banner */}
              {!isPlaying && (
                <div className={`text-center p-6 rounded-2xl border animate-pop-in ${
                  gameState.status === 'won'
                    ? 'bg-green-500/15 border-green-500/30'
                    : 'bg-red-500/15 border-red-500/30'
                }`}>
                  <div className="text-5xl mb-1">
                    {gameState.status === 'won' ? '🏆' : '💀'}
                  </div>
                  <div className={`text-2xl font-black ${
                    gameState.status === 'won' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {gameState.status === 'won' ? 'Fase Completa!' : 'Tente Novamente!'}
                  </div>
                  <p className="text-gray-400 text-sm mt-1">Redirecionando…</p>
                  <button
                    onClick={restartLevel}
                    className="mt-3 text-xs text-gray-400 underline hover:text-white"
                  >
                    Reiniciar agora
                  </button>
                </div>
              )}

              {/* ── HAND (always visible, at the bottom) ── */}
              <HandItems />
            </div>

            {/* Right: goal panel */}
            <GoalPanel />
          </div>
        </div>
      </div>

      {/* ── Overlays ── */}
      <Tutorial />
      <AchievementToast />
    </DndContext>
  );
}
