import { getFingerForChar, normalizeKeyChar } from "@/keyboard/fingers";
import { computeMetrics } from "./metrics";
import type {
  EngineConfig,
  EngineEvent,
  EngineMetrics,
  EngineState,
  KeyStatSnapshot,
} from "./types";

type Listener = (event: EngineEvent) => void;

const IGNORED_KEYS = new Set([
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
  "Tab",
  "Escape",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
  "PageUp",
  "PageDown",
  "Insert",
  "F1",
  "F2",
  "F3",
  "F4",
  "F5",
  "F6",
  "F7",
  "F8",
  "F9",
  "F10",
  "F11",
  "F12",
]);

export class TypingEngine {
  private config: EngineConfig;
  private state: EngineState;
  private listeners = new Set<Listener>();
  private correctAttempts = 0;
  private incorrectAttempts = 0;
  private keyStats: Record<string, KeyStatSnapshot> = {};
  private lastKeyAt: number | null = null;
  private timeLimitTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(config: EngineConfig) {
    this.config = {
      allowBackspace: true,
      mode: "sentence",
      ...config,
    };
    this.state = this.createInitialState(config.target);
  }

  private createInitialState(target: string): EngineState {
    return {
      target,
      caretIndex: 0,
      statuses: Array.from({ length: target.length }, () => "pending"),
      typed: "",
      metrics: computeMetrics({
        correctAttempts: 0,
        incorrectAttempts: 0,
        correctCharsInPlace: 0,
        totalCharsAttempted: 0,
        elapsedMs: 0,
        finished: false,
      }),
      keyStats: {},
      startedAt: null,
      finishedAt: null,
    };
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(event: EngineEvent) {
    for (const l of this.listeners) l(event);
  }

  getState(): EngineState {
    return {
      ...this.state,
      statuses: [...this.state.statuses],
      metrics: { ...this.state.metrics },
      keyStats: { ...this.keyStats },
    };
  }

  getMetrics(): EngineMetrics {
    return this.refreshMetrics();
  }

  reset(target?: string) {
    this.clearTimer();
    if (target !== undefined) this.config.target = target;
    this.correctAttempts = 0;
    this.incorrectAttempts = 0;
    this.keyStats = {};
    this.lastKeyAt = null;
    this.state = this.createInitialState(this.config.target);
  }

  destroy() {
    this.clearTimer();
    this.listeners.clear();
  }

  private clearTimer() {
    if (this.timeLimitTimer) {
      clearTimeout(this.timeLimitTimer);
      this.timeLimitTimer = null;
    }
  }

  private ensureStarted(now: number) {
    if (this.state.startedAt !== null) return;
    this.state.startedAt = now;
    if (this.config.mode === "timed" && this.config.timeLimitSec) {
      this.timeLimitTimer = setTimeout(() => {
        this.finish();
      }, this.config.timeLimitSec * 1000);
    }
  }

  private refreshMetrics(): EngineMetrics {
    const now = this.state.finishedAt ?? Date.now();
    const elapsedMs = this.state.startedAt ? now - this.state.startedAt : 0;
    const correctCharsInPlace = this.state.statuses.filter((s) => s === "correct").length;
    const metrics = computeMetrics({
      correctAttempts: this.correctAttempts,
      incorrectAttempts: this.incorrectAttempts,
      correctCharsInPlace,
      totalCharsAttempted: this.correctAttempts + this.incorrectAttempts,
      elapsedMs,
      finished: this.state.finishedAt !== null,
    });
    this.state.metrics = metrics;
    this.state.keyStats = { ...this.keyStats };
    return metrics;
  }

  private recordKey(char: string, hit: boolean, latencyMs: number) {
    const key = normalizeKeyChar(char);
    const finger = getFingerForChar(char);
    const existing = this.keyStats[key] ?? {
      key,
      hits: 0,
      misses: 0,
      avgLatencyMs: 0,
      finger,
    };
    const prevTotal = existing.hits + existing.misses;
    if (hit) existing.hits += 1;
    else existing.misses += 1;
    const newTotal = existing.hits + existing.misses;
    existing.avgLatencyMs =
      newTotal === 0
        ? 0
        : (existing.avgLatencyMs * prevTotal + latencyMs) / newTotal;
    existing.finger = finger;
    this.keyStats[key] = existing;
  }

  private finish() {
    if (this.state.finishedAt) return;
    this.clearTimer();
    this.state.finishedAt = Date.now();
    const metrics = this.refreshMetrics();
    this.emit({ type: "finished", metrics });
  }

  /**
   * Handle a browser KeyboardEvent.
   * Returns true if the event was consumed.
   */
  handleKeyDown(event: KeyboardEvent): boolean {
    if (event.ctrlKey || event.metaKey || event.altKey) return false;
    if (IGNORED_KEYS.has(event.key)) return false;

    // Allow backspace to reopen a just-finished exercise; ignore other keys when finished
    if (this.state.finishedAt && event.key !== "Backspace") return false;

    const now = Date.now();
    this.ensureStarted(now);
    const latency = this.lastKeyAt ? now - this.lastKeyAt : 0;
    this.lastKeyAt = now;

    if (event.key === "Backspace") {
      if (!this.config.allowBackspace) return true;
      event.preventDefault();
      if (this.state.caretIndex === 0) return true;
      if (this.state.finishedAt) {
        this.state.finishedAt = null;
      }
      const newIndex = this.state.caretIndex - 1;
      this.state.caretIndex = newIndex;
      this.state.statuses[newIndex] = "pending";
      this.state.typed = this.state.typed.slice(0, -1);
      this.refreshMetrics();
      this.emit({ type: "backspace", index: newIndex });
      this.emit({ type: "caretMoved", index: newIndex });
      this.emit({ type: "metricsUpdated", metrics: this.state.metrics });
      return true;
    }

    // Only printable single characters
    if (event.key.length !== 1) return false;
    event.preventDefault();

    if (this.state.caretIndex >= this.state.target.length) {
      return true;
    }

    const expected = this.state.target[this.state.caretIndex];
    const got = event.key;
    const index = this.state.caretIndex;

    if (got === expected) {
      this.correctAttempts += 1;
      this.state.statuses[index] = "correct";
      this.state.typed += got;
      this.state.caretIndex = index + 1;
      this.recordKey(expected, true, latency);
      this.refreshMetrics();
      this.emit({ type: "charCorrect", index, char: got });
      this.emit({ type: "caretMoved", index: this.state.caretIndex });
      this.emit({ type: "metricsUpdated", metrics: this.state.metrics });
      if (this.state.caretIndex >= this.state.target.length && this.config.mode !== "timed") {
        this.finish();
      }
      return true;
    }

    this.incorrectAttempts += 1;
    this.state.statuses[index] = "incorrect";
    this.recordKey(expected, false, latency);
    // Advance on error for flow (standard tutor behavior); typed shows wrong char
    this.state.typed += got;
    this.state.caretIndex = index + 1;
    this.refreshMetrics();
    this.emit({ type: "charIncorrect", index, expected, got });
    this.emit({ type: "caretMoved", index: this.state.caretIndex });
    this.emit({ type: "metricsUpdated", metrics: this.state.metrics });
    if (this.state.caretIndex >= this.state.target.length && this.config.mode !== "timed") {
      this.finish();
    }
    return true;
  }
}
