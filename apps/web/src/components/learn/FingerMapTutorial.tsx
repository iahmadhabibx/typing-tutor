"use client";

import { useState } from "react";
import { VirtualKeyboard } from "@/components/keyboard/VirtualKeyboard";
import { Button } from "@/components/ui/Button";
import { FINGER_LABELS, getFingerForChar } from "@/keyboard/fingers";

export interface FingerMapStep {
  title: string;
  body: string;
  /** Key to highlight on the virtual keyboard */
  activeChar: string;
}

interface FingerMapTutorialProps {
  levelLabel: string;
  title: string;
  subtitle: string;
  steps: FingerMapStep[];
  onComplete: () => void;
}

export function FingerMapTutorial({
  levelLabel,
  title,
  subtitle,
  steps,
  onComplete,
}: FingerMapTutorialProps) {
  const [step, setStep] = useState(0);
  const current = steps[step];
  const finger = getFingerForChar(current.activeChar);
  const isLast = step >= steps.length - 1;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{levelLabel}</p>
        <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">{title}</h1>
        <p className="max-w-2xl text-muted">{subtitle}</p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-5 rounded-xl border border-border-strong bg-elevated p-5 shadow-soft md:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            Tutorial · Step {step + 1} of {steps.length}
          </p>
          <h2 className="font-display text-2xl font-bold text-foreground">{current.title}</h2>
          <p className="text-base leading-relaxed text-muted md:text-lg">{current.body}</p>

          <div className="rounded-lg border border-border bg-background/70 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Remember</p>
            <p className="mt-1 font-mono-typing text-lg text-foreground">
              <span className="text-accent">{current.activeChar === " " ? "Space" : current.activeChar}</span>
              {" → "}
              {FINGER_LABELS[finger]}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            {step > 0 && (
              <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
                Back
              </Button>
            )}
            {!isLast ? (
              <Button onClick={() => setStep((s) => s + 1)}>Next</Button>
            ) : (
              <Button onClick={onComplete}>Start practice drills</Button>
            )}
            {!isLast && (
              <Button variant="secondary" onClick={onComplete}>
                Skip tutorial
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <VirtualKeyboard activeChar={current.activeChar} emphasizeHomeRow showFingerColors />
          <p className="text-center text-sm text-muted">
            Watch the highlighted key — that finger should press it, then return home.
          </p>
        </div>
      </div>
    </div>
  );
}
