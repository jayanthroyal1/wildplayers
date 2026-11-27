/** What the score board accepts. Kept apart from the Worker so it can be tested on its own. */

export const MAX_NAME = 24;
/** 12 cases × (6 puzzles × 3 stars × 100 + a 300-second bonus). Must match the game's MAX_SCORE. */
export const MAX_SCORE = 12 * (6 * 3 * 100 + 300);
/** A player can update their score at most this often. */
export const MIN_GAP_MS = 10_000;
export const TOP = 10;

export interface Submission {
  playerId: string;
  name: string;
  score: number;
}

/** Checks a submission; returns the cleaned value or the reason it was refused. */
export function checkSubmission(body: unknown): { ok: true; value: Submission } | { ok: false; reason: string } {
  if (!body || typeof body !== 'object') return { ok: false, reason: 'Expected a JSON object.' };
  const b = body as Record<string, unknown>;
  const playerId = typeof b.playerId === 'string' ? b.playerId : '';
  if (!/^[A-Za-z0-9-]{8,64}$/.test(playerId)) return { ok: false, reason: 'Bad player id.' };
  const raw = typeof b.name === 'string' ? b.name : '';
  // No control characters or markup; collapse spaces.
  const name = raw.replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim();
  if (!name || [...name].length > MAX_NAME) return { ok: false, reason: `Name must be 1 to ${MAX_NAME} characters.` };
  const score = typeof b.score === 'number' ? b.score : NaN;
  if (!Number.isInteger(score) || score < 0 || score > MAX_SCORE) return { ok: false, reason: 'Score out of range.' };
  return { ok: true, value: { playerId, name, score } };
}

/** CORS: only the game's own sites may call the board from a browser. */
export function allowedOrigin(origin: string | null, allowList: string): string | null {
  if (!origin) return null;
  const allowed = allowList
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return allowed.includes(origin) ? origin : null;
}
