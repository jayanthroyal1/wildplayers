import { t } from '../i18n';
import type { Line, Mood, Place, Scene } from '../types';

export { t };

/** Lines for the script: Meera, Clue, the client, or a narrator's note. Text is English, Hindi, Telugu. */
export const meera = (mood: Mood, en: string, hi: string, te: string): Line => ({ who: 'meera', mood, text: t(en, hi, te) });
export const clue = (mood: Mood, en: string, hi: string, te: string): Line => ({ who: 'clue', mood, text: t(en, hi, te) });
export const client = (mood: Mood, en: string, hi: string, te: string): Line => ({ who: 'client', mood, text: t(en, hi, te) });
export const note = (en: string, hi: string, te: string): Line => ({ who: 'note', text: t(en, hi, te) });

export const scene = (place: Place, ...lines: Line[]): Scene => ({ type: 'scene', place, lines });
