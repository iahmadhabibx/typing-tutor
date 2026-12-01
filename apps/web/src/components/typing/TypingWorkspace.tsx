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
  autoFocus?: boolean;
}

export function TypingWorkspace({
  config,
  onComplete,
  showKeyboard = true,
  className,
  autoFocus = true,
}: TypingWorkspaceProps) {
  const engineRef = useRef<TypingEngine | null>(null);
  const onCompleteRef = useRef(onComplete);
  const [state, setState] = useState<EngineState | null>(null);
  const [pressedKeyId, setPressedKeyId] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const [started, setStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const engine = new TypingEngine(config);
    engineRef.current = engine;
    setState(engine.getState());
    setStarted(false);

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
        if (event.type !== "metricsUpdated") setStarted(true);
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
    if (!autoFocus) return;
    const id = window.setTimeout(() => containerRef.current?.focus(), 40);
    return () => window.clearTimeout(id);
  }, [autoFocus, config.target, config.mode, config.timeLimitSec]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!focused) {
        if (e.key.length === 1 || e.key === "Backspace" || e.key === "Tab") {
          containerRef.current?.focus();
        }
        return;
      }
      const consumed = engineRef.current?.handleKeyDown(e);
      if (consumed) {
        setStarted(true);
        const id =
          e.key === " " ? "space" : e.key === "Backspace" ? "backspace" : charToKeyId(e.key);
        setPressedKeyId(id);
        window.setTimeout(() => setPressedKeyId(null), 90);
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
    setStarted(false);
    containerRef.current?.focus();
  };

  const elapsedSec = Math.floor((state?.metrics.elapsedMs ?? 0) / 1000);
  const showIdleHint = focused && !started && !state?.metrics.finished;
  const showRefocus = !focused && started && !state?.metrics.finished;

  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <div className="metric-chip">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              WPM
            </span>
            <strong className="font-mono-typing text-lg leading-none text-foreground">
              {state?.metrics.netWpm ?? 0}
            </strong>
          </div>
          <div className="metric-chip">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Acc
            </span>
            <strong className="font-mono-typing text-lg leading-none text-foreground">
              {state?.metrics.accuracy ?? 100}%
            </strong>
          </div>
          <div className="metric-chip">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Time
            </span>
            <strong className="font-mono-typing text-lg leading-none text-foreground">
              {elapsedSec}s
            </strong>
          </div>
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
        onClick={() => containerRef.current?.focus()}
        className={cn(
          "relative cursor-text rounded-xl border bg-elevated p-5 outline-none transition-shadow duration-150 md:p-7",
          focused ? "border-accent shadow-ring" : "border-border-strong shadow-soft",
          !focused && !started && "typing-idle-pulse",
        )}
      >
        {(showIdleHint || showRefocus || !focused) && !state?.metrics.finished && (
          <div
            className={cn(
              "pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center px-4 pt-3",
              started && focused && "hidden",
            )}
          >
            <span className="rounded-full border border-border bg-background/95 px-3 py-1 text-xs font-semibold text-muted shadow-soft backdrop-blur">
              {showRefocus
                ? "Click or press a key to continue"
                : focused
                  ? "Start typing"
                  : "Click here, then start typing"}
            </span>
          </div>
        )}

        <p
          className={cn(
            "font-mono-typing text-[1.2rem] leading-[1.85] tracking-wide md:text-[1.45rem]",
            !focused && !started && "opacity-70",
          )}
        >
          {state?.target.split("").map((char, i) => {
            const status = state.statuses[i];
            const isCaret = i === state.caretIndex && !state.metrics.finished;
            return (
              <span
                key={i}
                className={cn(
                  "relative inline-block min-w-[0.55ch]",
                  status === "correct" && "text-success",
                  status === "incorrect" && "rounded-sm bg-danger-soft text-danger",
                  status === "pending" && "text-muted",
                  isCaret && "text-foreground",
                )}
              >
                {isCaret && (
                  <span
                    aria-hidden
                    className="caret-blink absolute inset-y-0 left-0 w-[2px] rounded-full bg-accent"
                  />
                )}
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </p>
      </div>

      <p className="text-center text-sm text-muted md:hidden">
        Use a physical keyboard for the best experience.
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
        <div className="rounded-xl border border-accent/40 bg-accent-soft p-5 text-center md:p-6">
          <h3 className="font-display text-2xl font-bold text-foreground">Exercise complete</h3>
          <p className="mt-2 text-sm text-muted md:text-base">
            <span className="font-mono-typing font-semibold text-foreground">
              {state.metrics.netWpm}
            </span>{" "}
            WPM ·{" "}
            <span className="font-mono-typing font-semibold text-foreground">
              {state.metrics.accuracy}%
            </span>{" "}
            accuracy · {state.metrics.correctAttempts} correct /{" "}
            {state.metrics.incorrectAttempts} incorrect
          </p>
          <div className="mt-4 flex justify-center">
            <Button variant="secondary" size="sm" onClick={restart}>
              Try again
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
