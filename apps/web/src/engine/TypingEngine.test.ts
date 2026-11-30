import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { TypingEngine } from "./TypingEngine";
import { computeMetrics } from "./metrics";

function key(char: string): KeyboardEvent {
  return {
    key: char,
    ctrlKey: false,
    metaKey: false,
    altKey: false,
    preventDefault() {},
  } as KeyboardEvent;
}

describe("computeMetrics", () => {
  it("calculates net WPM using correct chars / 5 / minutes", () => {
    const m = computeMetrics({
      correctAttempts: 50,
      incorrectAttempts: 0,
      correctCharsInPlace: 50,
      totalCharsAttempted: 50,
      elapsedMs: 60000,
      finished: true,
    });
    assert.equal(m.netWpm, 10);
    assert.equal(m.accuracy, 100);
  });

  it("keeps incorrect attempts in accuracy denominator", () => {
    const m = computeMetrics({
      correctAttempts: 8,
      incorrectAttempts: 2,
      correctCharsInPlace: 8,
      totalCharsAttempted: 10,
      elapsedMs: 60000,
      finished: true,
    });
    assert.equal(m.accuracy, 80);
  });
});

describe("TypingEngine", () => {
  it("detects correct and incorrect characters", () => {
    const engine = new TypingEngine({ target: "ab", allowBackspace: true });
    engine.handleKeyDown(key("a"));
    assert.equal(engine.getState().statuses[0], "correct");
    engine.handleKeyDown(key("x"));
    assert.equal(engine.getState().statuses[1], "incorrect");
    assert.equal(engine.getMetrics().incorrectAttempts, 1);
    assert.equal(engine.getMetrics().correctAttempts, 1);
  });

  it("supports backspace without erasing incorrect attempt count", () => {
    const engine = new TypingEngine({ target: "ab", allowBackspace: true });
    engine.handleKeyDown(key("a"));
    engine.handleKeyDown(key("x"));
    assert.equal(engine.getMetrics().incorrectAttempts, 1);
    engine.handleKeyDown({
      key: "Backspace",
      ctrlKey: false,
      metaKey: false,
      altKey: false,
      preventDefault() {},
    } as KeyboardEvent);
    assert.equal(engine.getState().caretIndex, 1);
    assert.equal(engine.getMetrics().incorrectAttempts, 1);
  });

  it("handles shift/uppercase and punctuation", () => {
    const engine = new TypingEngine({ target: "A!", allowBackspace: false });
    engine.handleKeyDown(key("A"));
    engine.handleKeyDown(key("!"));
    assert.equal(engine.getState().metrics.finished, true);
    assert.equal(engine.getMetrics().accuracy, 100);
  });

  it("ignores modifier shortcuts", () => {
    const engine = new TypingEngine({ target: "a" });
    const consumed = engine.handleKeyDown({
      key: "a",
      ctrlKey: true,
      metaKey: false,
      altKey: false,
      preventDefault() {},
    } as KeyboardEvent);
    assert.equal(consumed, false);
    assert.equal(engine.getState().caretIndex, 0);
  });
});
