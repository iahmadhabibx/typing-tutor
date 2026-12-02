import { LESSON_ORDER, MODULES } from "./data/modules";
import type { LessonDef, ModuleDef } from "./types";

export { MODULES, LESSON_ORDER };
export type {
  ExerciseDef,
  LessonDef,
  MasteryCriteria,
  ModuleDef,
  TutorialStepDef,
} from "./types";

const LESSON_MAP: Map<string, LessonDef> = new Map(
  MODULES.flatMap((m) => m.lessons).map((l) => [l.id, l] as const),
);

/** Get a lesson by its id, or undefined if not found. */
export function getLesson(id: string): LessonDef | undefined {
  return LESSON_MAP.get(id);
}

/** All lessons in canonical curriculum order. */
export function getAllLessons(): LessonDef[] {
  return LESSON_ORDER.map((id) => LESSON_MAP.get(id)).filter(
    (l): l is LessonDef => l !== undefined,
  );
}

/** Get a module by its level number (1-8). */
export function getModule(level: number): ModuleDef | undefined {
  return MODULES.find((m) => m.level === level);
}

/** Id of the lesson after the given one, or undefined if last/unknown. */
export function getNextLessonId(id: string): string | undefined {
  const idx = LESSON_ORDER.indexOf(id);
  if (idx === -1 || idx >= LESSON_ORDER.length - 1) return undefined;
  return LESSON_ORDER[idx + 1];
}
