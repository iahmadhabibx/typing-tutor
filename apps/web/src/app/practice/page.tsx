"use client";

import { useMemo, useState } from "react";
import { TypingWorkspace } from "@/components/typing/TypingWorkspace";
import type { ExerciseMode } from "@/engine/types";
import { persistAttempt } from "@/progress/mastery";

const PRESETS: Record<string, { mode: ExerciseMode; text: string; label: string }> = {
  home: {
    mode: "home-row",
    label: "Home row",
    text: "asdf jkl; asdf jkl; fall ask dad sad flask; all salad",
  },
  words: {
    mode: "word",
    label: "Common words",
    text: "the and for are but not you all can had her was one our out day get has him his how man new now old see two way who boy did its let put say she too use",
  },
  sentences: {
    mode: "sentence",
    label: "Sentences",
    text: "Practice keeps your fingers honest. Look at the screen and trust the home row. Accuracy builds speed over time.",
  },
  paragraph: {
    mode: "paragraph",
    label: "Paragraph",
    text: "Touch typing is a craft of calm repetition. Keep your wrists level, shoulders relaxed, and eyes on the words ahead. When a key feels awkward, slow down and reinforce the correct finger until the motion becomes natural.",
  },
  timed: {
    mode: "timed",
    label: "Timed 60s",
    text: "time after time the fingers learn where each letter lives without a glance downward toward the keys themselves while accuracy remains the quiet foundation of every faster result you hope to earn",
  },
};

export default function PracticePage() {
  const [preset, setPreset] = useState("home");
  const [custom, setCustom] = useState("");
  const [useCustom, setUseCustom] = useState(false);

  const active = PRESETS[preset];
  const target = useMemo(() => {
    if (useCustom && custom.trim()) return custom.trim();
    return active.text;
  }, [useCustom, custom, active]);

  return (
    <div className="mx-auto max-w-7xl space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold md:text-3xl">Practice</h1>
        <p className="mt-1 text-sm text-muted md:text-base">
          Free practice modes with full finger guidance.
        </p>
      </div>

      <div className="segmented" role="tablist" aria-label="Practice mode">
        {Object.entries(PRESETS).map(([key, value]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={!useCustom && preset === key}
            className={
              !useCustom && preset === key
                ? "segmented-item segmented-item-active"
                : "segmented-item"
            }
            onClick={() => {
              setPreset(key);
              setUseCustom(false);
            }}
          >
            {value.label}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={useCustom}
          className={useCustom ? "segmented-item segmented-item-active" : "segmented-item"}
          onClick={() => setUseCustom(true)}
        >
          Custom text
        </button>
      </div>

      {useCustom && (
        <textarea
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          placeholder="Paste or write your own practice text…"
          className="min-h-28 w-full rounded-xl border border-border-strong bg-elevated p-3 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:shadow-ring"
        />
      )}

      <TypingWorkspace
        key={target}
        config={{
          target,
          mode: useCustom ? "custom" : active.mode,
          allowBackspace: true,
          timeLimitSec: !useCustom && active.mode === "timed" ? 60 : undefined,
        }}
        onComplete={async ({ metrics, keyStats }) => {
          await persistAttempt({
            exerciseId: `practice-${useCustom ? "custom" : preset}`,
            lessonId: "practice",
            metrics,
            keyStats,
            mastered: false,
          });
        }}
      />
    </div>
  );
}
