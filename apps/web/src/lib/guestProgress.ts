import { openDB } from "idb";
import { LESSON_ORDER, getLesson } from "@/curriculum";
import { meetsMastery } from "@/curriculum/generator";
import { api, getAccessToken } from "@/lib/api";

export interface GuestLessonProgress {
  lesson_id: string;
  status: "locked" | "available" | "completed";
  best_accuracy: number;
  best_wpm: number;
  attempts: number;
  completed_at: string | null;
}

export interface GuestAttempt {
  exercise_id: string;
  lesson_id: string;
  wpm: number;
  gross_wpm: number;
  accuracy: number;
  correct_chars: number;
  incorrect_chars: number;
  duration_ms: number;
  key_events_summary: Array<{
    key: string;
    hits: number;
    misses: number;
    avg_latency_ms: number;
    finger?: string;
  }>;
  mastered: boolean;
}

const DB_NAME = "fingerforge";
const DB_VERSION = 1;

async function db() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(database) {
      if (!database.objectStoreNames.contains("progress")) {
        database.createObjectStore("progress", { keyPath: "lesson_id" });
      }
      if (!database.objectStoreNames.contains("attempts")) {
        database.createObjectStore("attempts", { keyPath: "id", autoIncrement: true });
      }
    },
  });
}

function emptyRow(lesson_id: string, status: GuestLessonProgress["status"]): GuestLessonProgress {
  return {
    lesson_id,
    status,
    best_accuracy: 0,
    best_wpm: 0,
    attempts: 0,
    completed_at: null,
  };
}

/** Ensure every curriculum lesson has a progress row and repair unlock chain. */
export async function ensureGuestProgress(): Promise<GuestLessonProgress[]> {
  const database = await db();
  const existing = (await database.getAll("progress")) as GuestLessonProgress[];
  const byId = new Map(existing.map((row) => [row.lesson_id, row]));

  let changed = false;
  const rows: GuestLessonProgress[] = LESSON_ORDER.map((lesson_id, i) => {
    const current = byId.get(lesson_id);
    if (current) return current;
    changed = true;
    return emptyRow(lesson_id, i === 0 ? "available" : "locked");
  });

  // Retroactively complete lessons that already meet mastery (fixes stuck Level 1 → 2 unlocks).
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (row.status === "completed") continue;
    const lesson = getLesson(row.lesson_id);
    if (!lesson || row.attempts === 0) continue;
    if (
      meetsMastery(row.best_accuracy, row.best_wpm, row.attempts, lesson.mastery)
    ) {
      rows[i] = {
        ...row,
        status: "completed",
        completed_at: row.completed_at ?? new Date().toISOString(),
      };
      changed = true;
    }
  }

  // If a lesson is completed, its next lesson must be available (repairs stuck unlocks).
  for (let i = 0; i < rows.length - 1; i++) {
    if (rows[i].status === "completed" && rows[i + 1].status === "locked") {
      rows[i + 1] = { ...rows[i + 1], status: "available" };
      changed = true;
    }
  }

  // New lessons inserted mid-curriculum: open gaps behind the farthest unlocked lesson.
  let farthestOpen = -1;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].status !== "locked") farthestOpen = i;
  }
  for (let i = 0; i < farthestOpen; i++) {
    if (rows[i].status === "locked") {
      rows[i] = { ...rows[i], status: "available" };
      changed = true;
    }
  }

  // First lesson should never stay locked.
  if (rows[0] && rows[0].status === "locked") {
    rows[0] = { ...rows[0], status: "available" };
    changed = true;
  }

  if (changed) {
    const tx = database.transaction("progress", "readwrite");
    for (const row of rows) await tx.store.put(row);
    await tx.done;
  }

  return rows;
}

export async function getGuestProgress(): Promise<GuestLessonProgress[]> {
  return ensureGuestProgress();
}

export async function getGuestLessonProgress(
  lessonId: string,
): Promise<GuestLessonProgress | undefined> {
  const rows = await ensureGuestProgress();
  return rows.find((row) => row.lesson_id === lessonId);
}

export async function recordGuestAttempt(
  attempt: GuestAttempt,
  nextLessonId: string | null,
): Promise<void> {
  const database = await db();
  await database.add("attempts", attempt);
  const progress = (await database.get(
    "progress",
    attempt.lesson_id,
  )) as GuestLessonProgress | undefined;
  if (!progress) return;
  progress.attempts += 1;
  progress.best_accuracy = Math.max(progress.best_accuracy, attempt.accuracy);
  progress.best_wpm = Math.max(progress.best_wpm, attempt.wpm);
  if (attempt.mastered && progress.status !== "completed") {
    progress.status = "completed";
    progress.completed_at = new Date().toISOString();
    if (nextLessonId) {
      const next = (await database.get("progress", nextLessonId)) as
        | GuestLessonProgress
        | undefined;
      if (next && next.status === "locked") {
        next.status = "available";
        await database.put("progress", next);
      }
    }
  }
  await database.put("progress", progress);
}

export async function getGuestAttempts(): Promise<GuestAttempt[]> {
  const database = await db();
  return (await database.getAll("attempts")) as GuestAttempt[];
}

export async function mergeGuestProgress(): Promise<void> {
  if (!getAccessToken()) return;
  const progress = await getGuestProgress();
  const attempts = await getGuestAttempts();
  if (progress.length === 0 && attempts.length === 0) return;
  await api.post("/api/progress/merge", {
    lesson_progress: progress,
    attempts,
  });
}
