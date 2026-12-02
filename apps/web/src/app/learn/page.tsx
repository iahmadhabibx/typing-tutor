"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MODULES, getLesson } from "@/curriculum";
import { getGuestProgress, type GuestLessonProgress } from "@/lib/guestProgress";
import { api, getAccessToken } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function LearnPage() {
  const [progress, setProgress] = useState<GuestLessonProgress[]>([]);
  const [recommended, setRecommended] = useState("l1-intro");

  useEffect(() => {
    async function load() {
      if (getAccessToken()) {
        try {
          const data = await api.get<{
            lessons: GuestLessonProgress[];
            recommended_lesson_id: string | null;
          }>("/api/progress");
          setProgress(data.lessons);
          setRecommended(data.recommended_lesson_id ?? "l1-intro");
          return;
        } catch {
          /* fall through to guest */
        }
      }
      const guest = await getGuestProgress();
      setProgress(guest);
      const next = guest.find((p) => p.status === "available");
      setRecommended(next?.lesson_id ?? "l1-intro");
    }
    void load();
  }, []);

  const statusMap = Object.fromEntries(progress.map((p) => [p.lesson_id, p]));
  const recLesson = getLesson(recommended);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-foreground">Learn</h1>
          <p className="mt-2 text-muted">Progressive curriculum — unlock lessons by mastery.</p>
        </div>
        <Link href={`/learn/${recommended}`}>
          <Button size="lg">Continue{recLesson ? `: ${recLesson.title}` : ""}</Button>
        </Link>
      </div>

      <div className="space-y-10">
        {MODULES.map((mod) => (
          <section key={mod.id} className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Level {mod.level}: {mod.title}
              </h2>
              <p className="text-muted">{mod.description}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {mod.lessons.map((lesson) => {
                const st = statusMap[lesson.id]?.status ?? (lesson.id === "l1-intro" ? "available" : "locked");
                const locked = st === "locked";
                const keys = lesson.keysIntroduced?.join(" ");
                return (
                  <Link
                    key={lesson.id}
                    href={locked ? "#" : `/learn/${lesson.id}`}
                    aria-disabled={locked}
                    className={cn(
                      "rounded-xl border border-border-strong bg-elevated p-4 transition duration-150",
                      locked
                        ? "pointer-events-none opacity-45"
                        : "hover:border-accent hover:shadow-soft active:translate-y-px",
                    )}
                    onClick={(e) => locked && e.preventDefault()}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-foreground">{lesson.title}</h3>
                      <span
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                          st === "completed" && "bg-accent-soft text-accent",
                          st === "available" && "bg-elevated text-muted ring-1 ring-border",
                          st === "locked" && "text-muted",
                          st !== "completed" && st !== "available" && st !== "locked" && "text-muted",
                        )}
                      >
                        {st}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-muted">{lesson.objective}</p>
                    {keys && (
                      <p className="mt-2 font-mono-typing text-xs text-foreground/70">
                        {keys}
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
