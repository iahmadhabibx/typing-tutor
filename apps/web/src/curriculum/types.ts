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

export interface TutorialStepDef {
  title: string;
  body: string;
  /** Character highlighted on the virtual keyboard */
  activeChar: string;
}

export interface LessonDef {
  id: string;
  level: number;
  title: string;
  objective: string;
  instructions: string;
  keysIntroduced?: string[];
  /** If set, shown as an interactive finger-map tutorial before drills */
  tutorial?: TutorialStepDef[];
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
