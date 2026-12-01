"use client";

import { cn } from "@/lib/cn";
import {
  FINGER_COLOR_VARS,
  FINGER_LABELS,
  QWERTY_LAYOUT,
  charToKeyId,
  getFingerForChar,
  getShiftFingerForChar,
  requiresShift,
  type FingerId,
} from "@/keyboard/fingers";

interface VirtualKeyboardProps {
  activeChar?: string | null;
  pressedKeyId?: string | null;
  showFingerColors?: boolean;
  emphasizeHomeRow?: boolean;
  className?: string;
}

export function VirtualKeyboard({
  activeChar = null,
  pressedKeyId = null,
  showFingerColors = true,
  emphasizeHomeRow = true,
  className,
}: VirtualKeyboardProps) {
  const activeKeyId = activeChar ? charToKeyId(activeChar) : null;
  const needShift = activeChar ? requiresShift(activeChar) : false;
  const activeFinger: FingerId | null = activeChar ? getFingerForChar(activeChar) : null;
  const shiftFinger = activeChar && needShift ? getShiftFingerForChar(activeChar) : null;

  return (
    <div className={cn("w-full select-none", className)} aria-hidden={!activeChar}>
      <div
        className="rounded-xl border border-border p-2.5 md:p-3.5"
        style={{ background: "var(--keyboard-bg)" }}
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-1.5">
          {QWERTY_LAYOUT.map((row, ri) => (
            <div key={ri} className="flex justify-center gap-1">
              {row.keys.map((key) => {
                const isActive =
                  key.id === activeKeyId ||
                  (needShift &&
                    shiftFinger === key.finger &&
                    (key.id === "shift-left" || key.id === "shift-right") &&
                    key.finger === shiftFinger);
                const isPressed = pressedKeyId === key.id;
                const width = key.width ?? 1;
                const fingerColor = FINGER_COLOR_VARS[key.finger];
                return (
                  <div
                    key={key.id}
                    title={`${key.label || "Space"} — ${FINGER_LABELS[key.finger]}`}
                    className={cn(
                      "relative flex h-10 items-center justify-center rounded-md border text-[11px] font-semibold transition-all duration-100 md:h-12 md:text-xs",
                      isActive || isPressed
                        ? "translate-y-px scale-[0.98] border-transparent"
                        : "border-border/70",
                      key.home && emphasizeHomeRow && !isActive && !isPressed
                        ? "ring-1 ring-accent/45"
                        : "",
                    )}
                    style={{
                      width: `${width * 2.35}rem`,
                      background:
                        isActive || isPressed
                          ? "var(--key-active)"
                          : "var(--key-bg)",
                      color:
                        isActive || isPressed
                          ? "var(--key-active-fg)"
                          : "var(--foreground)",
                      boxShadow: showFingerColors
                        ? `inset 0 -3px 0 ${fingerColor}`
                        : "inset 0 -2px 0 rgba(16,21,28,0.08)",
                    }}
                  >
                    <span className="flex flex-col items-center leading-tight">
                      {key.shiftLabel && (
                        <span className="text-[9px] opacity-55">{key.shiftLabel}</span>
                      )}
                      <span>{key.id === "space" ? "Space" : key.label}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        {activeFinger && (
          <p className="mt-3 text-center text-sm text-muted">
            Use your{" "}
            <span
              className="font-semibold"
              style={{ color: FINGER_COLOR_VARS[activeFinger] }}
            >
              {FINGER_LABELS[activeFinger]}
            </span>
            {needShift ? " with Shift" : ""} for{" "}
            <span className="font-mono-typing font-semibold text-foreground">
              {activeChar === " " ? "Space" : activeChar}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

export function FingerLegend() {
  const fingers: FingerId[] = [
    "left-pinky",
    "left-ring",
    "left-middle",
    "left-index",
    "left-thumb",
    "right-thumb",
    "right-index",
    "right-middle",
    "right-ring",
    "right-pinky",
  ];
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {fingers.map((f) => (
        <span
          key={f}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-elevated px-2.5 py-1 text-xs font-medium text-muted"
        >
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{ background: FINGER_COLOR_VARS[f] }}
          />
          {FINGER_LABELS[f]}
        </span>
      ))}
    </div>
  );
}
