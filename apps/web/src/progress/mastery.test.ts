import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { evaluateMastery } from "./mastery";
import { getNextLessonId, LESSON_ORDER } from "@/curriculum";
import { meetsMastery } from "@/curriculum/generator";

describe("learning progression", () => {
  it("requires mastery criteria", () => {
    assert.equal(meetsMastery(93, 20, 1, { minAccuracy: 94, minWpm: 5 }), false);
    assert.equal(meetsMastery(94, 5, 1, { minAccuracy: 94, minWpm: 5 }), true);
  });

  it("evaluates lesson mastery from metrics", () => {
    const ok = evaluateMastery(
      "l1-intro",
      {
        correctAttempts: 40,
        incorrectAttempts: 1,
        correctCharsInPlace: 40,
        elapsedMs: 60000,
        netWpm: 8,
        grossWpm: 8,
        accuracy: 97,
        finished: true,
      },
      0,
    );
    assert.equal(ok, true);
  });

  it("unlocks next lesson id in order", () => {
    assert.equal(getNextLessonId("l1-intro"), "l1-keyboard");
    assert.equal(getNextLessonId("l1-right-home"), "l1-gh");
    assert.equal(getNextLessonId("l1-both-hands"), "l2-intro");
    assert.equal(getNextLessonId("l2-intro"), "l2-left-upper");
    assert.equal(getNextLessonId("l2-common-words"), "l3-intro");
    assert.equal(getNextLessonId("l3-intro"), "l3-left-lower");
    assert.equal(getNextLessonId(LESSON_ORDER[LESSON_ORDER.length - 1]), undefined);
  });

  it("requires multiple attempts when mastery asks for them", () => {
    assert.equal(meetsMastery(98, 20, 1, { minAccuracy: 94, minWpm: 8, minAttempts: 2 }), false);
    assert.equal(meetsMastery(98, 20, 2, { minAccuracy: 94, minWpm: 8, minAttempts: 2 }), true);
  });
});
