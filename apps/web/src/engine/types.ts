export type ExerciseMode =
  | "key"
  | "random"
  | "home-row"
  | "word"
  | "sentence"
  | "paragraph"
  | "timed"
  | "accuracy"
  | "custom";

export interface EngineConfig {
  target: string;
  allowBackspace?: boolean;
  mode?: ExerciseMode;
  /** Timed mode duration in seconds */
  timeLimitSec?: number;
}

export interface KeyStatSnapshot {
  key: string;
  hits: number;
  misses: number;
  avgLatencyMs: number;
  finger?: string;
}

export interface EngineMetrics {
  correctAttempts: number;
  incorrectAttempts: number;
  correctCharsInPlace: number;
  elapsedMs: number;
  netWpm: number;
  grossWpm: number;
  accuracy: number;
  finished: boolean;
}

export interface EngineState {
  target: string;
  caretIndex: number;
  /** Per-position: undefined = not typed, true = correct, false = incorrect currently shown */
  statuses: Array<"pending" | "correct" | "incorrect">;
  typed: string;
  metrics: EngineMetrics;
  keyStats: Record<string, KeyStatSnapshot>;
  startedAt: number | null;
  finishedAt: number | null;
}

export type EngineEvent =
  | { type: "charCorrect"; index: number; char: string }
  | { type: "charIncorrect"; index: number; expected: string; got: string }
  | { type: "caretMoved"; index: number }
  | { type: "backspace"; index: number }
  | { type: "finished"; metrics: EngineMetrics }
  | { type: "metricsUpdated"; metrics: EngineMetrics };
