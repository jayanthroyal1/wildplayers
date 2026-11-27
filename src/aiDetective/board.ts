/**
 * The Professionals' score board, on a small Cloudflare Worker (see
 * workers/ai-detective-board). Everything here fails quietly: without the
 * board, scores still live on the phone.
 */

export interface BoardRow {
  name: string;
  score: number;
}

const BASE = (import.meta.env.VITE_AI_DETECTIVE_BOARD_URL as string | undefined)?.replace(/\/$/, '');

export const boardEnabled = () => !!BASE;

/** The longest name the board keeps. */
export const MAX_NAME = 24;
/** The most points a full Professionals run can earn: 12 cases, 6 puzzles × 3 stars × 100, plus 300 s bonus each. */
export const MAX_SCORE = 12 * (6 * 3 * 100 + 300);

/** Keeps only well-formed rows, best first. */
export function parseBoard(data: unknown): BoardRow[] {
  if (!Array.isArray(data)) return [];
  return data
    .filter((r): r is BoardRow => !!r && typeof r.name === 'string' && Number.isFinite(r.score))
    .map((r) => ({ name: r.name.slice(0, MAX_NAME), score: Math.max(0, Math.min(MAX_SCORE, Math.round(r.score))) }))
    .sort((a, b) => b.score - a.score);
}

export async function fetchBoard(): Promise<BoardRow[] | null> {
  if (!BASE) return null;
  try {
    const res = await fetch(`${BASE}/board`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    return parseBoard(await res.json());
  } catch {
    return null;
  }
}

export async function submitScore(playerId: string, name: string, score: number): Promise<boolean> {
  if (!BASE) return false;
  try {
    const res = await fetch(`${BASE}/submit`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ playerId, name: name.trim().slice(0, MAX_NAME), score: Math.min(MAX_SCORE, Math.round(score)) }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
