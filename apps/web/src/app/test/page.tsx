"use client";

import { useState } from "react";
import { TypingWorkspace } from "@/components/typing/TypingWorkspace";
import { Button } from "@/components/ui/Button";
import type { EngineMetrics } from "@/engine/types";
import { persistAttempt } from "@/progress/mastery";

const PASSAGES = [
  "Learning to type without looking takes patience. Rest your fingers on the home row and let each hand cover its side of the keyboard. Speed will arrive after accuracy feels boringly reliable.",
  "Every morning she practiced for fifteen minutes before coffee. The letters stopped being strangers. Soon her thoughts flowed onto the page as quickly as she could speak them aloud.",
  "Programs, poems, and emails all reward the same craft: calm hands, steady rhythm, and eyes that stay with the words instead of hunting for keys.",
];

export default function TestPage() {
  const [passage] = useState(() => PASSAGES[Math.floor(Math.random() * PASSAGES.length)]);
  const [duration, setDuration] = useState(60);
  const [result, setResult] = useState<EngineMetrics | null>(null);
  const [runId, setRunId] = useState(0);

  return (
    <div className="mx-auto max-w-7xl space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold md:text-3xl">Typing Test</h1>
        <p className="mt-1 text-sm text-muted md:text-base">
          Measure net WPM and accuracy. Technique still matters — watch the finger hints.
        </p>
      </div>

      <div className="segmented" role="tablist" aria-label="Test duration">
        {[30, 60, 120].map((d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={duration === d}
            className={duration === d ? "segmented-item segmented-item-active" : "segmented-item"}
            onClick={() => {
              setDuration(d);
              setResult(null);
              setRunId((x) => x + 1);
            }}
          >
            {d}s
          </button>
        ))}
      </div>

      <TypingWorkspace
        key={`${runId}-${duration}`}
        config={{
          target: passage,
          mode: "timed",
          timeLimitSec: duration,
          allowBackspace: true,
        }}
        onComplete={async ({ metrics, keyStats }) => {
          setResult(metrics);
          await persistAttempt({
            exerciseId: `test-${duration}`,
            lessonId: "typing-test",
            metrics,
            keyStats,
            mastered: false,
          });
        }}
        resultsPanel={
          result ? (
            <div className="space-y-2 border-t border-border/60 pt-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Results
              </p>
              <p className="font-mono-typing text-sm text-foreground">
                {result.netWpm} net · {result.grossWpm} gross · {result.accuracy}%
              </p>
              <Button
                className="w-full"
                size="sm"
                variant="secondary"
                onClick={() => {
                  setResult(null);
                  setRunId((x) => x + 1);
                }}
              >
                New run
              </Button>
            </div>
          ) : (
            <p className="text-sm text-muted">
              Pick a duration, then type until the timer ends. Results appear here.
            </p>
          )
        }
      />
    </div>
  );
}
