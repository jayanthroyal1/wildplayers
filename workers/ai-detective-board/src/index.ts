/**
 * AI Detective's Professionals score board: a Cloudflare Worker with a D1
 * database. GET /board lists the top scores; POST /submit records a player's
 * best. Player ids are never returned.
 */
import { MIN_GAP_MS, TOP, allowedOrigin, checkSubmission } from './rules';

interface Env {
  DB: D1Database;
  /** Comma-separated sites allowed to call the board, e.g. https://wildplayers.vercel.app */
  ALLOWED_ORIGINS: string;
}

const json = (data: unknown, status: number, cors: HeadersInit) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', ...cors } });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = allowedOrigin(request.headers.get('origin'), env.ALLOWED_ORIGINS);
    const cors: HeadersInit = origin
      ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type', vary: 'origin' }
      : {};
    const { pathname } = new URL(request.url);

    if (request.method === 'OPTIONS') return new Response(null, { status: origin ? 204 : 403, headers: cors });

    if (request.method === 'GET' && pathname === '/board') {
      const { results } = await env.DB.prepare('SELECT name, score FROM scores ORDER BY score DESC, updated_at ASC LIMIT ?').bind(TOP).all();
      return json(results ?? [], 200, { ...cors, 'cache-control': 'public, max-age=30' });
    }

    if (request.method === 'POST' && pathname === '/submit') {
      if (!origin) return json({ error: 'Not allowed from this site.' }, 403, cors);
      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return json({ error: 'Expected JSON.' }, 400, cors);
      }
      const checked = checkSubmission(body);
      if (!checked.ok) return json({ error: checked.reason }, 400, cors);
      const { playerId, name, score } = checked.value;
      const now = Date.now();
      const last = await env.DB.prepare('SELECT updated_at FROM scores WHERE player_id = ?').bind(playerId).first<{ updated_at: number }>();
      if (last && now - last.updated_at < MIN_GAP_MS) return json({ error: 'Too many updates. Try again shortly.' }, 429, cors);
      // Keep the best score ever; the name can change.
      await env.DB.prepare(
        `INSERT INTO scores (player_id, name, score, updated_at) VALUES (?1, ?2, ?3, ?4)
         ON CONFLICT(player_id) DO UPDATE SET name = ?2, score = MAX(score, ?3), updated_at = ?4`,
      )
        .bind(playerId, name, score, now)
        .run();
      return json({ ok: true }, 200, cors);
    }

    return json({ error: 'Not found.' }, 404, cors);
  },
};
