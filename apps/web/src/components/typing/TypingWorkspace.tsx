"use client";

import { useEffect, useRef, useState } from "react";
import { TypingEngine } from "@/engine/TypingEngine";
import type { EngineConfig, EngineMetrics, EngineState, KeyStatSnapshot } from "@/engine/types";
import { VirtualKeyboard } from "@/components/keyboard/VirtualKeyboard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { charToKeyId } from "@/keyboard/fingers";

interface TypingWorkspaceProps {
  config: EngineConfig;
  onComplete?: (result: {
    metrics: EngineMetrics;
    keyStats: Record<string, KeyStatSnapshot>;
  }) => void;
  showKeyboard?: boolean;
  className?: string;
}

export function TypingWorkspace({
  config,
  onComplete,
  showKeyboard = true,
  className,
}: TypingWorkspaceProps) {
  const engineRef = useRef<TypingEngine | null>(null);
  const onCompleteRef = useRef(onComplete);
  const [state, setState] = useState<EngineState | null>(null);
  const [pressedKeyId, setPressedKeyId] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const engine = new TypingEngine(config);
    engineRef.current = engine;
    setState(engine.getState());

    const unsub = engine.subscribe((event) => {
      if (event.type === "finished") {
        const s = engine.getState();
        setState(s);
        onCompleteRef.current?.({ metrics: event.metrics, keyStats: s.keyStats });
      } else if (
        event.type === "metricsUpdated" ||
        event.type === "caretMoved" ||
        event.type === "charCorrect" ||
        event.type === "charIncorrect" ||
        event.type === "backspace"
      ) {
        setState(engine.getState());
      }
    });

    return () => {
      unsub();
      engine.destroy();
      engineRef.current = null;
    };
    // Recreate engine when exercise content/config changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.target, config.mode, config.allowBackspace, config.timeLimitSec]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!focused) return;
      const consumed = engineRef.current?.handleKeyDown(e);
      if (consumed) {
        const id =
          e.key === " " ? "space" : e.key === "Backspace" ? "backspace" : charToKeyId(e.key);
        setPressedKeyId(id);
        window.setTimeout(() => setPressedKeyId(null), 80);
      }
    };
    const prevent = (e: KeyboardEvent) => {
      if (!focused) return;
      if (e.key === " " || e.key === "Tab" || e.key === "/") e.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keydown", prevent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keydown", prevent);
    };
  }, [focused]);

  const activeChar =
    state && state.caretIndex < state.target.length
      ? state.target[state.caretIndex]
      : null;

  const restart = () => {
    engineRef.current?.reset();
    setState(engineRef.current?.getState() ?? null);
    containerRef.current?.focus();
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <div className="flex gap-4 font-mono-typing">
          <span>
            WPM <strong className="text-foreground">{state?.metrics.netWpm ?? 0}</strong>
          </span>
          <span>
            Acc <strong className="text-foreground">{state?.metrics.accuracy ?? 100}%</strong>
          </span>
          <span>
            Time{" "}
            <strong className="text-foreground">
              {Math.floor((state?.metrics.elapsedMs ?? 0) / 1000)}s
            </strong>
          </span>
        </div>
        <Button variant="secondary" size="sm" onClick={restart}>
          Restart
        </Button>
      </div>

      <div
        ref={containerRef}
        tabIndex={0}
        role="textbox"
        aria-label="Typing exercise"
        aria-multiline="true"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "rounded-2xl border bg-elevated p-6 outline-none transition md:p-8",
          focused ? "border-accent shadow-soft" : "border-border",
        )}
      >
        {!focused && (
          <p className="mb-3 text-center text-sm text-accent">Click here and start typing</p>
        )}
        <p className="font-mono-typing text-xl leading-relaxed tracking-wide md:text-2xl">
          {state?.target.split("").map((char, i) => {
            const status = state.statuses[i];
            const isCaret = i === state.caretIndex;
            return (
              <span
                key={i}
                className={cn(
                  status === "correct" && "text-success",
                  status === "incorrect" && "bg-danger-soft text-danger",
                  status === "pending" && "text-muted",
                  isCaret && "border-b-2 border-accent text-foreground",
                )}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </p>
      </div>

      <p className="text-center text-sm text-muted md:hidden">
        For the best experience, use a physical keyboard on a larger screen.
      </p>

      {showKeyboard && (
        <VirtualKeyboard
          activeChar={activeChar}
          pressedKeyId={pressedKeyId}
          showFingerColors
          emphasizeHomeRow
        />
      )}

      {state?.metrics.finished && (
        <div className="rounded-2xl border border-accent/30 bg-accent-soft p-5 text-center">
          <h3 className="font-display text-2xl text-foreground">Exercise complete</h3>
          <p className="mt-2 text-muted">
            {state.metrics.netWpm} WPM · {state.metrics.accuracy}% accuracy ·{" "}
            {state.metrics.correctAttempts} correct / {state.metrics.incorrectAttempts} incorrect
          </p>
        </div>
      )}
    </div>
  );
}
