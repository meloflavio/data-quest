// ─── Core Data Types ──────────────────────────────────────────────────────────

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

// ─── Game State ───────────────────────────────────────────────────────────────
// The player has:
//   hand          → cards they can drag/click to push into the structure
//   structureData → items currently inside the queue or stack
//   outputBay     → items that have been dequeued/popped out (with correct flag)
//   goal          → the desired output sequence, in order
//
// The challenge: figure out the right INPUT order so that when you
//   dequeue/pop, items come out matching the goal.
//   Queue (FIFO)  → enqueue IN the same order as the goal
//   Stack (LIFO)  → push IN REVERSE order of the goal  ← this is the key insight!

export interface GameState {
  structure: Structure;
  structureData: DataItem[];    // items currently in the data structure
  hand: DataItem[];             // items the player can push/enqueue
  outputBay: OutputEntry[];     // output history (dequeue/pop results)
  goal: DataItem[];             // desired output sequence
  correctOutputCount: number;   // how many goal items have been correctly output
  score: number;
  moves: number;
  maxMoves?: number;
  status: GameStatus;
  feedback: Feedback;
  lastOutputItem?: DataItem;    // for animation
  timeElapsed: number;
}

// ─── Actions ──────────────────────────────────────────────────────────────────

export type Action =
  | { type: 'ENQUEUE_FROM_HAND'; itemId: string }  // Queue: hand → back
  | { type: 'DEQUEUE_TO_OUTPUT' }                   // Queue: front → outputBay
  | { type: 'PUSH_FROM_HAND'; itemId: string }      // Stack: hand → top
  | { type: 'POP_TO_OUTPUT' }                       // Stack: top → outputBay
  | { type: 'SET_FEEDBACK'; feedback: Feedback }
  | { type: 'TICK' };

// ─── Level ────────────────────────────────────────────────────────────────────

export interface TutorialStep {
  message: string;
  highlight?: string;
}

export interface Level {
  id: string;
  name: string;
  structure: Structure;
  availableItems: DataItem[];   // items the player starts with in hand
  goal: DataItem[];             // desired output order
  description: string;
  hint?: string;                // strategy hint
  maxMoves?: number;
  isTutorial?: boolean;
  tutorialSteps?: TutorialStep[];
}

// ─── Achievements ─────────────────────────────────────────────────────────────

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

// ─── Player Progress ──────────────────────────────────────────────────────────

export interface PlayerProgress {
  completedLevels: string[];
  levelScores: Record<string, number>;
  totalScore: number;
  achievements: Achievement[];
  lastPlayed?: string;
}
