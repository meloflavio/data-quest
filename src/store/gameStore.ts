import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  GameState,
  Action,
  Level,
  ClassicLevel,
  SortLevel,
  SortGameState,
  SortAction,
  Achievement,
  PlayerProgress,
  SortStructure,
} from '../game/engine/types';
import { gameReducer } from '../game/engine/gameReducer';
import { sortReducer } from '../game/engine/sortReducer';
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
    id: 'sort_solver',
    name: 'Mestre Ordenador',
    description: 'Complete uma fase do Modo Ordenar',
    icon: '🔀',
    unlocked: false,
  },
  {
    id: 'sort_master',
    name: 'Algoritmo Vivo',
    description: 'Complete todas as fases do Modo Ordenar',
    icon: '🧠',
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
  // Classic mode
  gameState: GameState | null;
  // Sort mode
  sortGameState: SortGameState | null;
  // Shared
  currentLevel: Level | null;
  currentPage: 'home' | 'game' | 'result';
  progress: PlayerProgress;
  tutorialStep: number;
  isTutorialActive: boolean;
  newAchievement: Achievement | null;

  startLevel: (level: Level) => void;
  dispatch: (action: Action) => void;
  sortDispatch: (action: SortAction) => void;
  goToHome: () => void;
  goToResult: () => void;
  nextLevel: () => void;
  restartLevel: () => void;
  dismissAchievement: () => void;
  nextTutorialStep: () => void;
  resetProgress: () => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function createInitialGameState(level: ClassicLevel): GameState {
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

function createInitialSortGameState(level: SortLevel): SortGameState {
  const structures: SortStructure[] = level.sortStructures.map((s) => ({
    id: s.id,
    type: s.type,
    label: s.label,
    items: s.initialItems.map((item) => ({ ...item })),
    isGoal: s.isGoal,
    role: s.role,
  }));
  return {
    structures,
    goalStructureId: level.goalStructureId,
    goalOrder: level.goalOrder.map((item) => ({ ...item })),
    optimalMoves: level.optimalMoves,
    moves: 0,
    maxMoves: level.maxMoves,
    score: 0,
    status: 'playing',
    feedback: 'none',
    selectedId: null,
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

function checkAndUnlockAchievements(
  ach: Achievement[],
  newAchievement: Achievement | null,
  params: {
    currentLevel: Level;
    score: number;
    timeElapsed: number;
    completedLevels: string[];
    totalScore: number;
    isSort: boolean;
  }
): { ach: Achievement[]; newAchievement: Achievement | null } {
  let a = ach;
  let na = newAchievement;

  const unlock = (id: string) => {
    if (!a.find((x) => x.id === id)?.unlocked) {
      const r = unlockAchievement(a, id, na);
      a = r.achievements;
      na = r.unlocked;
    }
  };

  unlock('first_win');

  if (params.timeElapsed < 8) unlock('speed_demon');

  if (!params.isSort) {
    const cl = params.currentLevel as ClassicLevel;
    const perfectScore = cl.goal.length * 10;
    if (params.score >= perfectScore) unlock('perfect_score');
    if (cl.structure === 'stack') unlock('stack_reverser');

    const queueIds = LEVELS.filter((l) => l.mode === 'classic' && (l as ClassicLevel).structure === 'queue').map((l) => l.id);
    if (queueIds.every((id) => params.completedLevels.includes(id))) unlock('queue_master');

    const stackIds = LEVELS.filter((l) => l.mode === 'classic' && (l as ClassicLevel).structure === 'stack').map((l) => l.id);
    if (stackIds.every((id) => params.completedLevels.includes(id))) unlock('stack_master');
  } else {
    unlock('sort_solver');
    const sortIds = LEVELS.filter((l) => l.mode === 'sort').map((l) => l.id);
    if (sortIds.every((id) => params.completedLevels.includes(id))) unlock('sort_master');
  }

  if (params.totalScore >= 200) unlock('high_scorer');
  if (LEVELS.every((l) => params.completedLevels.includes(l.id))) unlock('all_levels');

  return { ach: a, newAchievement: na };
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      gameState: null,
      sortGameState: null,
      currentLevel: null,
      currentPage: 'home',
      progress: createInitialProgress(),
      tutorialStep: 0,
      isTutorialActive: false,
      newAchievement: null,

      // ── Start a Level ──────────────────────────────────────────────────────
      startLevel: (level: Level) => {
        if (level.mode === 'sort') {
          set({
            sortGameState: createInitialSortGameState(level as SortLevel),
            gameState: null,
            currentLevel: level,
            currentPage: 'game',
            tutorialStep: 0,
            isTutorialActive: !!(level.isTutorial && level.tutorialSteps?.length),
            newAchievement: null,
          });
        } else {
          set({
            gameState: createInitialGameState(level as ClassicLevel),
            sortGameState: null,
            currentLevel: level,
            currentPage: 'game',
            tutorialStep: 0,
            isTutorialActive: !!(level.isTutorial && level.tutorialSteps?.length),
            newAchievement: null,
          });
        }
      },

      // ── Classic Dispatch ───────────────────────────────────────────────────
      dispatch: (action: Action) => {
        const { gameState, currentLevel, progress } = get();
        if (!gameState || !currentLevel || currentLevel.mode !== 'classic') return;

        const newState = gameReducer(gameState, action);

        let updatedProgress = { ...progress };
        let newAchievement: Achievement | null = null;

        if (newState.status === 'won' && gameState.status !== 'won') {
          if (!updatedProgress.completedLevels.includes(currentLevel.id)) {
            updatedProgress.completedLevels = [...updatedProgress.completedLevels, currentLevel.id];
          }
          const prev = updatedProgress.levelScores[currentLevel.id] ?? 0;
          if (newState.score > prev) {
            updatedProgress.levelScores = { ...updatedProgress.levelScores, [currentLevel.id]: newState.score };
          }
          updatedProgress.totalScore = Object.values(updatedProgress.levelScores).reduce((a, b) => a + b, 0);
          updatedProgress.lastPlayed = new Date().toISOString();

          const result = checkAndUnlockAchievements(updatedProgress.achievements, newAchievement, {
            currentLevel,
            score: newState.score,
            timeElapsed: newState.timeElapsed,
            completedLevels: updatedProgress.completedLevels,
            totalScore: updatedProgress.totalScore,
            isSort: false,
          });
          updatedProgress.achievements = result.ach;
          newAchievement = result.newAchievement;
        }

        set({ gameState: newState, progress: updatedProgress, newAchievement });
      },

      // ── Sort Dispatch ──────────────────────────────────────────────────────
      sortDispatch: (action: SortAction) => {
        const { sortGameState, currentLevel, progress } = get();
        if (!sortGameState || !currentLevel || currentLevel.mode !== 'sort') return;

        const newState = sortReducer(sortGameState, action);

        let updatedProgress = { ...progress };
        let newAchievement: Achievement | null = null;

        if (newState.status === 'won' && sortGameState.status !== 'won') {
          if (!updatedProgress.completedLevels.includes(currentLevel.id)) {
            updatedProgress.completedLevels = [...updatedProgress.completedLevels, currentLevel.id];
          }
          const prev = updatedProgress.levelScores[currentLevel.id] ?? 0;
          if (newState.score > prev) {
            updatedProgress.levelScores = { ...updatedProgress.levelScores, [currentLevel.id]: newState.score };
          }
          updatedProgress.totalScore = Object.values(updatedProgress.levelScores).reduce((a, b) => a + b, 0);
          updatedProgress.lastPlayed = new Date().toISOString();

          const result = checkAndUnlockAchievements(updatedProgress.achievements, newAchievement, {
            currentLevel,
            score: newState.score,
            timeElapsed: newState.timeElapsed,
            completedLevels: updatedProgress.completedLevels,
            totalScore: updatedProgress.totalScore,
            isSort: true,
          });
          updatedProgress.achievements = result.ach;
          newAchievement = result.newAchievement;
        }

        set({ sortGameState: newState, progress: updatedProgress, newAchievement });
      },

      goToHome: () =>
        set({ currentPage: 'home', gameState: null, sortGameState: null, currentLevel: null }),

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
      name: 'dataquest-v3',
      partialize: (state) => ({ progress: state.progress }),
    }
  )
);
