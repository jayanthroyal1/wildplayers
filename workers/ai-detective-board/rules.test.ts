import { describe, expect, it } from 'vitest';
import { MAX_SCORE as GAME_MAX } from '../../src/aiDetective/board';
import { MAX_SCORE, allowedOrigin, checkSubmission } from './src/rules';

describe('the score board rules', () => {
  const good = { playerId: '3f2a9c1e-77aa-4b1d-9e0f-1234567890ab', name: '  Meera   Rao ', score: 4200 };

  it('accepts a clean submission and tidies the name', () => {
    expect(checkSubmission(good)).toEqual({ ok: true, value: { ...good, name: 'Meera Rao' } });
  });

  it('refuses bad ids, names and scores', () => {
    expect(checkSubmission({ ...good, playerId: 'x' }).ok).toBe(false);
    expect(checkSubmission({ ...good, playerId: "1'; DROP TABLE scores;--" }).ok).toBe(false);
    expect(checkSubmission({ ...good, name: '' }).ok).toBe(false);
    expect(checkSubmission({ ...good, name: 'x'.repeat(25) }).ok).toBe(false);
    expect(checkSubmission({ ...good, score: -1 }).ok).toBe(false);
    expect(checkSubmission({ ...good, score: 1.5 }).ok).toBe(false);
    expect(checkSubmission({ ...good, score: MAX_SCORE + 1 }).ok).toBe(false);
    expect(checkSubmission(null).ok).toBe(false);
  });

  it('strips markup and control characters from names', () => {
    const r = checkSubmission({ ...good, name: '<b>Ana</b>\u0007' });
    expect(r.ok && r.value.name).toBe('bAna/b');
  });

  it('agrees with the game on the highest possible score', () => {
    expect(MAX_SCORE).toBe(GAME_MAX);
  });

  it('only lets the game’s own sites call it from a browser', () => {
    const list = 'https://wildplayers.vercel.app, http://localhost:5173';
    expect(allowedOrigin('https://wildplayers.vercel.app', list)).toBe('https://wildplayers.vercel.app');
    expect(allowedOrigin('https://evil.example', list)).toBeNull();
    expect(allowedOrigin(null, list)).toBeNull();
  });
});
