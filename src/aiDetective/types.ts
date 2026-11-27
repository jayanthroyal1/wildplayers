/**
 * AI Detective's content format. Every case is data: story scenes and evidence
 * puzzles in order, with every word the player reads in English, Hindi and Telugu.
 */

export type Lang = 'en' | 'hi' | 'te';
export const LANGS: Lang[] = ['en', 'hi', 'te'];

/** One piece of text in all three languages. */
export interface T {
  en: string;
  hi: string;
  te: string;
}

export type Track = 'kids' | 'students' | 'pros';
export const TRACKS: Track[] = ['kids', 'students', 'pros'];

/** Who speaks a line. The client is the person who brought the case. */
export type Who = 'meera' | 'clue' | 'client' | 'note';
export type Mood = 'happy' | 'think' | 'surprised' | 'serious';
export type Place = 'office' | 'lab' | 'street' | 'school' | 'home' | 'server' | 'market';

export interface Line {
  who: Who;
  mood?: Mood;
  text: T;
}

/** The client's look: a colour and a hint of who they are. */
export interface Client {
  name: T;
  color: string;
  /** Older people get grey hair; children are drawn smaller. */
  kind: 'child' | 'adult' | 'elder';
}

export interface Scene {
  type: 'scene';
  place: Place;
  lines: Line[];
}

interface PuzzleBase {
  id: string;
  /** What the player has to do, in a sentence. */
  prompt: T;
  /** A nudge that costs a star. */
  hint: T;
  /** Shown after the puzzle is solved: the idea behind it. */
  why: T;
}

/** Drag each card into the right bin. */
export interface SortPuzzle extends PuzzleBase {
  type: 'sort';
  bins: T[];
  cards: { text: T; bin: number }[];
}

/** Pick the one right option. */
export interface ChoosePuzzle extends PuzzleBase {
  type: 'choose';
  options: T[];
  answer: number;
}

/** Put the steps in order; they are written here in the right order and shuffled in play. */
export interface OrderPuzzle extends PuzzleBase {
  type: 'order';
  steps: T[];
}

/** Join each left item to its right partner. */
export interface MatchPuzzle extends PuzzleBase {
  type: 'match';
  pairs: [T, T][];
}

/**
 * Turn a dial and watch a small live experiment until it meets the goal.
 * Each lab is real maths in labs.ts.
 */
export type TuneLab =
  /** Fit a line to points by hand: slope and intercept, goal is a low error. */
  | { lab: 'line'; points: [number, number][]; maxError: number }
  /** Choose a score cut-off: goal is to catch enough positives without too many false alarms. */
  | { lab: 'threshold'; scores: [number, 0 | 1][]; minRecall: number; minPrecision: number }
  /** Pick a learning rate: goal is to reach the bottom of the hill within the given steps. */
  | { lab: 'rate'; steps: number }
  /** Set the temperature of next-word choices: goal is a range that fits the task. */
  | { lab: 'temperature'; logits: [T, number][]; good: [number, number] };

export interface TunePuzzle extends PuzzleBase {
  type: 'tune';
  setup: TuneLab;
}

/**
 * Teach a tiny real model. With `points`, the player labels dots and trains a
 * perceptron until it gets `goal` of them right. With `items`, the player labels
 * pictures and the model sorts new ones by nearest likeness.
 */
export interface TrainPuzzle extends PuzzleBase {
  type: 'train';
  classes: [T, T];
  /** Dots on a 0–1 square, with their true class. */
  points?: [number, number, 0 | 1][];
  /** Pictures as emoji, each with two features (0–1) and its true class. */
  items?: { emoji: string; f: [number, number]; label: 0 | 1 }[];
  /** New pictures the trained model has to sort, to test it. */
  tests?: { emoji: string; f: [number, number]; label: 0 | 1 }[];
  goal: number;
}

/** Choose the next word, as a language model would, from shown chances. */
export interface NextPuzzle extends PuzzleBase {
  type: 'next';
  context: T;
  options: { word: T; p: number }[];
  answer: number;
}

/** Tap the line in a short Python snippet that the prompt asks for. Code is not translated. */
export interface CodePuzzle extends PuzzleBase {
  type: 'code';
  code: string[];
  answer: number;
}

export type Puzzle = SortPuzzle | ChoosePuzzle | OrderPuzzle | MatchPuzzle | TunePuzzle | TrainPuzzle | NextPuzzle | CodePuzzle;

export type Step = Scene | Puzzle;

export interface Case {
  id: string;
  client: Client;
  steps: Step[];
  /** Three things the player should now understand. */
  takeaways: [T, T, T];
}

/** What the casebook shows before a case is opened. */
export interface CaseMeta {
  id: string;
  title: T;
  /** One line on the case file. */
  teaser: T;
  /** Students' phase, 1 to 4. */
  phase?: number;
  load: () => Promise<{ default: Case }>;
}

export const isPuzzle = (s: Step): s is Puzzle => s.type !== 'scene';
