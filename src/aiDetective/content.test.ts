import { describe, expect, it } from 'vitest';
import { CASES } from './content';
import { accuracy, bestLine, descend, descentResult, freshPerceptron, lineError, nearest, thresholdCounts, trainEpoch } from './labs';
import { isPuzzle, TRACKS, type Case, type Puzzle, type T } from './types';

const DEVANAGARI = /[ऀ-ॿ]/;
const TELUGU = /[ఀ-౿]/;
const LETTERS = /[A-Za-z]{3,}/;

/** Every piece of text in a case, wherever it sits. */
function texts(value: unknown, out: T[] = []): T[] {
  if (Array.isArray(value)) value.forEach((v) => texts(v, out));
  else if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>;
    if (typeof o.en === 'string' && typeof o.hi === 'string' && typeof o.te === 'string') out.push(o as unknown as T);
    else Object.values(o).forEach((v) => texts(v, out));
  }
  return out;
}

/** Whether a puzzle can be solved with the controls the player is given. */
function solvable(p: Puzzle): boolean {
  switch (p.type) {
    case 'sort':
      return p.bins.length >= 2 && p.cards.every((c) => c.bin >= 0 && c.bin < p.bins.length) && p.bins.every((_, b) => p.cards.some((c) => c.bin === b));
    case 'choose':
      return p.options.length >= 2 && p.answer >= 0 && p.answer < p.options.length;
    case 'order':
      return p.steps.length >= 3;
    case 'match':
      return p.pairs.length >= 2;
    case 'code':
      return p.answer >= 0 && p.answer < p.code.length;
    case 'next':
      return p.options.length >= 2 && p.answer >= 0 && p.answer < p.options.length;
    case 'tune': {
      const s = p.setup;
      if (s.lab === 'line') {
        const best = bestLine(s.points);
        return lineError(s.points, best.slope, best.intercept) <= s.maxError * 0.6;
      }
      if (s.lab === 'threshold') {
        for (let c = 0; c <= 100; c++) {
          const k = thresholdCounts(s.scores, c / 100);
          if (k.recall >= s.minRecall && k.precision >= s.minPrecision) return true;
        }
        return false;
      }
      if (s.lab === 'rate') {
        for (let r = 1; r <= 120; r++) if (descentResult(descend(r / 100, s.steps)) === 'bottom') return true;
        return false;
      }
      return s.good[0] >= 0.1 && s.good[1] <= 2 && s.good[0] <= s.good[1] && s.logits.length >= 2;
    }
    case 'train': {
      if (p.points) {
        let m = freshPerceptron();
        for (let i = 0; i < 40; i++) {
          m = trainEpoch(m, p.points);
          if (accuracy(m, p.points) >= p.goal) return true;
        }
        return false;
      }
      const taught = (p.items ?? []).map((it) => ({ f: it.f, label: it.label }));
      const tests = p.tests ?? [];
      return tests.length > 0 && tests.filter((it) => nearest(taught, it.f) === it.label).length / tests.length >= p.goal;
    }
  }
}

for (const track of TRACKS) {
  describe(`${track} cases`, () => {
    for (const meta of CASES[track]) {
      describe(meta.id, () => {
        let data: Case;
        it('loads, and is the case its file says it is', async () => {
          data = (await meta.load()).default;
          expect(data.id).toBe(meta.id);
        });

        it('has every word in English, Hindi and Telugu', () => {
          for (const text of [...texts(meta), ...texts(data)]) {
            expect(text.en.trim(), JSON.stringify(text)).not.toBe('');
            expect(text.hi.trim(), JSON.stringify(text)).not.toBe('');
            expect(text.te.trim(), JSON.stringify(text)).not.toBe('');
            // A Hindi or Telugu string with real words must use its own script, not copied English.
            if (LETTERS.test(text.en)) {
              expect(DEVANAGARI.test(text.hi) || !LETTERS.test(text.hi), `hi: ${text.en}`).toBe(true);
              expect(TELUGU.test(text.te) || !LETTERS.test(text.te), `te: ${text.en}`).toBe(true);
            }
          }
        });

        it('opens with a scene, has 3 to 6 puzzles and three takeaways', () => {
          expect(data.steps[0].type).toBe('scene');
          const puzzles = data.steps.filter(isPuzzle);
          expect(puzzles.length).toBeGreaterThanOrEqual(3);
          expect(puzzles.length).toBeLessThanOrEqual(6);
          expect(new Set(puzzles.map((p) => p.id)).size).toBe(puzzles.length);
          expect(data.takeaways).toHaveLength(3);
          for (const s of data.steps) if (s.type === 'scene') expect(s.lines.length).toBeGreaterThan(0);
        });

        it('has puzzles that can all be solved', () => {
          for (const p of data.steps.filter(isPuzzle)) {
            expect(solvable(p), p.id).toBe(true);
            if (p.type === 'code') expect(track, 'code puzzles are for Professionals').toBe('pros');
          }
        });
      });
    }
  });
}

describe('case ids', () => {
  it('are unique across the whole game', () => {
    const ids = TRACKS.flatMap((tr) => CASES[tr].map((c) => c.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(30);
  });

  it('put every Students case in one of four phases, in order', () => {
    const phases = CASES.students.map((c) => c.phase ?? 0);
    expect(phases.every((p) => p >= 1 && p <= 4)).toBe(true);
    expect([...phases].sort((a, b) => a - b)).toEqual(phases);
  });
});
