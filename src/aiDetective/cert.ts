import { RANKS, TRACK_TEXT, say, t } from './i18n';
import type { Lang, Track } from './types';

const CERT_TEXT = {
  heading: t('Certificate of completion', 'पूर्णता प्रमाणपत्र', 'పూర్తి చేసిన సర్టిఫికెట్'),
  line: t('has solved every case at the {level} level of', 'ने इस खेल के {level} स्तर के सभी केस सुलझाए हैं:', '{level} స్థాయిలోని అన్ని కేసులను ఛేదించారు:'),
  game: t('AI Detective · a WildPlayers game', 'AI डिटेक्टिव · एक WildPlayers गेम', 'AI డిటెక్టివ్ · ఒక WildPlayers గేమ్'),
  stars: t('{n} of {of} stars', '{of} में से {n} स्टार', '{of}లో {n} స్టార్లు'),
};

export interface CertInfo {
  name: string;
  track: Track;
  lang: Lang;
  stars: number;
  maxStars: number;
  date: Date;
}

/** Fits text to a width by shrinking the font. */
function fitText(g: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, size: number, weight = '700') {
  let s = size;
  do {
    g.font = `${weight} ${s}px "Noto Sans", "Noto Sans Devanagari", "Noto Sans Telugu", sans-serif`;
    s -= 2;
  } while (g.measureText(text).width > maxWidth && s > 12);
  g.fillText(text, x, y);
}

/** Draws the certificate on a 1200×850 canvas, ready to save as a picture. */
export function drawCertificate(canvas: HTMLCanvasElement, info: CertInfo): void {
  const W = 1200;
  const H = 850;
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');
  if (!g) return;
  const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));
  g.fillStyle = '#f7f1e3';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = '#8f6bff';
  g.lineWidth = 14;
  g.strokeRect(30, 30, W - 60, H - 60);
  g.strokeStyle = '#d9a21b';
  g.lineWidth = 3;
  g.strokeRect(54, 54, W - 108, H - 108);
  g.textAlign = 'center';
  g.fillStyle = '#2a2149';
  fitText(g, say(CERT_TEXT.heading, info.lang).toUpperCase(), W / 2, 170, 900, 46);
  g.fillStyle = '#c8312b';
  fitText(g, info.name || '—', W / 2, 330, 980, 84);
  g.fillStyle = '#2a2149';
  fitText(g, fill(say(CERT_TEXT.line, info.lang), { level: say(TRACK_TEXT[info.track].name, info.lang) }), W / 2, 420, 1000, 32, '400');
  fitText(g, say(CERT_TEXT.game, info.lang), W / 2, 480, 1000, 40);
  const rank = info.stars >= info.maxStars * 0.85 ? RANKS.chief : info.stars >= info.maxStars * 0.6 ? RANKS.inspector : RANKS.rookie;
  g.fillStyle = '#8f6bff';
  fitText(g, `★ ${say(rank, info.lang)} ★`, W / 2, 590, 900, 44);
  g.fillStyle = '#5b4a2e';
  fitText(g, fill(say(CERT_TEXT.stars, info.lang), { n: info.stars, of: info.maxStars }), W / 2, 650, 900, 28, '400');
  fitText(g, info.date.toLocaleDateString(info.lang === 'en' ? 'en-IN' : info.lang === 'hi' ? 'hi-IN' : 'te-IN', { day: 'numeric', month: 'long', year: 'numeric' }), W / 2, 740, 900, 26, '400');
}

/** Saves the canvas as a PNG file on the device. */
export function saveCanvas(canvas: HTMLCanvasElement, fileName: string): void {
  const link = document.createElement('a');
  link.download = fileName;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/** Shares the certificate picture where the phone allows it; returns false if it can't. */
export async function shareCanvas(canvas: HTMLCanvasElement, fileName: string, text: string): Promise<boolean> {
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'));
  if (!blob) return false;
  const file = new File([blob], fileName, { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (!nav.share || !nav.canShare?.({ files: [file] })) return false;
  try {
    await nav.share({ files: [file], text });
    return true;
  } catch {
    return true;
  }
}
