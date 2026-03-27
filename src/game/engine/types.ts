// ─── Primitives ───────────────────────────────────────────────────────────────

export type Structure = 'queue' | 'stack';
export type GameStatus = 'playing' | 'won' | 'lost';
export type Feedback = 'none' | 'correct' | 'wrong';

export interface DataItem {
  id: string;
  value: number | string;
  emoji?: string;
}

export interface OutputEntry {
  item: DataItem;
  correct: boolean;
}

export interface TutorialStep {
  message: string;
  highlight?: string;
}

// ─── Classic Mode ─────────────────────────────────────────────────────────────
//
// Player has a HAND of items → drags/clicks into a single queue or stack
// → then dequeues/pops to match the goal output sequence.

export interface GameState {
  structure: Structure;
  structureData: DataItem[];
  hand: DataItem[];
  outputBay: OutputEntry[];
  goal: DataItem[];
  correctOutputCount: number;
  score: number;
  moves: number;
  maxMoves?: number;
  status: GameStatus;
  feedback: Feedback;
  lastOutputItem?: DataItem;
  timeElapsed: number;
}

export type Action =
  | { type: 'ENQUEUE_FROM_HAND'; itemId: string }
  | { type: 'DEQUEUE_TO_OUTPUT' }
  | { type: 'PUSH_FROM_HAND'; itemId: string }
  | { type: 'POP_TO_OUTPUT' }
  | { type: 'SET_FEEDBACK'; feedback: Feedback }
  | { type: 'TICK' };

// ─── Sort Mode ────────────────────────────────────────────────────────────────
//
// Player has N structures (2–3) with items scattered across them.
// Must TRANSFER items between structures following FIFO/LIFO rules
// until one specific structure matches the goalOrder.
//
//   Transfer from STACK → takes the TOP  (LIFO)
//   Transfer from QUEUE → takes the FRONT (FIFO)
//   Transfer to   STACK → places on TOP
//   Transfer to   QUEUE → places at BACK

export interface SortStructure {
  id: string;
  type: Structure;
  label: string;         // "A", "B", "C" or descriptive
  items: DataItem[];     // current items; index 0 = top (stack) or front (queue)
  isGoal: boolean;       // this is the target structure
  role: 'source' | 'aux' | 'goal';
}

export interface SortGameState {
  structures: SortStructure[];
  goalStructureId: string;
  goalOrder: DataItem[];       // desired final state of goal structure (index 0 = top/front)
  optimalMoves: number;
  moves: number;
  maxMoves?: number;
  score: number;
  status: GameStatus;
  feedback: Feedback;
  selectedId: string | null;   // structure selected as transfer source
  lastTransfer?: { fromId: string; toId: string; item: DataItem };
  timeElapsed: number;
}

export type SortAction =
  | { type: 'SORT_SELECT'; id: string }
  | { type: 'SORT_DESELECT' }
  | { type: 'SORT_TRANSFER'; fromId: string; toId: string }
  | { type: 'SORT_SET_FEEDBACK'; feedback: Feedback }
  | { type: 'TICK' };

// ─── Level (discriminated union) ─────────────────────────────────────────────

interface BaseLevelFields {
  id: string;
  name: string;
  description: string;
  hint?: string;
  maxMoves?: number;
  isTutorial?: boolean;
  tutorialSteps?: TutorialStep[];
}

export interface ClassicLevel extends BaseLevelFields {
  mode: 'classic';
  structure: Structure;
  availableItems: DataItem[];
  goal: DataItem[];
}

export interface SortLevelStructure {
  id: string;
  type: Structure;
  label: string;
  initialItems: DataItem[];   // index 0 = top (stack) or front (queue)
  isGoal: boolean;
  role: 'source' | 'aux' | 'goal';
}

export interface SortLevel extends BaseLevelFields {
  mode: 'sort';
  sortStructures: SortLevelStructure[];
  goalStructureId: string;
  goalOrder: DataItem[];
  optimalMoves: number;
}

export type Level = ClassicLevel | SortLevel;

// ─── Achievements & Progress ──────────────────────────────────────────────────

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface PlayerProgress {
  completedLevels: string[];
  levelScores: Record<string, number>;
  totalScore: number;
  achievements: Achievement[];
  lastPlayed?: string;
}
