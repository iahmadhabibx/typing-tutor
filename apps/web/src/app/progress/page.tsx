"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, getAccessToken } from "@/lib/api";
import { getGuestAttempts, getGuestProgress } from "@/lib/guestProgress";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getLesson } from "@/curriculum";

interface DashboardLike {
  streak?: { current_streak: number; longest_streak: number; xp_total: number };
  progress?: { recommended_lesson_id: string | null; lessons: Array<{ status: string }> };
  stats?: {
    average_wpm: number;
    average_accuracy: number;
    best_wpm: number;
    total_practice_ms: number;
    weak_keys: Array<{ key: string; miss_rate: number }>;
    recommendation?: { reason: string; suggested_drill: string; keys: string[] } | null;
  };
}

export default function ProgressPage() {
  const [data, setData] = useState<DashboardLike | null>(null);
  const [guestSummary, setGuestSummary] = useState<{
    wpm: number;
    accuracy: number;
    completed: number;
    practiceMs: number;
    recommended: string;
  } | null>(null);

  useEffect(() => {
    async function load() {
      if (getAccessToken()) {
        try {
          const dash = await api.get<DashboardLike>("/api/dashboard");
          setData(dash);
          return;
        } catch {
          /* guest fallback */
        }
      }
      const progress = await getGuestProgress();
      const attempts = await getGuestAttempts();
      const completed = progress.filter((p) => p.status === "completed").length;
      const avgWpm =
        attempts.length === 0
          ? 0
          : Math.round((attempts.reduce((s, a) => s + a.wpm, 0) / attempts.length) * 10) / 10;
      const avgAcc =
        attempts.length === 0
          ? 0
          : Math.round((attempts.reduce((s, a) => s + a.accuracy, 0) / attempts.length) * 10) / 10;
      const practiceMs = attempts.reduce((s, a) => s + a.duration_ms, 0);
      const recommended =
        progress.find((p) => p.status === "available")?.lesson_id ?? "l1-intro";
      setGuestSummary({
        wpm: avgWpm,
        accuracy: avgAcc,
        completed,
        practiceMs,
        recommended,
      });
    }
    void load();
  }, []);

  const recommended =
    data?.progress?.recommended_lesson_id ?? guestSummary?.recommended ?? "l1-intro";
  const lesson = getLesson(recommended);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold">Progress</h1>
          <p className="mt-2 text-muted">Your learning dashboard.</p>
        </div>
        <Link href={`/learn/${recommended}`}>
          <Button size="lg">Continue{lesson ? `: ${lesson.title}` : ""}</Button>
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Average WPM</p>
          <p className="mt-1 font-display text-3xl font-bold">
            {data?.stats?.average_wpm ?? guestSummary?.wpm ?? 0}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Average accuracy
          </p>
          <p className="mt-1 font-display text-3xl font-bold">
            {data?.stats?.average_accuracy ?? guestSummary?.accuracy ?? 0}%
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Lessons completed
          </p>
          <p className="mt-1 font-display text-3xl font-bold">
            {data?.progress?.lessons.filter((l) => l.status === "completed").length ??
              guestSummary?.completed ??
              0}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Practice time</p>
          <p className="mt-1 font-display text-3xl font-bold">
            {Math.round(
              (data?.stats?.total_practice_ms ?? guestSummary?.practiceMs ?? 0) / 60000,
            )}
            m
          </p>
        </Card>
      </div>

      {(data?.streak || !getAccessToken()) && (
        <Card>
          <h2 className="font-display text-xl font-bold">Streak & XP</h2>
          <p className="mt-2 text-muted">
            {data?.streak
              ? `${data.streak.current_streak} day streak · best ${data.streak.longest_streak} · ${data.streak.xp_total} XP`
              : "Sign in to sync streaks and XP across devices."}
          </p>
        </Card>
      )}

      {data?.stats?.weak_keys && data.stats.weak_keys.length > 0 && (
        <Card>
          <h2 className="font-display text-xl font-bold">Weak keys</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.stats.weak_keys.map((k) => (
              <span
                key={k.key}
                className="rounded-lg border border-border px-3 py-1 font-mono-typing text-sm"
              >
                {k.key === " " ? "Space" : k.key} · {Math.round(k.miss_rate)}% misses
              </span>
            ))}
          </div>
          {data.stats.recommendation && (
            <div className="mt-4 space-y-2">
              <p className="text-sm text-muted">{data.stats.recommendation.reason}</p>
              <Link
                href={`/practice`}
                className="text-sm text-accent underline"
              >
                Practice suggested drill: {data.stats.recommendation.keys.join(" ")}
              </Link>
            </div>
          )}
        </Card>
      )}

      {!getAccessToken() && (
        <p className="text-sm text-muted">
          Guest progress is stored locally.{" "}
          <Link href="/register" className="text-accent underline">
            Create an account
          </Link>{" "}
          to sync.
        </p>
      )}
    </div>
  );
}
