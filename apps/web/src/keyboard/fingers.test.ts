import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getFingerForChar,
  getShiftFingerForChar,
  isHomeRowKey,
  normalizeKeyChar,
  requiresShift,
  QWERTY_FINGER_MAP,
} from "./fingers";

describe("finger mapping", () => {
  it("maps home row letters", () => {
    assert.equal(getFingerForChar("a"), "left-pinky");
    assert.equal(getFingerForChar("s"), "left-ring");
    assert.equal(getFingerForChar("d"), "left-middle");
    assert.equal(getFingerForChar("f"), "left-index");
    assert.equal(getFingerForChar("j"), "right-index");
    assert.equal(getFingerForChar("k"), "right-middle");
    assert.equal(getFingerForChar("l"), "right-ring");
    assert.equal(getFingerForChar(";"), "right-pinky");
  });

  it("maps number row", () => {
    assert.equal(getFingerForChar("1"), "left-pinky");
    assert.equal(getFingerForChar("5"), "left-index");
    assert.equal(getFingerForChar("6"), "right-index");
    assert.equal(getFingerForChar("0"), "right-pinky");
  });

  it("maps punctuation", () => {
    assert.equal(getFingerForChar(","), "right-middle");
    assert.equal(getFingerForChar("."), "right-ring");
    assert.equal(getFingerForChar("/"), "right-pinky");
  });

  it("handles shift characters", () => {
    assert.equal(requiresShift("A"), true);
    assert.equal(requiresShift("!"), true);
    assert.equal(normalizeKeyChar("!"), "1");
    assert.equal(getShiftFingerForChar("A"), "right-pinky");
    assert.equal(getShiftFingerForChar("P"), "left-pinky");
  });

  it("identifies home-row positioning", () => {
    assert.equal(isHomeRowKey("f"), true);
    assert.equal(isHomeRowKey("j"), true);
    assert.equal(isHomeRowKey("q"), false);
  });

  it("covers all letter keys", () => {
    for (const letter of "abcdefghijklmnopqrstuvwxyz") {
      assert.ok(QWERTY_FINGER_MAP[letter]);
    }
  });
});
