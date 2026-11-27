import { describe, expect, it } from 'vitest';
import { MAX_SCORE, parseBoard } from './board';
import { accuracy, bestLine, descend, descentResult, freshPerceptron, lineError, nearest, softmax, thresholdCounts, trainEpoch } from './labs';
import { caseStars, casePoints, emptyProgress, isOpen, levelDone, parseProgress, puzzleStars, rankFor, recordCase, totalPoints } from './progress';
import { seededOrder } from './puzzles';

describe('the labs', () => {
  it('finds the best line, which has the least error', () => {
    const pts: [number, number][] = [
      [1, 3],
      [2, 5],
      [3, 7],
    ];
    const best = bestLine(pts);
    expect(best.slope).toBeCloseTo(2);
    expect(best.intercept).toBeCloseTo(1);
    expect(lineError(pts, best.slope, best.intercept)).toBeCloseTo(0);
    expect(lineError(pts, 1, 1)).toBeGreaterThan(0);
  });

  it('counts caught cases and right alarms at a cut-off', () => {
    const c = thresholdCounts(
      [
        [0.9, 1],
        [0.8, 0],
        [0.4, 1],
        [0.1, 0],
      ],
      0.5,
    );
    expect(c).toMatchObject({ tp: 1, fp: 1, fn: 1, tn: 1, recall: 0.5, precision: 0.5 });
  });

  it('tells a good learning rate from a slow, bouncing or exploding one', () => {
    expect(descentResult(descend(0.3, 10))).toBe('bottom');
    expect(descentResult(descend(0.01, 10))).toBe('slow');
    expect(descentResult(descend(0.98, 10))).toBe('bouncing');
    expect(descentResult(descend(1.1, 10))).toBe('exploded');
  });

  it('sharpens choices when cold and flattens them when hot', () => {
    const cold = softmax([2, 1, 0], 0.2);
    const hot = softmax([2, 1, 0], 2);
    expect(cold[0]).toBeGreaterThan(0.95);
    expect(hot[0]).toBeLessThan(0.6);
    expect(cold.reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  });

  it('trains a perceptron to separate two groups', () => {
    const pts: [number, number, 0 | 1][] = [
      [0.1, 0.2, 0],
      [0.2, 0.1, 0],
      [0.3, 0.3, 0],
      [0.7, 0.8, 1],
      [0.8, 0.7, 1],
      [0.9, 0.9, 1],
    ];
    let m = freshPerceptron();
    for (let i = 0; i < 30 && accuracy(m, pts) < 1; i++) m = trainEpoch(m, pts);
    expect(accuracy(m, pts)).toBe(1);
  });

  it('sorts a new thing like its nearest example', () => {
    const ex = [
      { f: [0, 0] as [number, number], label: 0 as const },
      { f: [1, 1] as [number, number], label: 1 as const },
    ];
    expect(nearest(ex, [0.2, 0.1])).toBe(0);
    expect(nearest(ex, [0.9, 0.7])).toBe(1);
    expect(nearest([], [0, 0])).toBeNull();
  });
});

describe('scoring and progress', () => {
  it('takes a star for each mistake (up to two) and for a hint, never below one', () => {
    expect(puzzleStars(0, false)).toBe(3);
    expect(puzzleStars(1, false)).toBe(2);
    expect(puzzleStars(0, true)).toBe(2);
    expect(puzzleStars(5, true)).toBe(1);
  });

  it('averages a case, and only Professionals get a time bonus', () => {
    expect(caseStars([3, 2, 2])).toBe(2);
    expect(casePoints([3, 3], 100, 'kids')).toBe(600);
    expect(casePoints([3, 3], 100, 'pros')).toBe(800);
    expect(casePoints([3, 3], 999, 'pros')).toBe(600);
    expect(rankFor(3)).toBe('chief');
    expect(rankFor(1)).toBe('rookie');
  });

  it('keeps the best result, opens cases in order and knows when a level is done', () => {
    let p = emptyProgress();
    p = recordCase(p, 'kids', 'a', { stars: 2, points: 500 });
    p = recordCase(p, 'kids', 'a', { stars: 1, points: 700 });
    expect(p.solved.kids.a).toEqual({ stars: 2, points: 700 });
    expect(isOpen(p, 'kids', ['a', 'b', 'c'], 1)).toBe(true);
    expect(isOpen(p, 'kids', ['a', 'b', 'c'], 2)).toBe(false);
    expect(levelDone(p, 'kids', ['a'])).toBe(true);
    expect(totalPoints(p, 'kids')).toBe(700);
  });

  it('survives a damaged save', () => {
    expect(parseProgress('nonsense')).toEqual(emptyProgress());
    const p = parseProgress(JSON.stringify({ lang: 'te', track: 'pros', solved: { pros: { x: { stars: 9, points: -4 }, y: { stars: 'a' } } } }));
    expect(p.lang).toBe('te');
    expect(p.solved.pros).toEqual({ x: { stars: 3, points: 0 } });
  });
});

describe('the score board', () => {
  it('keeps clean rows, best first, within limits', () => {
    const rows = parseBoard([{ name: 'A', score: 10 }, { name: 'B', score: 1e9 }, { name: 5, score: 1 }, null]);
    expect(rows).toEqual([
      { name: 'B', score: MAX_SCORE },
      { name: 'A', score: 10 },
    ]);
    expect(parseBoard('x')).toEqual([]);
  });
});

describe('puzzle shuffles', () => {
  it('are the same every time for a puzzle, and never already solved', () => {
    expect(seededOrder(5, 'abc')).toEqual(seededOrder(5, 'abc'));
    for (const id of ['a', 'b', 'c', 'd', 'e']) expect(seededOrder(3, id)).not.toEqual([0, 1, 2]);
  });
});
