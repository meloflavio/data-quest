import React from 'react';
import { useGameStore } from '../store/gameStore';

export function Tutorial() {
  const isTutorialActive = useGameStore((s) => s.isTutorialActive);
  const tutorialStep = useGameStore((s) => s.tutorialStep);
  const currentLevel = useGameStore((s) => s.currentLevel);
  const nextTutorialStep = useGameStore((s) => s.nextTutorialStep);

  if (!isTutorialActive || !currentLevel?.tutorialSteps) return null;

  const steps = currentLevel.tutorialSteps;
  const step = steps[tutorialStep];
  if (!step) return null;

  const total = steps.length;
  const isLast = tutorialStep >= total - 1;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center p-6 z-50">
      <div className="bg-gray-800 border border-blue-500/40 rounded-3xl p-6 max-w-lg w-full shadow-2xl animate-slide-up">
        {/* Step dots */}
        <div className="flex items-center justify-center gap-2 mb-5">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === tutorialStep
                  ? 'w-6 bg-blue-400'
                  : i < tutorialStep
                    ? 'w-2 bg-green-400'
                    : 'w-2 bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex gap-4 items-start mb-6">
          <span className="text-4xl flex-shrink-0">🎓</span>
          <p className="text-white text-base leading-relaxed">{step.message}</p>
        </div>

        {/* Step counter + button */}
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-sm">
            Passo {tutorialStep + 1} de {total}
          </span>
          <button
            onClick={nextTutorialStep}
            className="px-6 py-2.5 bg-blue-500 hover:bg-blue-400 active:scale-95 text-white font-bold rounded-xl transition-all"
          >
            {isLast ? '🚀 Jogar!' : 'Próximo →'}
          </button>
        </div>
      </div>
    </div>
  );
}
