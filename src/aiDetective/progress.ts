import type { Lang, Track } from './types';

/** How a case went: its stars and points, kept at the best ever. */
export interface Solved {
  stars: number;
  points: number;
}

export interface Progress {
  lang: Lang | null;
  track: Track | null;
  solved: Record<Track, Record<string, Solved>>;
}

const KEY = 'wildplayers:ai-detective';

export const emptyProgress = (): Progress => ({ lang: null, track: null, solved: { kids: {}, students: {}, pros: {} } });

/** Reads saved progress, keeping whatever is still sound in a damaged save. */
export function parseProgress(text: string | null): Progress {
  const fresh = emptyProgress();
  try {
    const saved = JSON.parse(text ?? 'null') as Partial<Progress> | null;
    if (!saved || typeof saved !== 'object') return fresh;
    if (saved.lang === 'en' || saved.lang === 'hi' || saved.lang === 'te') fresh.lang = saved.lang;
    if (saved.track === 'kids' || saved.track === 'students' || saved.track === 'pros') fresh.track = saved.track;
    for (const track of ['kids', 'students', 'pros'] as Track[]) {
      const cases = saved.solved?.[track];
      if (!cases || typeof cases !== 'object') continue;
      for (const [id, s] of Object.entries(cases)) {
        if (s && Number.isFinite(s.stars) && Number.isFinite(s.points)) {
          fresh.solved[track][id] = { stars: Math.min(3, Math.max(1, Math.round(s.stars))), points: Math.max(0, Math.round(s.points)) };
        }
      }
    }
    return fresh;
  } catch {
    return fresh;
  }
}

export function readProgress(): Progress {
  try {
    return parseProgress(localStorage.getItem(KEY));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Without storage the player can still play; progress just isn't kept.
  }
}

/** Records a solved case, keeping the better of the old and new result. */
export function recordCase(p: Progress, track: Track, id: string, result: Solved): Progress {
  const old = p.solved[track][id];
  const best = old ? { stars: Math.max(old.stars, result.stars), points: Math.max(old.points, result.points) } : result;
  return { ...p, solved: { ...p.solved, [track]: { ...p.solved[track], [id]: best } } };
}

/** A case opens once the one before it is solved. */
export const isOpen = (p: Progress, track: Track, ids: string[], index: number) => index === 0 || !!p.solved[track][ids[index - 1]];

export const levelDone = (p: Progress, track: Track, ids: string[]) => ids.every((id) => p.solved[track][id]);

export const totalPoints = (p: Progress, track: Track) => Object.values(p.solved[track]).reduce((s, c) => s + c.points, 0);

/** Stars for one puzzle: three, less one per mistake (up to two) and one for a hint; never below one. */
export function puzzleStars(mistakes: number, hinted: boolean): number {
  return Math.max(1, 3 - Math.min(2, mistakes) - (hinted ? 1 : 0));
}

/** A case's stars are its puzzles' average, rounded. */
export function caseStars(stars: number[]): number {
  if (!stars.length) return 3;
  return Math.min(3, Math.max(1, Math.round(stars.reduce((a, b) => a + b, 0) / stars.length)));
}

/** Seconds a Professionals case can take and still earn a time bonus. */
export const BONUS_SECONDS = 300;

/** Points: 100 a star, and for Professionals a bonus for every second under five minutes. */
export function casePoints(stars: number[], seconds: number, track: Track): number {
  const base = stars.reduce((a, b) => a + b, 0) * 100;
  return base + (track === 'pros' ? Math.max(0, Math.round(BONUS_SECONDS - seconds)) : 0);
}

export type Rank = 'rookie' | 'inspector' | 'chief';

export const rankFor = (stars: number): Rank => (stars >= 3 ? 'chief' : stars === 2 ? 'inspector' : 'rookie');
