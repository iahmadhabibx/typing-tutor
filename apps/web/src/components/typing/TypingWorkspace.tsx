"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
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
  /** Extra content for the right rail (e.g. lesson mastery actions). */
  resultsPanel?: ReactNode;
}

export function TypingWorkspace({
  config,
  onComplete,
  showKeyboard = true,
  className,
  autoFocus = true,
  resultsPanel,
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
  const finished = Boolean(state?.metrics.finished);

  const metrics = (
    <>
      <Metric label="WPM" value={String(state?.metrics.netWpm ?? 0)} />
      <Metric label="Acc" value={`${state?.metrics.accuracy ?? 100}%`} />
      <Metric label="Time" value={`${elapsedSec}s`} />
    </>
  );

  return (
    <div
      className={cn(
        "grid gap-4 xl:grid-cols-[11rem_minmax(0,1fr)_14rem] xl:items-start xl:gap-5",
        className,
      )}
    >
      {/* Left rail — live metrics */}
      <aside className="xl:sticky xl:top-20">
        <div className="flex flex-wrap items-stretch gap-2 xl:flex-col xl:gap-3">
          <div className="flex flex-1 flex-wrap gap-2 xl:flex-col xl:gap-3">{metrics}</div>
          <Button
            variant="secondary"
            size="sm"
            onClick={restart}
            className="shrink-0 self-start xl:w-full"
          >
            Restart
          </Button>
        </div>
      </aside>

      {/* Center — typing + keyboard */}
      <div className="min-w-0 space-y-4">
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
            "relative min-h-[8.5rem] cursor-text rounded-xl border bg-elevated p-5 outline-none transition-shadow duration-150 md:min-h-[10rem] md:p-6",
            focused ? "border-accent shadow-ring" : "border-border-strong shadow-soft",
            !focused && !started && "typing-idle-pulse",
          )}
        >
          {!finished && (!focused || showIdleHint || showRefocus) && !(started && focused) && (
            <p className="mb-3 text-center text-sm font-medium text-muted">
              {showRefocus
                ? "Click or press a key to continue"
                : focused
                  ? "Start typing"
                  : "Click here, then start typing"}
            </p>
          )}

          <p
            className={cn(
              "font-mono-typing text-[1.25rem] leading-[2] md:text-[1.5rem]",
              !focused && !started && "opacity-75",
            )}
          >
            {/* Wrap by word so spaces never start a new line (avoids left indent). */}
            {state &&
              groupTypingChars(state.target).map((word) => (
                <span key={word.start} className="inline-block whitespace-nowrap">
                  {word.chars.map(({ char, index }) => {
                    const status = state.statuses[index];
                    const isCaret = index === state.caretIndex && !finished;
                    return (
                      <span
                        key={index}
                        className={cn(
                          "relative inline-block",
                          char === " " ? "w-[0.65em]" : "min-w-[0.55ch]",
                          status === "correct" && "text-success",
                          status === "incorrect" && "rounded-sm bg-danger-soft text-danger",
                          status === "pending" && "text-foreground/45",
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
                </span>
              ))}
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
      </div>

      {/* Right rail — status / results */}
      <aside className="xl:sticky xl:top-20">
        <div
          className={cn(
            "rounded-xl border p-4 shadow-soft",
            finished
              ? "border-accent/40 bg-accent-soft"
              : "border-border bg-elevated",
          )}
        >
          {finished && state ? (
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                Complete
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">Nice work</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Net WPM</dt>
                  <dd className="font-mono-typing font-semibold">{state.metrics.netWpm}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Accuracy</dt>
                  <dd className="font-mono-typing font-semibold">{state.metrics.accuracy}%</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Correct</dt>
                  <dd className="font-mono-typing font-semibold">
                    {state.metrics.correctAttempts}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Incorrect</dt>
                  <dd className="font-mono-typing font-semibold">
                    {state.metrics.incorrectAttempts}
                  </dd>
                </div>
              </dl>
              <Button variant="secondary" size="sm" onClick={restart} className="w-full">
                Try again
              </Button>
              {resultsPanel}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Session
              </p>
              <p className="text-sm leading-relaxed text-muted">
                Live stats sit on the left. Keep eyes on the text — the keyboard below shows which
                finger to use.
              </p>
              {resultsPanel && (
                <div className="border-t border-border pt-3">{resultsPanel}</div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-chip min-w-[4.75rem] flex-1 xl:w-full xl:min-w-0">
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      <strong className="font-mono-typing text-xl leading-none text-foreground xl:text-2xl">
        {value}
      </strong>
    </div>
  );
}

/** Keep each word + its trailing space together so wraps don't indent the next line. */
function groupTypingChars(target: string) {
  const words: Array<{ start: number; chars: Array<{ char: string; index: number }> }> = [];
  let current: { start: number; chars: Array<{ char: string; index: number }> } | null = null;

  for (let i = 0; i < target.length; i++) {
    const char = target[i];
    if (!current) {
      current = { start: i, chars: [] };
      words.push(current);
    }
    current.chars.push({ char, index: i });
    if (char === " ") {
      current = null;
    }
  }

  return words;
}
