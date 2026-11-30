import { getNextLessonId, getLesson } from "@/curriculum";
import { meetsMastery } from "@/curriculum/generator";
import { recordGuestAttempt, type GuestAttempt } from "@/lib/guestProgress";
import { api, getAccessToken } from "@/lib/api";
import type { EngineMetrics, KeyStatSnapshot } from "@/engine/types";

export function evaluateMastery(
  lessonId: string,
  metrics: EngineMetrics,
  priorAttempts = 0,
): boolean {
  const lesson = getLesson(lessonId);
  if (!lesson) return false;
  return meetsMastery(
    metrics.accuracy,
    metrics.netWpm,
    priorAttempts + 1,
    lesson.mastery,
  );
}

export async function persistAttempt(input: {
  exerciseId: string;
  lessonId: string;
  metrics: EngineMetrics;
  keyStats: Record<string, KeyStatSnapshot>;
  mastered: boolean;
}) {
  const summary = Object.values(input.keyStats).map((k) => ({
    key: k.key,
    hits: k.hits,
    misses: k.misses,
    avg_latency_ms: k.avgLatencyMs,
    finger: k.finger,
  }));

  const payload: GuestAttempt = {
    exercise_id: input.exerciseId,
    lesson_id: input.lessonId,
    wpm: input.metrics.netWpm,
    gross_wpm: input.metrics.grossWpm,
    accuracy: input.metrics.accuracy,
    correct_chars: input.metrics.correctCharsInPlace,
    incorrect_chars: input.metrics.incorrectAttempts,
    duration_ms: input.metrics.elapsedMs,
    key_events_summary: summary,
    mastered: input.mastered,
  };

  const next = getNextLessonId(input.lessonId) ?? null;

  if (getAccessToken()) {
    await api.post("/api/attempts", {
      ...payload,
      key_events_summary: summary,
    });
  } else {
    await recordGuestAttempt(payload, next);
  }
}
