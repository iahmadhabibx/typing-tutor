import type { LessonDef, MasteryCriteria, ModuleDef } from "../types";

const ACCURACY = 94;

function mastery(minWpm: number, minAttempts?: number): MasteryCriteria {
  return minAttempts === undefined
    ? { minAccuracy: ACCURACY, minWpm }
    : { minAccuracy: ACCURACY, minWpm, minAttempts };
}

const HOME_KEYS = ["a", "s", "d", "f", "j", "k", "l", ";"];
const HOME_KEYS_FULL = ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"];
const TOP_KEYS = ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"];
const BOTTOM_KEYS = ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"];

/* -------------------------------------------------------------------------- */
/* Level 1 - Home Row Foundations                                             */
/* -------------------------------------------------------------------------- */

const level1Lessons: LessonDef[] = [
  {
    id: "l1-intro",
    level: 1,
    title: "Welcome to Touch Typing",
    objective:
      "Understand how this course works and type your very first characters using the home row.",
    instructions:
      "Touch typing means typing without looking at the keys. This course builds that skill one step at a time. The golden rule: accuracy first, speed second. Speed comes naturally once your fingers know where to go. Rest your fingers lightly on a s d f (left hand) and j k l ; (right hand), then type the text slowly and carefully. If you make a mistake, slow down.",
    keysIntroduced: HOME_KEYS,
    exercises: [
      {
        id: "l1-intro-ex1",
        mode: "home-row",
        title: "Your first keys",
        text: "asdf jkl; asdf jkl; asdf jkl; asdf jkl;",
        keys: HOME_KEYS,
        allowBackspace: true,
      },
    ],
    mastery: mastery(5),
  },
  {
    id: "l1-keyboard",
    level: 1,
    title: "Know Your Keyboard",
    objective:
      "Learn the layout of the keyboard: four main rows and which finger owns which keys.",
    instructions:
      "The letter keys sit in three rows: the top row (q w e r t y u i o p), the home row (a s d f g h j k l ;) and the bottom row (z x c v b n m). Each finger is responsible for a column of keys. The home row is your base: every finger returns here after reaching for another key. Notice the small bumps on f and j; they let you find the home position without looking. Practice the home row slowly.",
    keysIntroduced: HOME_KEYS,
    exercises: [
      {
        id: "l1-keyboard-ex1",
        mode: "home-row",
        title: "Find the home position",
        text: "fj fj fj fj dk dk dk dk sl sl sl sl a; a; a; a;",
        keys: HOME_KEYS,
        allowBackspace: true,
      },
      {
        id: "l1-keyboard-ex2",
        mode: "home-row",
        title: "Home row rhythm",
        text: "asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj",
        keys: HOME_KEYS,
        allowBackspace: true,
      },
    ],
    mastery: mastery(5),
  },
  {
    id: "l1-posture",
    level: 1,
    title: "Posture and Hand Position",
    objective:
      "Set up a healthy posture and hand position that prevents strain and supports accuracy.",
    instructions:
      "Sit up straight with your feet flat on the floor. Keep your elbows near your sides, bent at about 90 degrees, and your wrists level and relaxed, not resting heavily on the desk. Your screen should be at eye level, about an arm's length away. Curve your fingers gently over the home row and use a light touch. Type the practice text below while keeping this posture, and take a short break if you feel tension.",
    keysIntroduced: HOME_KEYS,
    exercises: [
      {
        id: "l1-posture-ex1",
        mode: "home-row",
        title: "Relaxed hands",
        text: "ask ask ask all all all fall fall fall sad sad sad lad lad lad",
        keys: HOME_KEYS,
        allowBackspace: true,
      },
    ],
    mastery: mastery(5),
  },
  {
    id: "l1-home-row",
    level: 1,
    title: "The Home Row",
    objective:
      "Type all eight home row keys with the correct fingers and return to home position every time.",
    instructions:
      "Left hand: pinky on a, ring on s, middle on d, index on f. Right hand: index on j, middle on k, ring on l, pinky on ;. Both thumbs rest on the space bar. Press each key with its assigned finger and return it to home. Keep your eyes on the screen, not on your hands. Aim for smooth, even rhythm rather than speed.",
    keysIntroduced: HOME_KEYS,
    exercises: [
      {
        id: "l1-home-row-ex1",
        mode: "home-row",
        title: "Alternating hands",
        text: "ak sl d; fj ak sl d; fj ak sl d; fj ak sl d; fj",
        keys: HOME_KEYS,
        allowBackspace: true,
      },
      {
        id: "l1-home-row-ex2",
        mode: "home-row",
        title: "Home row patterns",
        text: "add fad sad lad dad ask all fall salad flask alfalfa",
        keys: HOME_KEYS,
        allowBackspace: true,
      },
    ],
    mastery: mastery(5),
  },
  {
    id: "l1-left-home",
    level: 1,
    title: "Left Hand Home Keys",
    objective: "Master the left hand home keys: a, s, d and f.",
    instructions:
      "Place your left pinky on a, ring finger on s, middle finger on d and index finger on f. Type each key with its own finger, then let the finger spring back to home. Do not twist your wrist or slide your hand. Work for accuracy: it is better to type slowly with no errors than quickly with many.",
    keysIntroduced: ["a", "s", "d", "f"],
    exercises: [
      {
        id: "l1-left-home-ex1",
        mode: "key",
        title: "Left hand drills",
        text: "asdf asdf fdsa fdsa asdf fdsa sdfa dfas fasd adsf asdf fdsa",
        keys: ["a", "s", "d", "f"],
        allowBackspace: true,
      },
      {
        id: "l1-left-home-ex2",
        mode: "word",
        title: "Left hand words",
        text: "sad fad dad add fads dads adds sass fass sadsad",
        keys: ["a", "s", "d", "f"],
        allowBackspace: true,
      },
    ],
    mastery: mastery(6),
  },
  {
    id: "l1-right-home",
    level: 1,
    title: "Right Hand Home Keys",
    objective: "Master the right hand home keys: j, k, l and ;.",
    instructions:
      "Place your right index finger on j, middle finger on k, ring finger on l and pinky on the semicolon. The pinky is the weakest finger, so be patient with it. Press each key with its own finger and return to home after every keystroke. Keep your wrist relaxed and aim for steady accuracy.",
    keysIntroduced: ["j", "k", "l", ";"],
    exercises: [
      {
        id: "l1-right-home-ex1",
        mode: "key",
        title: "Right hand drills",
        text: "jkl; jkl; ;lkj ;lkj jkl; ;lkj klj; lj;k jkl; ;lkj",
        keys: ["j", "k", "l", ";"],
        allowBackspace: true,
      },
      {
        id: "l1-right-home-ex2",
        mode: "word",
        title: "Right hand patterns",
        text: "jj kk ll ;; jk kl l; jkl kjl lkj ;jk ;kl jkl; ;lkj",
        keys: ["j", "k", "l", ";"],
        allowBackspace: true,
      },
    ],
    mastery: mastery(6),
  },
  {
    id: "l1-gh",
    level: 1,
    title: "Meet G and H",
    objective:
      "Learn the center home-row keys g and h — the index-finger stretches from f and j.",
    instructions:
      "Keep your fingers on a s d f and j k l ;. Reach g with your left index finger from f (one key inward). Reach h with your right index finger from j (one key inward). Do not move your whole hand — only the index finger stretches, then returns to f or j. These two keys are easy to skip in early practice, so drill them carefully.",
    keysIntroduced: ["g", "h"],
    tutorial: [
      {
        title: "Home anchors first",
        body: "Rest on A S D F and J K L ;. G and H sit between the hands on the home row — they are short index-finger stretches, not new rows.",
        activeChar: "f",
      },
      {
        title: "Left index → G",
        body: "From F, stretch your left index one key inward to G. Keep the other fingers planted. Press G, then return to F.",
        activeChar: "g",
      },
      {
        title: "Right index → H",
        body: "From J, stretch your right index one key inward to H. Same rule: only the index moves, then back to J.",
        activeChar: "h",
      },
      {
        title: "Ready to drill",
        body: "Next you will practice F↔G and J↔H reaches, then words that use G and H a lot. Slow and accurate beats fast and messy.",
        activeChar: "j",
      },
    ],
    exercises: [
      {
        id: "l1-gh-ex1",
        mode: "key",
        title: "G and H reaches",
        text: "fg fg fg jh jh jh fg jh fg jh gf hj gf hj fghj jhgf fg hj gf jh",
        keys: ["f", "g", "h", "j"],
        allowBackspace: true,
      },
      {
        id: "l1-gh-ex2",
        mode: "key",
        title: "G H with home anchors",
        text: "fag hag gag jag half gaff flash glass flags has had glad gash hall",
        keys: HOME_KEYS_FULL,
        allowBackspace: true,
      },
      {
        id: "l1-gh-ex3",
        mode: "word",
        title: "G and H words",
        text: "had has hall half glad gash flag flash glass gaff hags jags high high",
        keys: HOME_KEYS_FULL,
        allowBackspace: true,
      },
    ],
    mastery: mastery(7),
  },
  {
    id: "l1-home-practice",
    level: 1,
    title: "Home Row Practice",
    objective: "Combine the full home row — including g and h — in real words with steady accuracy.",
    instructions:
      "Now put both hands together on the full home row: a s d f g h j k l ;. Alternate hands where you can, stretch for g and h with the index fingers only, and keep your other fingers curved on home. Use the thumb for the space bar. Watch the screen and keep errors low.",
    keysIntroduced: HOME_KEYS_FULL,
    exercises: [
      {
        id: "l1-home-practice-ex1",
        mode: "word",
        title: "Home row words",
        text: "a lad had a flask; a lass has a salad; dad asks all; ask a glad lad; half a glass",
        keys: HOME_KEYS_FULL,
        allowBackspace: true,
      },
      {
        id: "l1-home-practice-ex2",
        mode: "home-row",
        title: "Mixed home row",
        text: "all lads ask dads; sad flasks fall; a salad fad; half glass; flags flash; had a jag",
        keys: HOME_KEYS_FULL,
        allowBackspace: true,
      },
      {
        id: "l1-home-practice-ex3",
        mode: "word",
        title: "More G and H practice",
        text: "gh gh hg hg gash flash glass flags halls half glad has had high gaff hags",
        keys: HOME_KEYS_FULL,
        allowBackspace: true,
      },
    ],
    mastery: mastery(8),
  },
  {
    id: "l1-both-hands",
    level: 1,
    title: "Both Hands Together",
    objective: "Build rhythm by alternating smoothly between left and right hands on the full home row.",
    instructions:
      "Type the lines below with an even rhythm, as if tapping a beat. Alternating hands is the heart of fast typing, because one hand can prepare while the other types. Include g and h in the flow. Keep a steady pace, never rush, and fix problems by slowing down rather than speeding up.",
    keysIntroduced: HOME_KEYS_FULL,
    exercises: [
      {
        id: "l1-both-hands-ex1",
        mode: "home-row",
        title: "Alternating rhythm",
        text: "ja ks ld ;f ja ks ld ;f fj dk sl a; fg jh gf hj fad had glad half",
        keys: HOME_KEYS_FULL,
        allowBackspace: true,
      },
      {
        id: "l1-both-hands-ex2",
        mode: "word",
        title: "Level 1 review",
        text: "a sad lad; a glad lass; ask dad all; flask sad; salad fall; half a glass; flags flash",
        keys: HOME_KEYS_FULL,
        allowBackspace: true,
      },
    ],
    mastery: mastery(8, 2),
  },
];

/* -------------------------------------------------------------------------- */
/* Level 2 - Top Row                                                          */
/* -------------------------------------------------------------------------- */

const level2Lessons: LessonDef[] = [
  {
    id: "l2-intro",
    level: 2,
    title: "Top Row Finger Map",
    objective:
      "Learn which finger owns each top-row key before you start drilling q through p.",
    instructions:
      "Stay anchored on the home row. Reach UP with the same finger that owns that column — do not slide your whole hand. Left hand: pinky → q, ring → w, middle → e, index → r and t. Right hand: index → y and u, middle → i, ring → o, pinky → p. After every top-row key, return straight to home (a s d f / j k l ;). Watch the on-screen keyboard colors and say the finger name to yourself as you reach.",
    keysIntroduced: TOP_KEYS,
    tutorial: [
      {
        title: "Stay on home row",
        body: "Before reaching up, plant your fingers on A S D F (left) and J K L ; (right). Home row is your base — every top-row reach starts and ends here.",
        activeChar: "f",
      },
      {
        title: "Left pinky → Q",
        body: "From A, reach straight up with your left pinky to Q. Keep the other fingers on home. Press Q, then return the pinky to A.",
        activeChar: "q",
      },
      {
        title: "Left ring → W",
        body: "From S, reach up with your left ring finger to W. Only that finger moves. Return to S after the key.",
        activeChar: "w",
      },
      {
        title: "Left middle → E",
        body: "From D, reach up with your left middle finger to E. This is one of the most common letters — make the path feel natural.",
        activeChar: "e",
      },
      {
        title: "Left index → R",
        body: "From F, reach up with your left index to R. Keep your hand still; only the index finger stretches.",
        activeChar: "r",
      },
      {
        title: "Left index stretch → T",
        body: "Still with the left index, stretch one more key inward to T. Return to F every time. Do not drag the whole hand.",
        activeChar: "t",
      },
      {
        title: "Right index → Y",
        body: "From J, stretch your right index inward/up to Y. Same rule: one finger moves, then back to J.",
        activeChar: "y",
      },
      {
        title: "Right index → U",
        body: "From J, reach straight up with your right index to U. Y and U both belong to the right index.",
        activeChar: "u",
      },
      {
        title: "Right middle → I",
        body: "From K, reach up with your right middle finger to I. Return to K after each press.",
        activeChar: "i",
      },
      {
        title: "Right ring → O",
        body: "From L, reach up with your right ring finger to O. Keep the pinky ready on semicolon.",
        activeChar: "o",
      },
      {
        title: "Right pinky → P",
        body: "From semicolon (;), reach up with your right pinky to P. Pinky keys feel weak at first — go slowly and accurately.",
        activeChar: "p",
      },
      {
        title: "Ready to drill",
        body: "You now know the full top-row map. Next you will practice left-hand reaches, then right-hand reaches, then both together. Accuracy first — speed comes later.",
        activeChar: "j",
      },
    ],
    exercises: [
      {
        id: "l2-intro-ex1",
        mode: "key",
        title: "Map left top keys",
        text: "aq aq sw sw de de fr fr ft ft aq sw de fr ft qa ws ed rf tf",
        keys: ["q", "w", "e", "r", "t", "a", "s", "d", "f"],
        allowBackspace: true,
      },
      {
        id: "l2-intro-ex2",
        mode: "key",
        title: "Map right top keys",
        text: "jy jy ju ju ki ki lo lo ;p ;p jy ju ki lo ;p yj uj ik ol p;",
        keys: ["y", "u", "i", "o", "p", "j", "k", "l", ";"],
        allowBackspace: true,
      },
      {
        id: "l2-intro-ex3",
        mode: "key",
        title: "Full top-row map",
        text: "q a w s e d r f t f y j u j i k o l p ; qwer tyui op qwer asdf jkl;",
        keys: [...TOP_KEYS, ...HOME_KEYS],
        allowBackspace: true,
      },
    ],
    mastery: mastery(6),
  },
  {
    id: "l2-left-upper",
    level: 2,
    title: "Left Hand Upper Row",
    objective: "Learn to reach q, w, e, r and t with the left hand and return to home.",
    instructions:
      "Reach up from the home row: pinky to q, ring to w, middle to e, index to r (and t, which is a stretch for the index finger). After each reach, bring the finger straight back to its home key. Do not lift the whole hand. Go slowly until each reach feels automatic.",
    keysIntroduced: ["q", "w", "e", "r", "t"],
    exercises: [
      {
        id: "l2-left-upper-ex1",
        mode: "key",
        title: "Upper row reaches",
        text: "qa qa ws ws ed ed fr fr ft ft qa ws ed fr ft qa ws ed fr ft",
        keys: ["q", "w", "e", "r", "t", "a", "s", "d", "f"],
        allowBackspace: true,
      },
      {
        id: "l2-left-upper-ex2",
        mode: "word",
        title: "Left hand words",
        text: "we wet red read sat set safe water after dear tear fetch street",
        keys: ["q", "w", "e", "r", "t", "a", "s", "d", "f"],
        allowBackspace: true,
      },
    ],
    mastery: mastery(8),
  },
  {
    id: "l2-right-upper",
    level: 2,
    title: "Right Hand Upper Row",
    objective: "Learn to reach y, u, i, o and p with the right hand and return to home.",
    instructions:
      "Reach up with your right hand: index to u (and y), middle to i, ring to o, pinky to p. The index finger covers two columns on the upper row, y and u, so stretch it without moving the other fingers. Return to j k l ; after every key.",
    keysIntroduced: ["y", "u", "i", "o", "p"],
    exercises: [
      {
        id: "l2-right-upper-ex1",
        mode: "key",
        title: "Upper row reaches",
        text: "jy jy ju ju ki ki lo lo ;p ;p jy ju ki lo ;p jy ju ki lo ;p",
        keys: ["y", "u", "i", "o", "p", "j", "k", "l", ";"],
        allowBackspace: true,
      },
      {
        id: "l2-right-upper-ex2",
        mode: "word",
        title: "Right hand words",
        text: "you your pop pup lip lop oil yo opium upon pool poll jump",
        keys: ["y", "u", "i", "o", "p", "j", "k", "l", ";"],
        allowBackspace: true,
      },
    ],
    mastery: mastery(8),
  },
  {
    id: "l2-home-upper",
    level: 2,
    title: "Home and Upper Rows",
    objective: "Combine the home row and the whole upper row in real words.",
    instructions:
      "Now use both rows with both hands. Concentrate on the correct finger for each key and return to home position after every reach. Watch for mistakes with neighbouring keys such as e/r and i/o. Accuracy over speed.",
    keysIntroduced: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    exercises: [
      {
        id: "l2-home-upper-ex1",
        mode: "word",
        title: "Two-row words",
        text: "the top pie quit write rope were pretty power outer tower quiet outside uproar worry",
        allowBackspace: true,
      },
      {
        id: "l2-home-upper-ex2",
        mode: "word",
        title: "Short phrases",
        text: "we put it up; you pour tea; they write poetry; her pet is quite tired; tulips are pretty",
        allowBackspace: true,
      },
    ],
    mastery: mastery(10),
  },
  {
    id: "l2-common-words",
    level: 2,
    title: "Common Words: Two Rows",
    objective: "Type frequently used words built from the home and upper rows.",
    instructions:
      "These are everyday words made only of keys you already know. Type each word as a single smooth motion rather than letter by letter. Keep a regular rhythm, and slow down whenever you make an error.",
    exercises: [
      {
        id: "l2-common-words-ex1",
        mode: "word",
        title: "Everyday words",
        text: "you are the one who was out for her did she let you try it too tell stay yet will",
        allowBackspace: true,
      },
      {
        id: "l2-common-words-ex2",
        mode: "word",
        title: "Word flow",
        text: "these are your pets; those words rule; we will try to write it; the quiet poet is here",
        allowBackspace: true,
      },
    ],
    mastery: mastery(10, 2),
  },
];

/* -------------------------------------------------------------------------- */
/* Level 3 - Bottom Row                                                       */
/* -------------------------------------------------------------------------- */

const level3Lessons: LessonDef[] = [
  {
    id: "l3-intro",
    level: 3,
    title: "Bottom Row Finger Map",
    objective:
      "Learn which finger owns each bottom-row key before drilling z through slash.",
    instructions:
      "Stay on the home row, then curl DOWN — do not scoot your wrists forward. Left hand: pinky → z, ring → x, middle → c, index → v and b. Right hand: index → n and m, middle → comma, ring → period, pinky → slash. Return to home after every reach. Bottom-row keys feel farther away at first; slow, deliberate reaches build accuracy faster than rushing.",
    keysIntroduced: BOTTOM_KEYS,
    tutorial: [
      {
        title: "Stay on home row",
        body: "Keep fingers on A S D F and J K L ;. Bottom-row keys are reached by curling down — never by sliding your wrists forward on the desk.",
        activeChar: "j",
      },
      {
        title: "Left pinky → Z",
        body: "From A, curl your left pinky down to Z. Press lightly, then spring back to A. Pinky keys feel awkward at first — go slow.",
        activeChar: "z",
      },
      {
        title: "Left ring → X",
        body: "From S, curl your left ring finger down to X. Keep the rest of the hand quiet on home.",
        activeChar: "x",
      },
      {
        title: "Left middle → C",
        body: "From D, curl your left middle finger down to C. Return to D after every press.",
        activeChar: "c",
      },
      {
        title: "Left index → V",
        body: "From F, curl your left index down to V. Only the index moves.",
        activeChar: "v",
      },
      {
        title: "Left index stretch → B",
        body: "Still with the left index, stretch inward to B. This is a longer reach — stay accurate, then return to F.",
        activeChar: "b",
      },
      {
        title: "Right index → N",
        body: "From J, curl your right index down to N. N and M both belong to the right index.",
        activeChar: "n",
      },
      {
        title: "Right index → M",
        body: "From J, curl slightly differently to reach M. Press M, then return to J.",
        activeChar: "m",
      },
      {
        title: "Right middle → comma",
        body: "From K, curl your right middle finger down to the comma key. Useful in almost every sentence.",
        activeChar: ",",
      },
      {
        title: "Right ring → period",
        body: "From L, curl your right ring finger down to the period. Return to L after each press.",
        activeChar: ".",
      },
      {
        title: "Right pinky → slash",
        body: "From semicolon (;), curl your right pinky down to slash (/). Take it slowly — pinky accuracy matters more than speed.",
        activeChar: "/",
      },
      {
        title: "Ready to drill",
        body: "You now know the bottom-row map. Next you will practice left-hand reaches, then right-hand reaches, then mix all three letter rows.",
        activeChar: "f",
      },
    ],
    exercises: [
      {
        id: "l3-intro-ex1",
        mode: "key",
        title: "Map left bottom keys",
        text: "az az sx sx dc dc fv fv fb fb az sx dc fv fb za xs cd vf bf",
        keys: ["z", "x", "c", "v", "b", "a", "s", "d", "f"],
        allowBackspace: true,
      },
      {
        id: "l3-intro-ex2",
        mode: "key",
        title: "Map right bottom keys",
        text: "jn jn jm jm k, k, l. l. ;/ ;/ jn jm k, l. ;/ nj mj ,k .l /;",
        keys: ["n", "m", ",", ".", "/", "j", "k", "l", ";"],
        allowBackspace: true,
      },
      {
        id: "l3-intro-ex3",
        mode: "key",
        title: "Full bottom-row map",
        text: "z a x s c d v f b f n j m j , k . l / ; zxcv bnm, ./ asdf jkl;",
        keys: [...BOTTOM_KEYS, ...HOME_KEYS],
        allowBackspace: true,
      },
    ],
    mastery: mastery(8),
  },
  {
    id: "l3-left-lower",
    level: 3,
    title: "Left Hand Lower Row",
    objective: "Learn to reach z, x, c, v and b with the left hand.",
    instructions:
      "Curl your left fingers down from the home row: pinky to z, ring to x, middle to c, index to v (and b). Keep your other fingers resting on home keys. The bottom row feels awkward at first, so move slowly and return home every time.",
    keysIntroduced: ["z", "x", "c", "v", "b"],
    exercises: [
      {
        id: "l3-left-lower-ex1",
        mode: "key",
        title: "Lower row reaches",
        text: "az az sx sx dc dc fv fv fb fb az sx dc fv fb az sx dc fv fb",
        keys: ["z", "x", "c", "v", "b", "a", "s", "d", "f"],
        allowBackspace: true,
      },
      {
        id: "l3-left-lower-ex2",
        mode: "word",
        title: "Left hand words",
        text: "cab bad bed cave verb zebra vex fox box back cabbage vacant crab",
        keys: ["z", "x", "c", "v", "b", "a", "s", "d", "f", "e", "r", "t", "w"],
        allowBackspace: true,
      },
    ],
    mastery: mastery(10),
  },
  {
    id: "l3-right-lower",
    level: 3,
    title: "Right Hand Lower Row",
    objective: "Learn to reach n, m, comma, period and slash with the right hand.",
    instructions:
      "Your right index finger covers n and m, the middle finger types the comma, the ring finger the period and the pinky the slash. Curl your fingers down and return home each time. Keep your wrists steady.",
    keysIntroduced: ["n", "m", ",", ".", "/"],
    exercises: [
      {
        id: "l3-right-lower-ex1",
        mode: "key",
        title: "Lower row reaches",
        text: "jn jn jm jm k, k, l. l. ;/ ;/ jn jm k, l. ;/ jn jm k, l. ;/",
        keys: ["n", "m", ",", ".", "/", "j", "k", "l", ";"],
        allowBackspace: true,
      },
      {
        id: "l3-right-lower-ex2",
        mode: "word",
        title: "Right hand words",
        text: "men man nun mom him ink moon money minimum. noon, mill, ninny. union/onion",
        keys: ["n", "m", ",", ".", "/", "j", "k", "l", ";", "i", "o", "u", "p", "y"],
        allowBackspace: true,
      },
    ],
    mastery: mastery(10),
  },
  {
    id: "l3-all-rows",
    level: 3,
    title: "All Three Letter Rows",
    objective: "Use the top, home and bottom rows together in complete words.",
    instructions:
      "You now know every letter key. Type words that use all three rows, keeping each finger responsible for its own column. Return to home position after each reach and avoid looking at the keyboard.",
    exercises: [
      {
        id: "l3-all-rows-ex1",
        mode: "word",
        title: "Full alphabet words",
        text: "quick brown fox jumps over lazy dogs maze vex zebra mix climb market number computer",
        allowBackspace: true,
      },
      {
        id: "l3-all-rows-ex2",
        mode: "word",
        title: "Pangram practice",
        text: "the quick brown fox jumps over the lazy dog. pack my box with five dozen liquor jugs.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(12),
  },
  {
    id: "l3-mixed",
    level: 3,
    title: "Mixed Letter Practice",
    objective: "Consolidate all letter keys with varied words and short phrases.",
    instructions:
      "This review mixes every letter. Stay relaxed, keep a steady rhythm and correct your errors by slowing down. When you can complete these lines with high accuracy, you are ready to add numbers and punctuation.",
    exercises: [
      {
        id: "l3-mixed-ex1",
        mode: "word",
        title: "Mixed words",
        text: "balance cabin zoom fix vivid mango kitchen window pencil rhythm jungle magnet velvet complex",
        allowBackspace: true,
      },
      {
        id: "l3-mixed-ex2",
        mode: "random",
        title: "Letter review",
        text: "we can mix, zip, and box every item, but we must never rush. a calm hand makes a clean line.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(12, 2),
  },
];

/* -------------------------------------------------------------------------- */
/* Level 4 - Numbers, Punctuation, Capitals                                   */
/* -------------------------------------------------------------------------- */

const level4Lessons: LessonDef[] = [
  {
    id: "l4-numbers",
    level: 4,
    title: "The Number Row",
    objective: "Type the digits 0 to 9 using the correct fingers.",
    instructions:
      "Reach up from the home row: left pinky 1, ring 2, middle 3, index 4 and 5; right index 6 and 7, middle 8, ring 9, pinky 0. Move only the finger needed and return home. Numbers need extra care, so type slowly and accurately.",
    keysIntroduced: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    exercises: [
      {
        id: "l4-numbers-ex1",
        mode: "key",
        title: "Number drills",
        text: "12345 67890 54321 09876 13579 24680 1234567890 0987654321",
        keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
        allowBackspace: true,
      },
      {
        id: "l4-numbers-ex2",
        mode: "word",
        title: "Numbers in context",
        text: "there are 24 hours in 1 day, 7 days in 1 week, 52 weeks in 1 year, and 365 days in total.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(15),
  },
  {
    id: "l4-punctuation",
    level: 4,
    title: "Punctuation Marks",
    objective: "Use common punctuation: period, comma, apostrophe, hyphen, question mark and more.",
    instructions:
      "Punctuation is part of normal writing, so practise it carefully. The right pinky handles the apostrophe, semicolon, colon and hyphen area. Take it slowly and keep your hands anchored on the home row.",
    keysIntroduced: [".", ",", "'", "-", "?", "!", ":", ";"],
    exercises: [
      {
        id: "l4-punctuation-ex1",
        mode: "sentence",
        title: "Punctuation basics",
        text: "it's late, isn't it? yes; we can't stay. well-known, hard-working, up-to-date: that's the plan!",
        allowBackspace: true,
      },
      {
        id: "l4-punctuation-ex2",
        mode: "sentence",
        title: "Punctuated sentences",
        text: "what time is it? it's ten o'clock. don't be late; we'll leave soon, so hurry up!",
        allowBackspace: true,
      },
    ],
    mastery: mastery(15),
  },
  {
    id: "l4-capitals",
    level: 4,
    title: "Capital Letters",
    objective: "Type capital letters using the shift key on the opposite hand.",
    instructions:
      "To capitalise a letter typed with your left hand, hold the right shift with your right pinky; for a right-hand letter, use the left shift with your left pinky. Press shift, tap the letter, and release both together. Never use the same hand for shift and letter.",
    keysIntroduced: ["Shift"],
    exercises: [
      {
        id: "l4-capitals-ex1",
        mode: "word",
        title: "Capital words",
        text: "Alice Bob Carol David Emma Frank Grace Henry Irene James Karen Louis Maria Nathan Olivia Peter",
        allowBackspace: true,
      },
      {
        id: "l4-capitals-ex2",
        mode: "sentence",
        title: "Names and places",
        text: "Maria lives in Paris. Peter visited Tokyo and London. Sarah and John met in Toronto last May.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(15),
  },
  {
    id: "l4-shift",
    level: 4,
    title: "Shift Key Symbols",
    objective: "Use shift for symbols on the number row such as ! @ # $ % and parentheses.",
    instructions:
      "Hold shift with the pinky opposite to the key's hand, then press the number key with its normal finger. Common symbols include ! @ # $ % ^ & * ( ). Keep each movement deliberate and release shift before moving on.",
    keysIntroduced: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    exercises: [
      {
        id: "l4-shift-ex1",
        mode: "key",
        title: "Shifted symbols",
        text: "!@#$% ^&*() !@#$% ^&*() 1! 2@ 3# 4$ 5% 6^ 7& 8* 9( 0)",
        keys: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
        allowBackspace: true,
      },
      {
        id: "l4-shift-ex2",
        mode: "word",
        title: "Symbols in use",
        text: "Save 20% today! Email me@home.com (call 555-0199) & ask for #7. Total: $45.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(15),
  },
  {
    id: "l4-special",
    level: 4,
    title: "Special Characters",
    objective: "Type brackets, quotes, slashes, equals, plus and similar characters accurately.",
    instructions:
      "These characters are used in everyday writing and in code. The right pinky handles most of them: [ ] { } \\ | ' \" = + _. Reach carefully and return home. Do not guess; if you are unsure where a key is, slow down and find it by feel.",
    keysIntroduced: ["[", "]", "{", "}", "\\", "|", "'", "\"", "=", "+", "_", "<", ">", "~", "`"],
    exercises: [
      {
        id: "l4-special-ex1",
        mode: "key",
        title: "Special key drills",
        text: "[] {} () <> \"\" '' = + _ - \\ | ~ ` [a] {b} (c) <d> \"e\" 'f'",
        keys: ["[", "]", "{", "}", "(", ")", "<", ">", "\"", "'", "=", "+", "_", "-", "\\", "|", "~", "`"],
        allowBackspace: true,
      },
      {
        id: "l4-special-ex2",
        mode: "word",
        title: "Specials in context",
        text: "x = a + b; y = [1, 2, 3]; name = \"Ann\"; path = C:\\files\\notes; a | b; item_count < 10 > 2",
        allowBackspace: true,
      },
    ],
    mastery: mastery(15),
  },
  {
    id: "l4-full",
    level: 4,
    title: "Full Keyboard Review",
    objective: "Combine letters, numbers, capitals and punctuation in realistic text.",
    instructions:
      "This lesson uses the entire keyboard. Pay attention to shift usage, punctuation and numbers. Keep your eyes on the screen and focus on accuracy: a clean 94% beats a fast and messy run.",
    exercises: [
      {
        id: "l4-full-ex1",
        mode: "sentence",
        title: "Full keyboard text",
        text: "On March 14, 2025, Dr. Smith's team tested 38 new designs (version 2.1). 'Quality first,' she said; 92% passed!",
        allowBackspace: true,
      },
      {
        id: "l4-full-ex2",
        mode: "sentence",
        title: "Everyday details",
        text: "Meet me at 6:30 p.m. on 5th Avenue. Bring $20, your ID & a pen. Call 555-0142 if you're late - don't wait!",
        allowBackspace: true,
      },
    ],
    mastery: mastery(18, 2),
  },
];

/* -------------------------------------------------------------------------- */
/* Level 5 - Words                                                            */
/* -------------------------------------------------------------------------- */

const COMMON_WORDS = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
  "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
  "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
  "an", "will", "my", "one", "all", "would", "there", "their", "what", "so",
];

const level5Lessons: LessonDef[] = [
  {
    id: "l5-common",
    level: 5,
    title: "Most Common Words",
    objective: "Build speed on the most frequently used English words.",
    instructions:
      "The words below make up a large share of everyday writing. Typing them from muscle memory is the fastest way to improve your overall speed. Treat each word as a single unit and keep your rhythm steady. Accuracy stays the priority.",
    exercises: [
      {
        id: "l5-common-ex1",
        mode: "word",
        title: "Top common words",
        text: "the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so",
        wordBank: COMMON_WORDS,
        allowBackspace: true,
      },
      {
        id: "l5-common-ex2",
        mode: "word",
        title: "Random common words",
        wordBank: COMMON_WORDS,
        length: 40,
        allowBackspace: true,
      },
    ],
    mastery: mastery(18),
  },
  {
    id: "l5-short",
    level: 5,
    title: "Short Words",
    objective: "Type short words of three to four letters with fluid rhythm.",
    instructions:
      "Short words should flow as quickly as a single key press. Do not pause between letters. Keep your hands relaxed and let each finger do its own job. If you stumble, slow down for the next few words.",
    exercises: [
      {
        id: "l5-short-ex1",
        mode: "word",
        title: "Short word runs",
        text: "and the for are but not you all any can had her was one our out day get has him his how man new now old see two way who boy did its let put say she too use",
        allowBackspace: true,
      },
      {
        id: "l5-short-ex2",
        mode: "word",
        title: "Four-letter words",
        text: "that with have this will your from they know want been good much some time very when come here just like long make many over such take than them well were",
        allowBackspace: true,
      },
    ],
    mastery: mastery(20),
  },
  {
    id: "l5-long",
    level: 5,
    title: "Long Words",
    objective: "Handle longer words smoothly without losing accuracy.",
    instructions:
      "Long words are easier when you break them into familiar chunks, such as 'in-for-ma-tion'. Keep your eyes slightly ahead of your fingers and maintain even timing. If an error occurs, slow down and keep the next syllable precise.",
    exercises: [
      {
        id: "l5-long-ex1",
        mode: "word",
        title: "Long word practice",
        text: "information development government important experience understand different community education technology environment organization relationship opportunity responsibility",
        allowBackspace: true,
      },
      {
        id: "l5-long-ex2",
        mode: "word",
        title: "Medium-long words",
        text: "question business problem example national against between through another however together because without something sometimes children together morning evening",
        allowBackspace: true,
      },
    ],
    mastery: mastery(20),
  },
  {
    id: "l5-confused",
    level: 5,
    title: "Commonly Confused Words",
    objective: "Type similar-looking words correctly and develop precision on tricky pairs.",
    instructions:
      "Words like their/there/they're and your/you're look alike, which makes typing errors easy. Read each word carefully before typing and keep your accuracy high. Concentrate on the exact letters rather than the general shape.",
    exercises: [
      {
        id: "l5-confused-ex1",
        mode: "accuracy",
        title: "Look-alike pairs",
        text: "their there they're your you're its it's then than to too two affect effect accept except weather whether lose loose",
        allowBackspace: true,
      },
      {
        id: "l5-confused-ex2",
        mode: "accuracy",
        title: "Pairs in sentences",
        text: "They're going to leave their bags over there. It's clear that you're sure your plan is better than mine. Whether the weather holds, we'll accept the effect.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(20),
  },
  {
    id: "l5-combos",
    level: 5,
    title: "Common Letter Combinations",
    objective: "Practise frequent letter pairs and triples such as th, er, ing and tion.",
    instructions:
      "English repeats the same letter combinations over and over: th, he, in, er, an, re, on, ing, ion, ent. Practising them builds fast finger sequences you will use constantly. Type the clusters smoothly and stay accurate.",
    exercises: [
      {
        id: "l5-combos-ex1",
        mode: "key",
        title: "Letter combinations",
        text: "th he in er an re on at en nd ti es or te of ed is it al ar st to nt ng se ha ou io le ve co me",
        allowBackspace: true,
      },
      {
        id: "l5-combos-ex2",
        mode: "word",
        title: "Words with common combos",
        text: "thing nothing string singing nation station motion question mention there other mother brother together thought through weather another strength",
        allowBackspace: true,
      },
    ],
    mastery: mastery(20),
  },
  {
    id: "l5-patterns",
    level: 5,
    title: "Word Patterns and Rhythm",
    objective: "Type word families and rhythmic patterns to build consistent flow.",
    instructions:
      "Words with shared endings let your fingers settle into a pattern. Type each family at a steady beat, avoiding pauses at the start of each new word. Work for rhythm and clean accuracy.",
    exercises: [
      {
        id: "l5-patterns-ex1",
        mode: "word",
        title: "Word families",
        text: "light might night right sight tight fight bright flight cake bake make take lake wake shake case base face place space race grace",
        allowBackspace: true,
      },
      {
        id: "l5-patterns-ex2",
        mode: "word",
        title: "Endings and rhythm",
        text: "nation station creation action fraction reaction happy sunny funny bunny hunting running jumping walking talking reading writing",
        allowBackspace: true,
      },
    ],
    mastery: mastery(22, 2),
  },
];

/* -------------------------------------------------------------------------- */
/* Level 6 - Sentences and Paragraphs                                         */
/* -------------------------------------------------------------------------- */

const level6Lessons: LessonDef[] = [
  {
    id: "l6-simple",
    level: 6,
    title: "Simple Sentences",
    objective: "Type short complete sentences with capitals and full stops.",
    instructions:
      "Type each sentence with proper capitalisation and punctuation. Use the opposite-hand shift technique and keep your rhythm even across words and spaces. Accuracy first; speed follows naturally.",
    exercises: [
      {
        id: "l6-simple-ex1",
        mode: "sentence",
        title: "Short sentences",
        text: "The cat sat on the mat. The dog ran to the park. We like to read books. She has a red car. It is a sunny day.",
        allowBackspace: true,
      },
      {
        id: "l6-simple-ex2",
        mode: "sentence",
        title: "More simple sentences",
        text: "I walk to school each morning. My friend lives next door. We play games after lunch. The bus comes at eight. Tea is ready.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(20),
  },
  {
    id: "l6-everyday",
    level: 6,
    title: "Everyday Sentences",
    objective: "Practise realistic sentences you might write in emails and messages.",
    instructions:
      "These sentences resemble everyday messages. Type them naturally with correct punctuation, and glance at the screen instead of your hands. Keep your pace comfortable and your error count low.",
    exercises: [
      {
        id: "l6-everyday-ex1",
        mode: "sentence",
        title: "Messages and emails",
        text: "Thanks for your message. I will send the report by Friday. Could you please confirm the time of our meeting? Let me know if anything changes.",
        allowBackspace: true,
      },
      {
        id: "l6-everyday-ex2",
        mode: "sentence",
        title: "Daily life",
        text: "I need to buy milk, bread and eggs. The train leaves at half past nine. Please remember to lock the door when you leave. See you tomorrow!",
        allowBackspace: true,
      },
    ],
    mastery: mastery(22),
  },
  {
    id: "l6-longer",
    level: 6,
    title: "Longer Sentences",
    objective: "Maintain accuracy and rhythm across long, multi-clause sentences.",
    instructions:
      "Longer sentences use commas, conjunctions and varied vocabulary. Read slightly ahead and keep your fingers flowing without stopping at each comma. If you lose your place, pause and resume carefully rather than guessing.",
    exercises: [
      {
        id: "l6-longer-ex1",
        mode: "sentence",
        title: "Multi-clause sentences",
        text: "Although the weather was cold and the roads were slippery, we decided to travel to the mountains, because the view from the top is unlike anything else.",
        allowBackspace: true,
      },
      {
        id: "l6-longer-ex2",
        mode: "sentence",
        title: "Descriptive sentences",
        text: "When the sun finally rose over the quiet harbour, the fishermen pulled their nets, shared warm bread, and talked about the long journey that lay ahead of them.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(23),
  },
  {
    id: "l6-caps-punct",
    level: 6,
    title: "Capitals and Punctuation in Prose",
    objective: "Type text with quotes, colons, dashes and mixed capitalisation fluently.",
    instructions:
      "Real writing mixes capital letters, quotation marks, commas, colons and question marks. Use shift carefully and keep moving. If you hit a wrong key, slow down for the next phrase.",
    exercises: [
      {
        id: "l6-caps-punct-ex1",
        mode: "sentence",
        title: "Dialogue",
        text: "\"Where are you going?\" asked Anna. \"To the library,\" said Tom. \"I need three books: one on history, one on art, and one novel.\"",
        allowBackspace: true,
      },
      {
        id: "l6-caps-punct-ex2",
        mode: "sentence",
        title: "Names, dates and lists",
        text: "On Monday, July 8, Dr. Patel visited Berlin, Vienna, and Rome. She packed: a laptop, two notebooks, and her favourite pen - a gift from Mr. Lee.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(23),
  },
  {
    id: "l6-paragraphs",
    level: 6,
    title: "Short Paragraphs",
    objective: "Type a full paragraph at a steady pace with high accuracy.",
    instructions:
      "A paragraph is a test of stamina and focus. Keep your posture, relax your shoulders, and type steadily without rushing. Do not stop to look at the keyboard; trust your fingers and correct only when necessary.",
    exercises: [
      {
        id: "l6-paragraphs-ex1",
        mode: "paragraph",
        title: "Paragraph: The Library",
        text: "The old library stood at the end of the street. Its tall windows let in soft light, and the wooden shelves smelled of paper and dust. Every afternoon, children gathered at the big table to read stories, while the librarian quietly stamped returned books.",
        allowBackspace: true,
      },
      {
        id: "l6-paragraphs-ex2",
        mode: "paragraph",
        title: "Paragraph: Learning to Type",
        text: "Learning to type is like learning a musical instrument. At first, every movement feels slow and clumsy. With patient practice, however, your fingers begin to remember where each key lives. Soon you will type whole sentences without thinking about individual letters.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(25, 2),
  },
];

/* -------------------------------------------------------------------------- */
/* Level 7 - Speed, Accuracy and Consistency                                  */
/* -------------------------------------------------------------------------- */

const level7Lessons: LessonDef[] = [
  {
    id: "l7-speed",
    level: 7,
    title: "Speed Building",
    objective: "Increase your typing speed while keeping accuracy above 94%.",
    instructions:
      "Push your speed slightly beyond your comfort zone, but only as long as accuracy stays above 94%. If errors rise, ease off. Use fluid, continuous hand movements and let your eyes stay one or two words ahead of your fingers.",
    exercises: [
      {
        id: "l7-speed-ex1",
        mode: "timed",
        title: "60-second sprint",
        text: "People often think that fast typists simply move their fingers more quickly, but the real secret is smooth rhythm. They avoid pauses, keep their hands relaxed, and read ahead so the next word is always ready. Practise this steady flow every day and your speed will grow without any strain.",
        timeLimitSec: 60,
        allowBackspace: true,
      },
      {
        id: "l7-speed-ex2",
        mode: "timed",
        title: "Quick words",
        wordBank: COMMON_WORDS,
        length: 60,
        timeLimitSec: 45,
        allowBackspace: true,
      },
    ],
    mastery: mastery(30),
  },
  {
    id: "l7-accuracy",
    level: 7,
    title: "Accuracy Challenge",
    objective: "Type with near-perfect accuracy by slowing down and being deliberate.",
    instructions:
      "In this lesson, errors matter more than speed. Take the time you need to hit each key correctly. Strong accuracy builds a reliable foundation for high speed later. Backspace is disabled in the second exercise, so type thoughtfully.",
    exercises: [
      {
        id: "l7-accuracy-ex1",
        mode: "accuracy",
        title: "Careful typing",
        text: "Precision comes before pace. A careful typist reads each word, lets the fingers find the keys, and moves on with confidence. Mistakes are information: they show exactly where more practice is needed.",
        allowBackspace: true,
      },
      {
        id: "l7-accuracy-ex2",
        mode: "accuracy",
        title: "No backspace",
        text: "Quiet focus helps every typist improve. Breathe, relax your shoulders, and let each finger land on its key with a gentle, steady touch.",
        allowBackspace: false,
      },
    ],
    mastery: mastery(30),
  },
  {
    id: "l7-consistency",
    level: 7,
    title: "Consistency Training",
    objective: "Hold an even speed and low error rate from the first word to the last.",
    instructions:
      "Consistency means avoiding bursts followed by stumbles. Choose a pace you can sustain through the entire passage and keep it steady. Your goal is a smooth rhythm: each keystroke evenly spaced, with minimal errors.",
    exercises: [
      {
        id: "l7-consistency-ex1",
        mode: "paragraph",
        title: "Steady pace",
        text: "A river does not rush, yet it carves canyons. It moves with patient, constant force, shaping the stone one grain at a time. In the same way, steady daily practice shapes your skill far more than occasional bursts of effort. Keep your rhythm calm, keep your errors low, and let time do its work.",
        allowBackspace: true,
      },
      {
        id: "l7-consistency-ex2",
        mode: "paragraph",
        title: "Even rhythm",
        text: "Morning light crossed the desk, and the keyboard clicked in a gentle, even beat. Each sentence followed the last without hesitation. There was no hurry and no pause, only the quiet rhythm of practised hands.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(32, 2),
  },
  {
    id: "l7-timed",
    level: 7,
    title: "Timed Tests",
    objective: "Perform under time pressure with accurate, controlled typing.",
    instructions:
      "You have a fixed time to type as much as you can. Do not panic if you make a mistake; fix it quickly and continue. Stay relaxed, because tension slows you down. Your score is based on both speed and accuracy.",
    exercises: [
      {
        id: "l7-timed-ex1",
        mode: "timed",
        title: "One-minute test",
        text: "Technology changes how we work, learn, and communicate. A fast and accurate typist can capture ideas as quickly as they appear, send clear messages, and finish tasks in less time. That skill is useful in nearly every career and takes only regular practice to master.",
        timeLimitSec: 60,
        allowBackspace: true,
      },
      {
        id: "l7-timed-ex2",
        mode: "timed",
        title: "Two-minute test",
        text: "Every journey begins with a single step, and every typist begins with a single key. Over weeks of practice, the keys become familiar, the movements become automatic, and the mind becomes free to focus on ideas instead of mechanics. When writing no longer feels like a struggle, creativity can flow directly from your thoughts onto the page. That freedom is the real reward of touch typing, and it is available to anyone willing to practise with patience and care.",
        timeLimitSec: 120,
        allowBackspace: true,
      },
    ],
    mastery: mastery(35),
  },
  {
    id: "l7-weak-keys",
    level: 7,
    title: "Weak Key Drills",
    objective: "Strengthen the keys and combinations that cause you the most errors.",
    instructions:
      "Everyone has trouble keys. Typically they are the pinky keys, stretch keys such as b, y and p, and symbols. Drill them here with extra attention. Check your tutor's statistics for your own weakest keys and repeat this lesson often.",
    exercises: [
      {
        id: "l7-weak-keys-ex1",
        mode: "random",
        title: "Pinky and stretch keys",
        text: "quiz quip zap zip pop pup apply puppy pizza equip opaque bypass ability bumpy ebony yearly maybe quartz zigzag jazz fizz",
        allowBackspace: true,
      },
      {
        id: "l7-weak-keys-ex2",
        mode: "random",
        title: "Tricky combinations",
        text: "strength rhythm square glimpse awkward lymph bizarre cryptic sphinx beautiful february quickly wizard kayak voyage syzygy",
        allowBackspace: true,
      },
    ],
    mastery: mastery(30),
  },
];

/* -------------------------------------------------------------------------- */
/* Level 8 - Mastery                                                          */
/* -------------------------------------------------------------------------- */

const level8Lessons: LessonDef[] = [
  {
    id: "l8-longform",
    level: 8,
    title: "Long-Form Writing",
    objective: "Sustain accuracy and speed across a long passage of prose.",
    instructions:
      "Treat this as a marathon rather than a sprint. Keep good posture, breathe steadily and maintain a pace you can hold. Resist the urge to look down. Accuracy remains the priority even at advanced speeds.",
    exercises: [
      {
        id: "l8-longform-ex1",
        mode: "paragraph",
        title: "Essay: The Value of Practice",
        text: "Mastery is rarely the result of talent alone. It grows from thousands of small, deliberate repetitions, each one a little more precise than the last. A musician rehearses scales, an athlete repeats drills, and a writer drafts sentence after sentence. Typing is no different. When you practise with attention, your hands learn the keyboard so thoroughly that your mind is free to think about what you want to say rather than how to say it. This is the quiet advantage of touch typing: it turns effort into flow.",
        allowBackspace: true,
      },
      {
        id: "l8-longform-ex2",
        mode: "paragraph",
        title: "Story: The Lighthouse",
        text: "At the edge of the rocky coast stood an old lighthouse, its white tower scarred by decades of wind and salt. Each evening, the keeper climbed the spiral stairs, lit the great lamp, and watched its beam sweep across the dark water. Ships passed in the night without ever knowing his name, yet they trusted his light to guide them home safely. He never felt lonely; he felt needed, and that was enough.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(35),
  },
  {
    id: "l8-realworld",
    level: 8,
    title: "Real-World Text",
    objective: "Type emails, notes and business writing with confidence.",
    instructions:
      "Real-world text includes greetings, dates, numbers, abbreviations and formal phrasing. Keep your accuracy high and your pace natural. Notice how punctuation and capitalisation appear in practical writing.",
    exercises: [
      {
        id: "l8-realworld-ex1",
        mode: "paragraph",
        title: "Business email",
        text: "Dear Ms. Johnson, Thank you for meeting with us on Tuesday, March 4. As discussed, we will deliver the revised proposal by 5:00 p.m. on Friday. The updated budget is $12,500, which includes design, testing, and support. Please let us know if you have any questions. Kind regards, Michael Chen, Project Manager.",
        allowBackspace: true,
      },
      {
        id: "l8-realworld-ex2",
        mode: "paragraph",
        title: "Meeting notes",
        text: "Meeting notes - Team Sync (10:30 a.m.): 1) Review last week's goals; 2) Discuss the launch timeline - target is June 15; 3) Assign tasks: Sam will write the docs, Priya will finalise the designs, and Leo will handle testing. Next meeting: Monday, 9:00 a.m. Action items due by Thursday.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(35),
  },
  {
    id: "l8-programming",
    level: 8,
    title: "Programming Terms and Code",
    objective: "Get comfortable typing code symbols, brackets and common programming words.",
    instructions:
      "Programmers rely heavily on brackets, braces, operators and underscores. Use the correct shift hand for each symbol and keep your fingers anchored on the home row. Accuracy matters even more in code because a single wrong character can break a program.",
    exercises: [
      {
        id: "l8-programming-ex1",
        mode: "word",
        title: "Programming vocabulary",
        text: "function variable string number boolean array object class return import export const let async await promise callback interface module package compile debug repository",
        allowBackspace: true,
      },
      {
        id: "l8-programming-ex2",
        mode: "custom",
        title: "Code snippet",
        text: "function sum(items) { let total = 0; for (const n of items) { total += n; } return total; } const result = sum([1, 2, 3]); console.log(`Total: ${result}`);",
        allowBackspace: true,
      },
    ],
    mastery: mastery(30),
  },
  {
    id: "l8-custom",
    level: 8,
    title: "Custom Practice",
    objective: "Practise with your own text or a flexible prompt to fit your goals.",
    instructions:
      "This lesson lets you adapt your practice. Use the provided prompt, or paste your own text such as a favourite article, a work document or notes you need to retype. Focus on your weakest areas and keep accuracy above 94%.",
    exercises: [
      {
        id: "l8-custom-ex1",
        mode: "custom",
        title: "Free practice prompt",
        text: "Write your own practice text here. Choose a paragraph from a book you enjoy, a note you need to send, or a few lines about your day. The best practice material is something you actually want to type, because it keeps you focused and motivated.",
        allowBackspace: true,
      },
    ],
    mastery: mastery(30),
  },
  {
    id: "l8-advanced-speed",
    level: 8,
    title: "Advanced Speed Challenge",
    objective: "Reach professional-level speed while maintaining 94% accuracy.",
    instructions:
      "This is the final challenge. Combine everything you have learned: relaxed hands, correct fingering, rhythm, look-ahead and accuracy. Do not sacrifice precision for speed. A truly fast typist is smooth, accurate and calm.",
    exercises: [
      {
        id: "l8-advanced-speed-ex1",
        mode: "timed",
        title: "Final sprint: 60 seconds",
        text: "Excellent typists share a few habits. They keep their posture upright, their wrists relaxed, and their eyes on the text. They never hunt for keys, because every finger already knows its place. Most importantly, they stay calm when a mistake happens, correct it, and continue at full speed. These habits, repeated daily, turn practice into skill and skill into effortless speed.",
        timeLimitSec: 60,
        allowBackspace: true,
      },
      {
        id: "l8-advanced-speed-ex2",
        mode: "timed",
        title: "Final marathon: 3 minutes",
        text: "Imagine sitting down to write an important message and finding that the words simply appear on the screen as fast as you think them. There is no searching for letters, no glancing at your hands, no frustration. Your fingers move in quiet, practised patterns while your mind stays on your ideas. That is the goal of this entire course, and by completing these lessons you have built the foundation for it. From here, continue to practise a little each day, keep your accuracy high, and your speed will continue to rise for years to come. Congratulations on reaching the final lesson, and keep typing with confidence.",
        timeLimitSec: 180,
        allowBackspace: true,
      },
    ],
    mastery: mastery(40, 2),
  },
];

/* -------------------------------------------------------------------------- */
/* Modules                                                                    */
/* -------------------------------------------------------------------------- */

export const MODULES: ModuleDef[] = [
  {
    id: "m1",
    level: 1,
    title: "Home Row Foundations",
    description:
      "Learn posture, finger placement and the eight home row keys. Build the foundation every fast typist relies on.",
    lessons: level1Lessons,
  },
  {
    id: "m2",
    level: 2,
    title: "Upper Row",
    description:
      "Start with a finger map, then reach up from home to master q, w, e, r, t, y, u, i, o and p.",
    lessons: level2Lessons,
  },
  {
    id: "m3",
    level: 3,
    title: "Lower Row",
    description:
      "Learn the bottom-row finger map, then drill z through slash and combine all three letter rows.",
    lessons: level3Lessons,
  },
  {
    id: "m4",
    level: 4,
    title: "Numbers, Capitals and Symbols",
    description:
      "Add numbers, punctuation, capital letters, shifted symbols and special characters to complete the keyboard.",
    lessons: level4Lessons,
  },
  {
    id: "m5",
    level: 5,
    title: "Words and Patterns",
    description:
      "Build fluency with common English words, long words, tricky pairs and frequent letter combinations.",
    lessons: level5Lessons,
  },
  {
    id: "m6",
    level: 6,
    title: "Sentences and Paragraphs",
    description:
      "Move from single words to complete sentences and paragraphs with proper punctuation and rhythm.",
    lessons: level6Lessons,
  },
  {
    id: "m7",
    level: 7,
    title: "Speed and Accuracy",
    description:
      "Develop speed, precision and consistency with timed tests, accuracy challenges and weak key drills.",
    lessons: level7Lessons,
  },
  {
    id: "m8",
    level: 8,
    title: "Mastery",
    description:
      "Apply your skills to long-form writing, real-world documents, code and advanced speed challenges.",
    lessons: level8Lessons,
  },
];

export const LESSON_ORDER: string[] = [
  "l1-intro",
  "l1-keyboard",
  "l1-posture",
  "l1-home-row",
  "l1-left-home",
  "l1-right-home",
  "l1-gh",
  "l1-home-practice",
  "l1-both-hands",
  "l2-intro",
  "l2-left-upper",
  "l2-right-upper",
  "l2-home-upper",
  "l2-common-words",
  "l3-intro",
  "l3-left-lower",
  "l3-right-lower",
  "l3-all-rows",
  "l3-mixed",
  "l4-numbers",
  "l4-punctuation",
  "l4-capitals",
  "l4-shift",
  "l4-special",
  "l4-full",
  "l5-common",
  "l5-short",
  "l5-long",
  "l5-confused",
  "l5-combos",
  "l5-patterns",
  "l6-simple",
  "l6-everyday",
  "l6-longer",
  "l6-caps-punct",
  "l6-paragraphs",
  "l7-speed",
  "l7-accuracy",
  "l7-consistency",
  "l7-timed",
  "l7-weak-keys",
  "l8-longform",
  "l8-realworld",
  "l8-programming",
  "l8-custom",
  "l8-advanced-speed",
];
