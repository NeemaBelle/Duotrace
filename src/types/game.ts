export interface GameNode {
  id: string;
  x: number;
  y: number;
}

export interface GameSegment {
  id: string;
  from: string;
  to: string;
}

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface Level {
  id: number;
  difficulty: Difficulty;
  nodes: GameNode[];
  segments: GameSegment[];
  startNode: string;
  timeLimit?: number;
  /**
   * Segment ids that are locked: they can never be traced, must be navigated
   * around, and render in the locked color with a lock icon. When a level has
   * any locked segments it automatically becomes "start anywhere" mode.
   */
  lockedSegments?: string[];
}

export interface GameState {
  levelId: number;
  currentNode: string | null;
  segmentTraces: Record<string, number>;
  moveHistory: string[];
  moves: number;
  startTime: number | null;
  elapsedSeconds: number;
  hintsRemaining: number;
  hintNode: string | null;
  isComplete: boolean;
  isStarted: boolean;
  isStuck: boolean;
  isTimeUp: boolean;
}
