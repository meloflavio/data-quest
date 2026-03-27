import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  GameState,
  Action,
  Level,
  Achievement,
  PlayerProgress,
} from '../game/engine/types';
import { gameReducer } from '../game/engine/gameReducer';
import { LEVELS } from '../game/levels';

// ─── Default Achievements ─────────────────────────────────────────────────────

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_win',
    name: 'Primeira Vitória',
    description: 'Complete sua primeira fase',
    icon: '🏆',
    unlocked: false,
  },
  {
    id: 'perfect_score',
    name: 'Perfeição!',
    description: 'Complete uma fase sem nenhum erro',
    icon: '⭐',
    unlocked: false,
  },
  {
    id: 'speed_demon',
    name: 'Relâmpago',
    description: 'Complete uma fase em menos de 8 segundos',
    icon: '⚡',
    unlocked: false,
  },
  {
    id: 'stack_reverser',
    name: 'Invertendo a Ordem',
    description: 'Complete uma fase de Stack (domine o LIFO!)',
    icon: '🔄',
    unlocked: false,
  },
  {
    id: 'queue_master',
    name: 'Mestre das Filas',
    description: 'Complete todas as fases de Queue',
    icon: '↔️',
    unlocked: false,
  },
  {
    id: 'stack_master',
    name: 'Mestre das Pilhas',
    description: 'Complete todas as fases de Stack',
    icon: '📚',
    unlocked: false,
  },
  {
    id: 'high_scorer',
    name: 'Pontuador Máximo',
    description: 'Acumule 200 pontos no total',
    icon: '💯',
    unlocked: false,
  },
  {
    id: 'all_levels',
    name: 'DataQuest Completo!',
    description: 'Complete todas as fases do jogo',
    icon: '🎮',
    unlocked: false,
  },
];

// ─── Store Interface ──────────────────────────────────────────────────────────

interface GameStore {
  gameState: GameState | null;
  currentLevel: Level | null;
  currentPage: 'home' | 'game' | 'result';
  progress: PlayerProgress;
  tutorialStep: number;
  isTutorialActive: boolean;
  newAchievement: Achievement | null;

  startLevel: (level: Level) => void;
  dispatch: (action: Action) => void;
  goToHome: () => void;
  goToResult: () => void;
  nextLevel: () => void;
  restartLevel: () => void;
  dismissAchievement: () => void;
  nextTutorialStep: () => void;
  resetProgress: () => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function createInitialGameState(level: Level): GameState {
  return {
    structure: level.structure,
    structureData: [],
    hand: level.availableItems.map((item) => ({ ...item })),
    outputBay: [],
    goal: level.goal.map((item) => ({ ...item })),
    correctOutputCount: 0,
    score: 0,
    moves: 0,
    maxMoves: level.maxMoves,
    status: 'playing',
    feedback: 'none',
    timeElapsed: 0,
  };
}

function createInitialProgress(): PlayerProgress {
  return {
    completedLevels: [],
    levelScores: {},
    totalScore: 0,
    achievements: DEFAULT_ACHIEVEMENTS.map((a) => ({ ...a })),
    lastPlayed: undefined,
  };
}

function unlockAchievement(
  achievements: Achievement[],
  id: string,
  current: Achievement | null
): { achievements: Achievement[]; unlocked: Achievement | null } {
  const idx = achievements.findIndex((a) => a.id === id);
  if (idx === -1 || achievements[idx].unlocked) {
    return { achievements, unlocked: current };
  }
  const updated = [...achievements];
  updated[idx] = { ...updated[idx], unlocked: true, unlockedAt: new Date().toISOString() };
  return { achievements: updated, unlocked: current ?? updated[idx] };
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      gameState: null,
      currentLevel: null,
      currentPage: 'home',
      progress: createInitialProgress(),
      tutorialStep: 0,
      isTutorialActive: false,
      newAchievement: null,

      // ── Start a Level ──────────────────────────────────────────────────────
      startLevel: (level: Level) => {
        set({
          gameState: createInitialGameState(level),
          currentLevel: level,
          currentPage: 'game',
          tutorialStep: 0,
          isTutorialActive: !!(level.isTutorial && level.tutorialSteps?.length),
          newAchievement: null,
        });
      },

      // ── Dispatch Game Action ───────────────────────────────────────────────
      dispatch: (action: Action) => {
        const { gameState, currentLevel, progress } = get();
        if (!gameState || !currentLevel) return;

        const newState = gameReducer(gameState, action);

        let updatedProgress = { ...progress };
        let newAchievement: Achievement | null = null;

        if (newState.status === 'won' && gameState.status !== 'won') {
          // Record completion
          if (!updatedProgress.completedLevels.includes(currentLevel.id)) {
            updatedProgress.completedLevels = [
              ...updatedProgress.completedLevels,
              currentLevel.id,
            ];
          }
          // Record best score
          const prev = updatedProgress.levelScores[currentLevel.id] ?? 0;
          if (newState.score > prev) {
            updatedProgress.levelScores = {
              ...updatedProgress.levelScores,
              [currentLevel.id]: newState.score,
            };
          }
          updatedProgress.totalScore = Object.values(updatedProgress.levelScores).reduce(
            (a, b) => a + b,
            0
          );
          updatedProgress.lastPlayed = new Date().toISOString();

          // ── Check achievements ──────────────────────────────────────────
          let ach = [...updatedProgress.achievements];

          if (!ach.find((a) => a.id === 'first_win')?.unlocked) {
            const r = unlockAchievement(ach, 'first_win', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          const perfectScore = currentLevel.goal.length * 10;
          if (newState.score >= perfectScore && !ach.find((a) => a.id === 'perfect_score')?.unlocked) {
            const r = unlockAchievement(ach, 'perfect_score', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          if (newState.timeElapsed < 8 && !ach.find((a) => a.id === 'speed_demon')?.unlocked) {
            const r = unlockAchievement(ach, 'speed_demon', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          if (currentLevel.structure === 'stack' && !ach.find((a) => a.id === 'stack_reverser')?.unlocked) {
            const r = unlockAchievement(ach, 'stack_reverser', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          const queueIds = LEVELS.filter((l) => l.structure === 'queue').map((l) => l.id);
          if (queueIds.every((id) => updatedProgress.completedLevels.includes(id)) && !ach.find((a) => a.id === 'queue_master')?.unlocked) {
            const r = unlockAchievement(ach, 'queue_master', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          const stackIds = LEVELS.filter((l) => l.structure === 'stack').map((l) => l.id);
          if (stackIds.every((id) => updatedProgress.completedLevels.includes(id)) && !ach.find((a) => a.id === 'stack_master')?.unlocked) {
            const r = unlockAchievement(ach, 'stack_master', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          if (updatedProgress.totalScore >= 200 && !ach.find((a) => a.id === 'high_scorer')?.unlocked) {
            const r = unlockAchievement(ach, 'high_scorer', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          if (LEVELS.every((l) => updatedProgress.completedLevels.includes(l.id)) && !ach.find((a) => a.id === 'all_levels')?.unlocked) {
            const r = unlockAchievement(ach, 'all_levels', newAchievement);
            ach = r.achievements; newAchievement = r.unlocked;
          }

          updatedProgress.achievements = ach;
        }

        set({ gameState: newState, progress: updatedProgress, newAchievement });
      },

      goToHome: () =>
        set({ currentPage: 'home', gameState: null, currentLevel: null }),

      goToResult: () => set({ currentPage: 'result' }),

      nextLevel: () => {
        const { currentLevel } = get();
        if (!currentLevel) return;
        const idx = LEVELS.findIndex((l) => l.id === currentLevel.id);
        const next = idx >= 0 && idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
        if (next) get().startLevel(next);
        else set({ currentPage: 'home' });
      },

      restartLevel: () => {
        const { currentLevel } = get();
        if (currentLevel) get().startLevel(currentLevel);
      },

      dismissAchievement: () => set({ newAchievement: null }),

      nextTutorialStep: () => {
        const { tutorialStep, currentLevel } = get();
        const total = currentLevel?.tutorialSteps?.length ?? 0;
        if (tutorialStep >= total - 1) set({ isTutorialActive: false });
        else set({ tutorialStep: tutorialStep + 1 });
      },

      resetProgress: () => set({ progress: createInitialProgress() }),
    }),
    {
      name: 'dataquest-v2',
      partialize: (state) => ({ progress: state.progress }),
    }
  )
);
