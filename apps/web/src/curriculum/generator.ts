import type { ExerciseDef } from "./types";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateExerciseText(exercise: ExerciseDef): string {
  if (exercise.text) return exercise.text;

  if (exercise.mode === "key" || exercise.mode === "random" || exercise.mode === "home-row") {
    const keys = exercise.keys?.length ? exercise.keys : ["a", "s", "d", "f", "j", "k", "l", ";"];
    const len = exercise.length ?? 40;
    const chars: string[] = [];
    for (let i = 0; i < len; i++) {
      chars.push(keys[i % keys.length]);
      if ((i + 1) % 4 === 0 && i + 1 < len) chars.push(" ");
    }
    return shuffle(chars.join("").split("")).join("").replace(/\s+/g, " ").trim();
  }

  if (exercise.wordBank?.length) {
    const count = exercise.length ?? 12;
    const words = shuffle(exercise.wordBank);
    const out: string[] = [];
    for (let i = 0; i < count; i++) out.push(words[i % words.length]);
    return out.join(" ");
  }

  return "asdf jkl;";
}

export function meetsMastery(
  accuracy: number,
  wpm: number,
  attempts: number,
  criteria: { minAccuracy: number; minWpm: number; minAttempts?: number },
): boolean {
  const minAttempts = criteria.minAttempts ?? 1;
  return accuracy >= criteria.minAccuracy && wpm >= criteria.minWpm && attempts >= minAttempts;
}
