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
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-4xl font-bold">Typing Test</h1>
        <p className="mt-2 text-muted">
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
      />

      {result && (
        <div className="rounded-xl border border-border-strong bg-elevated p-5 shadow-soft">
          <h2 className="font-display text-2xl font-bold">Results</h2>
          <p className="mt-2 text-lg text-foreground">
            {result.netWpm} net WPM · {result.grossWpm} gross WPM · {result.accuracy}% accuracy
          </p>
          <Button className="mt-4" variant="secondary" onClick={() => setRunId((x) => x + 1)}>
            Try again
          </Button>
        </div>
      )}
    </div>
  );
}
