export type FingerId =
  | "left-pinky"
  | "left-ring"
  | "left-middle"
  | "left-index"
  | "left-thumb"
  | "right-thumb"
  | "right-index"
  | "right-middle"
  | "right-ring"
  | "right-pinky";

export const FINGER_LABELS: Record<FingerId, string> = {
  "left-pinky": "Left pinky",
  "left-ring": "Left ring",
  "left-middle": "Left middle",
  "left-index": "Left index",
  "left-thumb": "Left thumb",
  "right-thumb": "Right thumb",
  "right-index": "Right index",
  "right-middle": "Right middle",
  "right-ring": "Right ring",
  "right-pinky": "Right pinky",
};

/** CSS variable names for finger colors */
export const FINGER_COLOR_VARS: Record<FingerId, string> = {
  "left-pinky": "var(--finger-lp)",
  "left-ring": "var(--finger-lr)",
  "left-middle": "var(--finger-lm)",
  "left-index": "var(--finger-li)",
  "left-thumb": "var(--finger-lt)",
  "right-thumb": "var(--finger-rt)",
  "right-index": "var(--finger-ri)",
  "right-middle": "var(--finger-rm)",
  "right-ring": "var(--finger-rr)",
  "right-pinky": "var(--finger-rp)",
};

const HOME_ROW = new Set(["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", " "]);

/** Normalized lowercase / symbol key → finger for US QWERTY */
export const QWERTY_FINGER_MAP: Record<string, FingerId> = {
  // number row
  "`": "left-pinky",
  "1": "left-pinky",
  "2": "left-ring",
  "3": "left-middle",
  "4": "left-index",
  "5": "left-index",
  "6": "right-index",
  "7": "right-index",
  "8": "right-middle",
  "9": "right-ring",
  "0": "right-pinky",
  "-": "right-pinky",
  "=": "right-pinky",
  // top letter row
  q: "left-pinky",
  w: "left-ring",
  e: "left-middle",
  r: "left-index",
  t: "left-index",
  y: "right-index",
  u: "right-index",
  i: "right-middle",
  o: "right-ring",
  p: "right-pinky",
  "[": "right-pinky",
  "]": "right-pinky",
  "\\": "right-pinky",
  // home row
  a: "left-pinky",
  s: "left-ring",
  d: "left-middle",
  f: "left-index",
  g: "left-index",
  h: "right-index",
  j: "right-index",
  k: "right-middle",
  l: "right-ring",
  ";": "right-pinky",
  "'": "right-pinky",
  // bottom row
  z: "left-pinky",
  x: "left-ring",
  c: "left-middle",
  v: "left-index",
  b: "left-index",
  n: "right-index",
  m: "right-index",
  ",": "right-middle",
  ".": "right-ring",
  "/": "right-pinky",
  // space & modifiers
  " ": "right-thumb",
  shift: "left-pinky",
  "shift-left": "left-pinky",
  "shift-right": "right-pinky",
  backspace: "right-pinky",
  enter: "right-pinky",
  tab: "left-pinky",
  caps: "left-pinky",
};

const SHIFT_CHARS: Record<string, string> = {
  "~": "`",
  "!": "1",
  "@": "2",
  "#": "3",
  $: "4",
  "%": "5",
  "^": "6",
  "&": "7",
  "*": "8",
  "(": "9",
  ")": "0",
  _: "-",
  "+": "=",
  "{": "[",
  "}": "]",
  "|": "\\",
  ":": ";",
  '"': "'",
  "<": ",",
  ">": ".",
  "?": "/",
};

export function normalizeKeyChar(char: string): string {
  if (char.length !== 1) return char.toLowerCase();
  const lower = char.toLowerCase();
  if (SHIFT_CHARS[char]) return SHIFT_CHARS[char];
  return lower;
}

export function requiresShift(char: string): boolean {
  if (char.length !== 1) return false;
  if (char !== char.toLowerCase() && char === char.toUpperCase() && /[A-Z]/.test(char)) {
    return true;
  }
  return char in SHIFT_CHARS;
}

export function getFingerForChar(char: string): FingerId {
  const base = normalizeKeyChar(char);
  return QWERTY_FINGER_MAP[base] ?? "right-index";
}

export function getShiftFingerForChar(char: string): FingerId {
  const typingFinger = getFingerForChar(char);
  // Use opposite-hand shift when possible
  if (typingFinger.startsWith("left")) return "right-pinky";
  return "left-pinky";
}

export function isHomeRowKey(char: string): boolean {
  return HOME_ROW.has(normalizeKeyChar(char));
}

export interface KeyboardKeyDef {
  id: string;
  label: string;
  shiftLabel?: string;
  width?: number; // relative units
  finger: FingerId;
  home?: boolean;
}

export interface KeyboardRow {
  keys: KeyboardKeyDef[];
}

export const QWERTY_LAYOUT: KeyboardRow[] = [
  {
    keys: [
      { id: "`", label: "`", shiftLabel: "~", finger: "left-pinky" },
      { id: "1", label: "1", shiftLabel: "!", finger: "left-pinky" },
      { id: "2", label: "2", shiftLabel: "@", finger: "left-ring" },
      { id: "3", label: "3", shiftLabel: "#", finger: "left-middle" },
      { id: "4", label: "4", shiftLabel: "$", finger: "left-index" },
      { id: "5", label: "5", shiftLabel: "%", finger: "left-index" },
      { id: "6", label: "6", shiftLabel: "^", finger: "right-index" },
      { id: "7", label: "7", shiftLabel: "&", finger: "right-index" },
      { id: "8", label: "8", shiftLabel: "*", finger: "right-middle" },
      { id: "9", label: "9", shiftLabel: "(", finger: "right-ring" },
      { id: "0", label: "0", shiftLabel: ")", finger: "right-pinky" },
      { id: "-", label: "-", shiftLabel: "_", finger: "right-pinky" },
      { id: "=", label: "=", shiftLabel: "+", finger: "right-pinky" },
      { id: "backspace", label: "⌫", width: 2, finger: "right-pinky" },
    ],
  },
  {
    keys: [
      { id: "tab", label: "Tab", width: 1.5, finger: "left-pinky" },
      { id: "q", label: "Q", finger: "left-pinky" },
      { id: "w", label: "W", finger: "left-ring" },
      { id: "e", label: "E", finger: "left-middle" },
      { id: "r", label: "R", finger: "left-index" },
      { id: "t", label: "T", finger: "left-index" },
      { id: "y", label: "Y", finger: "right-index" },
      { id: "u", label: "U", finger: "right-index" },
      { id: "i", label: "I", finger: "right-middle" },
      { id: "o", label: "O", finger: "right-ring" },
      { id: "p", label: "P", finger: "right-pinky" },
      { id: "[", label: "[", shiftLabel: "{", finger: "right-pinky" },
      { id: "]", label: "]", shiftLabel: "}", finger: "right-pinky" },
      { id: "\\", label: "\\", shiftLabel: "|", width: 1.5, finger: "right-pinky" },
    ],
  },
  {
    keys: [
      { id: "caps", label: "Caps", width: 1.75, finger: "left-pinky" },
      { id: "a", label: "A", finger: "left-pinky", home: true },
      { id: "s", label: "S", finger: "left-ring", home: true },
      { id: "d", label: "D", finger: "left-middle", home: true },
      { id: "f", label: "F", finger: "left-index", home: true },
      { id: "g", label: "G", finger: "left-index", home: true },
      { id: "h", label: "H", finger: "right-index", home: true },
      { id: "j", label: "J", finger: "right-index", home: true },
      { id: "k", label: "K", finger: "right-middle", home: true },
      { id: "l", label: "L", finger: "right-ring", home: true },
      { id: ";", label: ";", shiftLabel: ":", finger: "right-pinky", home: true },
      { id: "'", label: "'", shiftLabel: '"', finger: "right-pinky" },
      { id: "enter", label: "Enter", width: 2.25, finger: "right-pinky" },
    ],
  },
  {
    keys: [
      { id: "shift-left", label: "Shift", width: 2.25, finger: "left-pinky" },
      { id: "z", label: "Z", finger: "left-pinky" },
      { id: "x", label: "X", finger: "left-ring" },
      { id: "c", label: "C", finger: "left-middle" },
      { id: "v", label: "V", finger: "left-index" },
      { id: "b", label: "B", finger: "left-index" },
      { id: "n", label: "N", finger: "right-index" },
      { id: "m", label: "M", finger: "right-index" },
      { id: ",", label: ",", shiftLabel: "<", finger: "right-middle" },
      { id: ".", label: ".", shiftLabel: ">", finger: "right-ring" },
      { id: "/", label: "/", shiftLabel: "?", finger: "right-pinky" },
      { id: "shift-right", label: "Shift", width: 2.75, finger: "right-pinky" },
    ],
  },
  {
    keys: [
      { id: "space", label: "", width: 6.5, finger: "right-thumb", home: true },
    ],
  },
];

export function charToKeyId(char: string): string {
  if (char === " ") return "space";
  return normalizeKeyChar(char);
}
