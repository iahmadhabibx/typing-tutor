import type { ExerciseMode } from "@/engine/types";

export interface MasteryCriteria {
  minAccuracy: number;
  minWpm: number;
  minAttempts?: number;
}

export interface ExerciseDef {
  id: string;
  mode: ExerciseMode;
  title: string;
  /** Static target text; if omitted, generated from keys */
  text?: string;
  keys?: string[];
  wordBank?: string[];
  length?: number;
  timeLimitSec?: number;
  allowBackspace?: boolean;
}

export interface LessonDef {
  id: string;
  level: number;
  title: string;
  objective: string;
  instructions: string;
  keysIntroduced?: string[];
  exercises: ExerciseDef[];
  mastery: MasteryCriteria;
}

export interface ModuleDef {
  id: string;
  level: number;
  title: string;
  description: string;
  lessons: LessonDef[];
}
