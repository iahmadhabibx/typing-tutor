"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getLesson, getNextLessonId } from "@/curriculum";
import { generateExerciseText } from "@/curriculum/generator";
import { TypingWorkspace } from "@/components/typing/TypingWorkspace";
import { FingerMapTutorial } from "@/components/learn/FingerMapTutorial";
import { Button } from "@/components/ui/Button";
import { evaluateMastery, persistAttempt } from "@/progress/mastery";
import { getGuestLessonProgress } from "@/lib/guestProgress";
import { api, getAccessToken } from "@/lib/api";
import type { EngineMetrics } from "@/engine/types";

export default function LessonPage() {
  const params = useParams<{ lessonId: string }>();
  const router = useRouter();
  const lesson = getLesson(params.lessonId);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [lastMetrics, setLastMetrics] = useState<EngineMetrics | null>(null);
  const [mastered, setMastered] = useState(false);
  const [saving, setSaving] = useState(false);
  const [priorAttempts, setPriorAttempts] = useState(0);
  const [tutorialDone, setTutorialDone] = useState(false);

  const exercise = lesson?.exercises[exerciseIndex];
  const target = useMemo(
    () => (exercise ? generateExerciseText(exercise) : ""),
    [exercise],
  );

  useEffect(() => {
    setTutorialDone(false);
    setExerciseIndex(0);
    setLastMetrics(null);
    setMastered(false);
  }, [lesson?.id]);

  useEffect(() => {
    async function loadAttempts() {
      if (!lesson) return;
      if (getAccessToken()) {
        try {
          const data = await api.get<{
            lessons: Array<{ lesson_id: string; attempts: number }>;
          }>("/api/progress");
          const row = data.lessons.find((p) => p.lesson_id === lesson.id);
          setPriorAttempts(row?.attempts ?? 0);
          return;
        } catch {
          /* guest fallback */
        }
      }
      const guest = await getGuestLessonProgress(lesson.id);
      setPriorAttempts(guest?.attempts ?? 0);
    }
    void loadAttempts();
  }, [lesson]);

  if (!lesson || !exercise) {
    return (
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-bold">Lesson not found</h1>
        <Link href="/learn">
          <Button>Back to curriculum</Button>
        </Link>
      </div>
    );
  }

  const showTutorial = Boolean(lesson.tutorial?.length) && !tutorialDone;

  if (showTutorial && lesson.tutorial) {
    return (
      <FingerMapTutorial
        levelLabel={`Level ${lesson.level} · Tutorial`}
        title={lesson.title}
        subtitle={lesson.objective}
        steps={lesson.tutorial}
        onComplete={() => setTutorialDone(true)}
      />
    );
  }

  const nextId = getNextLessonId(lesson.id);
  const keysLabel = lesson.keysIntroduced?.length
    ? lesson.keysIntroduced.join(" ")
    : null;

  return (
    <div className="mx-auto max-w-7xl space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0 max-w-3xl space-y-1">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Level {lesson.level}
          </p>
          <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            {lesson.title}
          </h1>
          <p className="text-sm text-muted md:text-base">{lesson.objective}</p>
          {keysLabel && (
            <p className="font-mono-typing text-sm text-foreground/80">
              Keys: {keysLabel}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {lesson.tutorial?.length ? (
            <Button variant="ghost" size="sm" onClick={() => setTutorialDone(false)}>
              Replay tutorial
            </Button>
          ) : null}
          <p className="text-xs font-medium text-muted">
            Mastery {lesson.mastery.minAccuracy}% · {lesson.mastery.minWpm}+ WPM
            {lesson.mastery.minAttempts && lesson.mastery.minAttempts > 1
              ? ` · ${lesson.mastery.minAttempts} solid runs`
              : ""}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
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
                setMastered(false);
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
        <p className="hidden text-sm text-muted lg:block">{lesson.instructions}</p>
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
          const didMaster = evaluateMastery(lesson.id, metrics, priorAttempts);
          setMastered(didMaster);
          setPriorAttempts((n) => n + 1);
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
        resultsPanel={
          lastMetrics ? (
            <div className="space-y-3 border-t border-border/60 pt-3">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  Performance
                </p>
                <p className="font-mono-typing text-sm text-foreground">
                  {lastMetrics.netWpm} net · {lastMetrics.grossWpm} gross
                </p>
                <p className={`text-sm ${mastered ? "text-success" : "text-warning"}`}>
                  {mastered
                    ? "Mastery met — next lesson unlocked."
                    : lesson.mastery.minAttempts &&
                        priorAttempts < lesson.mastery.minAttempts
                      ? `Need ${lesson.mastery.minAttempts} solid runs (${priorAttempts}/${lesson.mastery.minAttempts}). Keep going.`
                      : "Keep going for mastery."}
                </p>
                {saving && <p className="text-xs text-muted">Saving…</p>}
              </div>
              <div className="flex flex-col gap-2">
                {mastered && nextId && (
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => router.push(`/learn/${nextId}`)}
                  >
                    Next lesson
                  </Button>
                )}
                <Link href="/learn" className="w-full">
                  <Button variant="secondary" size="sm" className="w-full">
                    Curriculum
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Goal
              </p>
              <p className="text-sm text-muted">
                Hit {lesson.mastery.minAccuracy}% accuracy and {lesson.mastery.minWpm}+ WPM to
                unlock the next lesson
                {keysLabel ? ` and move beyond ${keysLabel.split(" ").slice(0, 4).join(" ")}…` : "."}
              </p>
              <Link href="/learn" className="inline-block">
                <Button variant="ghost" size="sm">
                  Back to curriculum
                </Button>
              </Link>
            </div>
          )
        }
      />
    </div>
  );
}
