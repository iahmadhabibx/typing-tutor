"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { getLesson, getNextLessonId } from "@/curriculum";
import { generateExerciseText } from "@/curriculum/generator";
import { TypingWorkspace } from "@/components/typing/TypingWorkspace";
import { Button } from "@/components/ui/Button";
import { evaluateMastery, persistAttempt } from "@/progress/mastery";
import type { EngineMetrics } from "@/engine/types";

export default function LessonPage() {
  const params = useParams<{ lessonId: string }>();
  const router = useRouter();
  const lesson = getLesson(params.lessonId);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [lastMetrics, setLastMetrics] = useState<EngineMetrics | null>(null);
  const [mastered, setMastered] = useState(false);
  const [saving, setSaving] = useState(false);

  const exercise = lesson?.exercises[exerciseIndex];
  const target = useMemo(
    () => (exercise ? generateExerciseText(exercise) : ""),
    [exercise],
  );

  if (!lesson || !exercise) {
    return (
      <div className="space-y-4">
        <h1 className="font-display text-3xl">Lesson not found</h1>
        <Link href="/learn">
          <Button>Back to curriculum</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Level {lesson.level}
        </p>
        <h1 className="font-display text-4xl font-bold text-foreground">{lesson.title}</h1>
        <p className="text-muted">{lesson.objective}</p>
        <p className="text-sm text-foreground/80">{lesson.instructions}</p>
        <p className="text-xs font-medium text-muted">
          Mastery: {lesson.mastery.minAccuracy}% accuracy · {lesson.mastery.minWpm}+ WPM
        </p>
      </div>

      <div className="segmented" role="tablist" aria-label="Exercises">
        {lesson.exercises.map((ex, i) => (
          <button
            key={ex.id}
            type="button"
            role="tab"
            aria-selected={i === exerciseIndex}
            onClick={() => {
              setExerciseIndex(i);
              setLastMetrics(null);
            }}
            className={
              i === exerciseIndex
                ? "segmented-item segmented-item-active"
                : "segmented-item"
            }
          >
            {ex.title}
          </button>
        ))}
      </div>

      <TypingWorkspace
        key={`${exercise.id}-${target}`}
        config={{
          target,
          mode: exercise.mode,
          allowBackspace: exercise.allowBackspace ?? true,
          timeLimitSec: exercise.timeLimitSec,
        }}
        onComplete={async ({ metrics, keyStats }) => {
          setLastMetrics(metrics);
          const didMaster = evaluateMastery(lesson.id, metrics, 0);
          setMastered(didMaster);
          setSaving(true);
          try {
            await persistAttempt({
              exerciseId: exercise.id,
              lessonId: lesson.id,
              metrics,
              keyStats,
              mastered: didMaster,
            });
          } finally {
            setSaving(false);
          }
        }}
      />

      {lastMetrics && (
        <div className="space-y-3 rounded-xl border border-border-strong bg-elevated p-5 shadow-soft">
          <h2 className="font-display text-2xl font-bold">Performance summary</h2>
          <p className="text-muted">
            {lastMetrics.netWpm} WPM (net) · {lastMetrics.grossWpm} WPM (gross) ·{" "}
            {lastMetrics.accuracy}% accuracy
          </p>
          <p className={mastered ? "text-success" : "text-warning"}>
            {mastered
              ? "Mastery criteria met — next lesson unlocked."
              : "Keep practicing for mastery. Focus on accuracy and correct fingers."}
          </p>
          <div className="flex flex-wrap gap-3">
            {mastered && getNextLessonId(lesson.id) && (
              <Button onClick={() => router.push(`/learn/${getNextLessonId(lesson.id)}`)}>
                Next lesson
              </Button>
            )}
            <Link href="/learn">
              <Button variant="secondary">Curriculum</Button>
            </Link>
            {saving && <span className="text-sm text-muted">Saving progress…</span>}
          </div>
        </div>
      )}
    </div>
  );
}
