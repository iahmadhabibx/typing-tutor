"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { VirtualKeyboard } from "@/components/keyboard/VirtualKeyboard";
import { TypingWorkspace } from "@/components/typing/TypingWorkspace";
import type { EngineMetrics } from "@/engine/types";

const steps = [
  {
    title: "What is touch typing?",
    body: "Touch typing means using all ten fingers and muscle memory — not your eyes — to find keys. Your hands stay anchored on the home row while fingers reach for nearby keys.",
  },
  {
    title: "Meet the home row",
    body: "Place your left fingers on A S D F and right fingers on J K L ;. Bumps on F and J help you find home without looking. Thumbs rest lightly on the space bar.",
  },
  {
    title: "Eyes up",
    body: "Look at the screen, not the keyboard. Mistakes are expected. Correct finger habits matter more than speed in the beginning.",
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [showAssessment, setShowAssessment] = useState(false);
  const [result, setResult] = useState<EngineMetrics | null>(null);

  if (showAssessment) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="font-display text-3xl font-bold">Optional assessment</h1>
        <p className="text-muted">
          Type the passage below. We will estimate your starting level. Beginners can skip this
          entirely.
        </p>
        <TypingWorkspace
          config={{
            target:
              "the quick brown fox jumps over the lazy dog and finds a calm place to rest.",
            mode: "sentence",
            allowBackspace: true,
          }}
          onComplete={({ metrics }) => setResult(metrics)}
        />
        {result && (
          <div className="rounded-2xl border border-border bg-elevated p-5">
            <p className="text-foreground">
              {result.netWpm} WPM · {result.accuracy}% accuracy
            </p>
            <p className="mt-2 text-muted">
              {result.netWpm < 20
                ? "Recommended path: Foundations (Level 1)."
                : result.netWpm < 40
                  ? "You have some experience — start Foundations, then move quickly into upper/lower rows."
                  : "Strong baseline. Still complete Foundations technique lessons, then jump toward word training."}
            </p>
            <Link href="/learn/l1-intro" className="mt-4 inline-block">
              <Button>Continue to first lesson</Button>
            </Link>
          </div>
        )}
        <Button variant="ghost" onClick={() => setShowAssessment(false)}>
          Back
        </Button>
      </div>
    );
  }

  const current = steps[step];

  return (
    <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Step {step + 1} of {steps.length}
        </p>
        <h1 className="font-display text-4xl font-bold text-foreground">{current.title}</h1>
        <p className="text-lg text-muted">{current.body}</p>
        <div className="flex flex-wrap gap-3">
          {step < steps.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>Next</Button>
          ) : (
            <>
              <Link href="/learn/l1-intro">
                <Button>Start first lesson</Button>
              </Link>
              <Button variant="secondary" onClick={() => setShowAssessment(true)}>
                Take optional assessment
              </Button>
            </>
          )}
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          )}
        </div>
      </div>
      <VirtualKeyboard
        activeChar={step === 0 ? "f" : step === 1 ? "j" : " "}
        emphasizeHomeRow
      />
    </div>
  );
}
