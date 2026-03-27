import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { LevelSelector } from '../components/LevelSelector';
import { LEVELS } from '../game/levels';

type Tab = 'levels' | 'achievements';

// Dev mode: add ?dev to the URL (e.g. http://localhost:5173/?dev)
// This unlocks all levels so you can test any phase without completing previous ones.
const DEV_MODE = typeof window !== 'undefined'
  ? new URLSearchParams(window.location.search).has('dev')
  : false;

export function Home() {
  const startLevel = useGameStore((s) => s.startLevel);
  const progress = useGameStore((s) => s.progress);
  const resetProgress = useGameStore((s) => s.resetProgress);

  const [tab, setTab] = useState<Tab>('levels');
  const [confirmReset, setConfirmReset] = useState(false);

  const totalLevels = LEVELS.length;
  const completedCount = progress.completedLevels.length;
  const unlockedAchievements = progress.achievements.filter((a) => a.unlocked).length;

  // Find the first incomplete level to use as "Continue" target
  const nextLevel = LEVELS.find((l) => !progress.completedLevels.includes(l.id));
  const allDone = completedCount === totalLevels;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 pt-12 pb-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Dev Mode badge */}
          {DEV_MODE && (
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold uppercase tracking-wider">
              🔓 Dev Mode — todas as fases desbloqueadas
            </div>
          )}

          {/* Logo */}
          <div className="text-7xl mb-3 select-none">🎮</div>
          <h1 className="text-5xl font-black tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            DataQuest
          </h1>
          <p className="text-gray-400 text-lg mb-1">
            Aprenda Estruturas de Dados Jogando
          </p>
          <p className="text-gray-500 text-sm mb-8">
            Domine Queue e Stack através de puzzles interativos
          </p>

          {/* Stats row */}
          <div className="flex justify-center gap-8 mb-8 flex-wrap">
            <div className="text-center">
              <div className="text-3xl font-black text-blue-400">
                {completedCount}
                <span className="text-lg text-gray-600">/{totalLevels}</span>
              </div>
              <div className="text-gray-500 text-xs uppercase tracking-wider">Fases</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-400">
                {progress.totalScore}
              </div>
              <div className="text-gray-500 text-xs uppercase tracking-wider">Pontos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-purple-400">
                {unlockedAchievements}
                <span className="text-lg text-gray-600">/{progress.achievements.length}</span>
              </div>
              <div className="text-gray-500 text-xs uppercase tracking-wider">Conquistas</div>
            </div>
          </div>

          {/* CTA */}
          {allDone ? (
            <div className="space-y-2">
              <div className="text-4xl">🏆</div>
              <div className="text-2xl font-black text-yellow-400">Você completou tudo!</div>
              <p className="text-gray-400 text-sm">Incrível! Você é um mestre das estruturas de dados.</p>
              <button
                onClick={() => nextLevel && startLevel(nextLevel)}
                className="mt-4 px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-2xl font-bold transition-colors"
              >
                🔄 Jogar novamente
              </button>
            </div>
          ) : (
            <button
              onClick={() => nextLevel && startLevel(nextLevel)}
              className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 rounded-2xl font-black text-xl transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25"
            >
              {completedCount === 0 ? '🚀 Começar Aventura' : '▶ Continuar'}
            </button>
          )}
        </div>
      </div>

      {/* ── Tabs ────────────────────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6 border-b border-gray-800 pb-2">
          <button
            onClick={() => setTab('levels')}
            className={`px-5 py-2 rounded-xl font-bold text-sm transition-all ${
              tab === 'levels'
                ? 'bg-blue-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🗺 Fases
          </button>
          <button
            onClick={() => setTab('achievements')}
            className={`px-5 py-2 rounded-xl font-bold text-sm transition-all ${
              tab === 'achievements'
                ? 'bg-purple-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🏆 Conquistas ({unlockedAchievements}/{progress.achievements.length})
          </button>
          <button
            onClick={() => setConfirmReset(true)}
            className="ml-auto px-3 py-2 text-gray-600 hover:text-red-400 text-xs transition-colors"
            title="Resetar progresso"
          >
            ↺ Reset
          </button>
        </div>

        {/* ── Levels tab ── */}
        {tab === 'levels' && <LevelSelector devMode={DEV_MODE} />}

        {/* ── Achievements tab ── */}
        {tab === 'achievements' && (
          <div>
            <p className="text-gray-400 text-sm mb-5">
              Complete fases para desbloquear conquistas. Desbloqueadas: {unlockedAchievements}/{progress.achievements.length}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {progress.achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                    achievement.unlocked
                      ? 'bg-yellow-500/10 border-yellow-500/30'
                      : 'bg-gray-800/40 border-gray-700/50 opacity-50'
                  }`}
                >
                  <span className="text-4xl">{achievement.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`font-bold text-sm ${
                        achievement.unlocked ? 'text-yellow-300' : 'text-gray-400'
                      }`}
                    >
                      {achievement.name}
                    </div>
                    <div className="text-gray-500 text-xs mt-0.5 leading-snug">
                      {achievement.description}
                    </div>
                  </div>
                  {achievement.unlocked && (
                    <span className="text-green-400 text-lg flex-shrink-0">✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Reset confirmation dialog ─────────────────────────────────────── */}
      {confirmReset && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 border border-red-500/30 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-3xl mb-3 text-center">⚠️</div>
            <h3 className="text-lg font-bold text-center mb-2">Resetar Progresso?</h3>
            <p className="text-gray-400 text-sm text-center mb-6">
              Todo o progresso, pontuações e conquistas serão apagados. Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 py-2.5 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="flex-1 py-2.5 bg-red-500 hover:bg-red-400 rounded-xl font-bold transition-colors"
              >
                Resetar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
