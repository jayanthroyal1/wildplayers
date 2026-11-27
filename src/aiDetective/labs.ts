/**
 * The real maths behind the hands-on puzzles. Small on purpose: what a player
 * sees on screen is exactly what these functions compute.
 */

/** Mean squared error of the line y = slope·x + intercept over the points. */
export function lineError(points: [number, number][], slope: number, intercept: number): number {
  if (!points.length) return 0;
  const sum = points.reduce((s, [x, y]) => s + (slope * x + intercept - y) ** 2, 0);
  return sum / points.length;
}

/** The best straight line through the points (least squares), for checking a puzzle can be solved. */
export function bestLine(points: [number, number][]): { slope: number; intercept: number } {
  const n = points.length;
  const mx = points.reduce((s, [x]) => s + x, 0) / n;
  const my = points.reduce((s, [, y]) => s + y, 0) / n;
  const sxx = points.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  const sxy = points.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0);
  const slope = sxx ? sxy / sxx : 0;
  return { slope, intercept: my - slope * mx };
}

export interface Counts {
  tp: number;
  fp: number;
  fn: number;
  tn: number;
  recall: number;
  precision: number;
}

/** Everything scoring at or above the cut-off is called positive. */
export function thresholdCounts(scores: [number, 0 | 1][], cut: number): Counts {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  let tn = 0;
  for (const [score, label] of scores) {
    const said = score >= cut;
    if (said && label) tp++;
    else if (said) fp++;
    else if (label) fn++;
    else tn++;
  }
  return { tp, fp, fn, tn, recall: tp + fn ? tp / (tp + fn) : 1, precision: tp + fp ? tp / (tp + fp) : 1 };
}

/** Where gradient descent on the hill y = x² goes, starting at x = 4. */
export function descend(rate: number, steps: number, start = 4): number[] {
  const path = [start];
  let x = start;
  for (let i = 0; i < steps; i++) {
    x = x - rate * 2 * x;
    path.push(x);
    if (Math.abs(x) > 1e3) break;
  }
  return path;
}

export type Descent = 'bottom' | 'slow' | 'bouncing' | 'exploded';

/** How a run of gradient descent went: reached the bottom, too slow, zig-zagging out, or blew up. */
export function descentResult(path: number[]): Descent {
  const last = Math.abs(path[path.length - 1]);
  if (last <= 0.2) return 'bottom';
  if (last > Math.abs(path[0])) return 'exploded';
  const zigzag = path.length > 2 && Math.sign(path[1]) !== Math.sign(path[0]);
  return zigzag ? 'bouncing' : 'slow';
}

/** Chances of each choice after dividing the scores by the temperature. */
export function softmax(logits: number[], temperature: number): number[] {
  const t = Math.max(0.05, temperature);
  const top = Math.max(...logits);
  const e = logits.map((l) => Math.exp((l - top) / t));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / sum);
}

export interface Perceptron {
  w: [number, number];
  b: number;
}

export const freshPerceptron = (): Perceptron => ({ w: [0.3, -0.2], b: 0 });

export const predict = (m: Perceptron, x: number, y: number): 0 | 1 => (m.w[0] * x + m.w[1] * y + m.b > 0 ? 1 : 0);

/** One pass over the points: every mistake nudges the line towards getting it right. */
export function trainEpoch(m: Perceptron, points: [number, number, 0 | 1][], rate = 0.5): Perceptron {
  let { w, b } = m;
  for (const [x, y, label] of points) {
    const err = label - predict({ w, b }, x, y);
    if (err) {
      w = [w[0] + rate * err * x, w[1] + rate * err * y];
      b = b + rate * err;
    }
  }
  return { w, b };
}

export function accuracy(m: Perceptron, points: [number, number, 0 | 1][]): number {
  if (!points.length) return 0;
  return points.filter(([x, y, l]) => predict(m, x, y) === l).length / points.length;
}

/** Sorts a new thing like the most similar example the model was taught. */
export function nearest(examples: { f: [number, number]; label: 0 | 1 }[], f: [number, number]): 0 | 1 | null {
  let best: { d: number; label: 0 | 1 } | null = null;
  for (const e of examples) {
    const d = (e.f[0] - f[0]) ** 2 + (e.f[1] - f[1]) ** 2;
    if (!best || d < best.d) best = { d, label: e.label };
  }
  return best ? best.label : null;
}
