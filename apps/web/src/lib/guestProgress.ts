import { openDB } from "idb";
import { LESSON_ORDER } from "@/curriculum";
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

export async function ensureGuestProgress(): Promise<GuestLessonProgress[]> {
  const database = await db();
  const existing = await database.getAll("progress");
  if (existing.length === 0) {
    const rows: GuestLessonProgress[] = LESSON_ORDER.map((lesson_id, i) => ({
      lesson_id,
      status: i === 0 ? "available" : "locked",
      best_accuracy: 0,
      best_wpm: 0,
      attempts: 0,
      completed_at: null,
    }));
    const tx = database.transaction("progress", "readwrite");
    for (const row of rows) await tx.store.put(row);
    await tx.done;
    return rows;
  }
  return existing as GuestLessonProgress[];
}

export async function getGuestProgress(): Promise<GuestLessonProgress[]> {
  return ensureGuestProgress();
}

export async function recordGuestAttempt(
  attempt: GuestAttempt,
  nextLessonId: string | null,
): Promise<void> {
  const database = await db();
  await database.add("attempts", attempt);
  const progress = (await database.get("progress", attempt.lesson_id)) as GuestLessonProgress | undefined;
  if (!progress) return;
  progress.attempts += 1;
  progress.best_accuracy = Math.max(progress.best_accuracy, attempt.accuracy);
  progress.best_wpm = Math.max(progress.best_wpm, attempt.wpm);
  if (attempt.mastered && progress.status !== "completed") {
    progress.status = "completed";
    progress.completed_at = new Date().toISOString();
    if (nextLessonId) {
      const next = (await database.get("progress", nextLessonId)) as GuestLessonProgress | undefined;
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
