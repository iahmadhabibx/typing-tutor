import type { EngineMetrics } from "./types";

export function computeMetrics(input: {
  correctAttempts: number;
  incorrectAttempts: number;
  correctCharsInPlace: number;
  totalCharsAttempted: number;
  elapsedMs: number;
  finished: boolean;
}): EngineMetrics {
  const minutes = Math.max(input.elapsedMs / 60000, 1 / 60000);
  const netWpm = input.correctCharsInPlace / 5 / minutes;
  const grossWpm = input.totalCharsAttempted / 5 / minutes;
  const totalAttempts = input.correctAttempts + input.incorrectAttempts;
  const accuracy = totalAttempts === 0 ? 100 : (input.correctAttempts / totalAttempts) * 100;

  return {
    correctAttempts: input.correctAttempts,
    incorrectAttempts: input.incorrectAttempts,
    correctCharsInPlace: input.correctCharsInPlace,
    elapsedMs: input.elapsedMs,
    netWpm: round1(netWpm),
    grossWpm: round1(grossWpm),
    accuracy: round1(accuracy),
    finished: input.finished,
  };
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}
