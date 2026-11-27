import { useEffect, useRef, useState } from 'react';
import { BackIcon, SoundIcon } from '../platform/art';
import { playerId, playerName, savePlayerName } from '../platform/player';
import { sfx } from '../platform/sfx';
import { ClueBot, Meera } from './art';
import { boardEnabled, fetchBoard, submitScore, type BoardRow } from './board';
import { CasePlayer, type CaseResult } from './CasePlayer';
import { drawCertificate, saveCanvas, shareCanvas } from './cert';
import { CASES } from './content';
import { LANG_NAMES, PHASES, RANKS, TRACK_TEXT, UI, fill, say } from './i18n';
import {
  caseStars,
  casePoints,
  isOpen,
  levelDone,
  rankFor,
  readProgress,
  recordCase,
  saveProgress,
  totalPoints,
  type Progress,
} from './progress';
import { Stars } from './puzzles';
import { LANGS, TRACKS, type Lang, type T, type Track } from './types';
import './aiDetective.css';

type Screen =
  | { kind: 'lang' }
  | { kind: 'track' }
  | { kind: 'book' }
  | { kind: 'case'; index: number }
  | { kind: 'closed'; index: number; stars: number; points: number; bonus: number; takeaways: [T, T, T] }
  | { kind: 'cert' };

const FONTS_ID = 'ad-fonts';

/** Hindi and Telugu letters, loaded only when the game opens. */
function loadFonts() {
  if (document.getElementById(FONTS_ID)) return;
  const link = document.createElement('link');
  link.id = FONTS_ID;
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700&family=Noto+Sans+Devanagari:wght@400;700&family=Noto+Sans+Telugu:wght@400;700&display=swap';
  document.head.append(link);
}

/** AI Detective: solve cases, learn how AI works. Kids, Students and Professionals each have their own casebook. */
export default function AiDetective({ onExit }: { onExit: () => void }) {
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [screen, setScreen] = useState<Screen>(() => (!progress.lang ? { kind: 'lang' } : !progress.track ? { kind: 'track' } : { kind: 'book' }));
  const [muted, setMuted] = useState(sfx.muted);
  const lang: Lang = progress.lang ?? 'en';
  const track: Track = progress.track ?? 'kids';
  const cases = CASES[track];
  const ids = cases.map((c) => c.id);

  useEffect(loadFonts, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const update = (next: Progress) => {
    setProgress(next);
    saveProgress(next);
  };

  const back = () => {
    sfx.back();
    if (screen.kind === 'case' || screen.kind === 'closed' || screen.kind === 'cert') setScreen({ kind: 'book' });
    else if (screen.kind === 'book') onExit();
    else if (screen.kind === 'track') setScreen(progress.track ? { kind: 'book' } : { kind: 'lang' });
    else if (progress.lang && progress.track) setScreen({ kind: 'book' });
    else onExit();
  };

  const solved = (index: number, r: CaseResult) => {
    const stars = caseStars(r.stars);
    const points = casePoints(r.stars, r.seconds, track);
    const bonus = track === 'pros' ? points - r.stars.reduce((a, b) => a + b, 0) * 100 : 0;
    update(recordCase(progress, track, cases[index].id, { stars, points }));
    setScreen({ kind: 'closed', index, stars, points, bonus, takeaways: r.takeaways });
  };

  return (
    <div className="wp-root ad-root" lang={lang}>
      <header className="ad-bar">
        <button type="button" className="wp-icon-btn" aria-label={say(UI.exit, lang)} onClick={back}>
          <BackIcon />
        </button>
        <span className="ad-bar-title">{say(UI.title, lang)}</span>
        {progress.lang && (
          <button type="button" className="ad-lang-btn" onClick={() => setScreen({ kind: 'lang' })} aria-label={say(UI.changeLanguage, lang)}>
            {LANG_NAMES[lang]}
          </button>
        )}
        <button
          type="button"
          className="wp-icon-btn"
          aria-label={say(UI.sound, lang)}
          aria-pressed={!muted}
          onClick={() => {
            sfx.setMuted(!muted);
            setMuted(!muted);
          }}
        >
          <SoundIcon muted={muted} />
        </button>
      </header>

      <main className="ad-main">
        {screen.kind === 'lang' && (
          <section className="ad-pick">
            <div className="ad-hero">
              <Meera mood="happy" />
              <ClueBot mood="happy" />
            </div>
            <h1 className="ad-title">AI Detective</h1>
            <p className="ad-lead">{say(UI.pickLanguage, lang)}</p>
            <div className="ad-choices">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`ad-choice${progress.lang === l ? ' is-on' : ''}`}
                  lang={l}
                  onClick={() => {
                    sfx.unlock();
                    sfx.tap();
                    update({ ...progress, lang: l });
                    setScreen(progress.track ? { kind: 'book' } : { kind: 'track' });
                  }}
                >
                  {LANG_NAMES[l]}
                </button>
              ))}
            </div>
          </section>
        )}

        {screen.kind === 'track' && (
          <section className="ad-pick">
            <h1 className="ad-title">{say(UI.pickLevel, lang)}</h1>
            <div className="ad-tracks">
              {TRACKS.map((tr) => (
                <button
                  key={tr}
                  type="button"
                  className={`ad-track is-${tr}${progress.track === tr ? ' is-on' : ''}`}
                  onClick={() => {
                    sfx.unlock();
                    sfx.tap();
                    update({ ...progress, track: tr });
                    setScreen({ kind: 'book' });
                  }}
                >
                  <strong>{say(TRACK_TEXT[tr].name, lang)}</strong>
                  <em>{say(TRACK_TEXT[tr].who, lang)}</em>
                  <span>{say(TRACK_TEXT[tr].about, lang)}</span>
                  <small>{fill(say(UI.points, lang), { n: totalPoints(progress, tr) })}</small>
                </button>
              ))}
            </div>
          </section>
        )}

        {screen.kind === 'book' && (
          <Casebook
            progress={progress}
            track={track}
            lang={lang}
            onOpen={(index) => {
              sfx.open();
              setScreen({ kind: 'case', index });
            }}
            onTrack={() => setScreen({ kind: 'track' })}
            onCert={() => setScreen({ kind: 'cert' })}
          />
        )}

        {screen.kind === 'case' && <CasePlayer key={cases[screen.index].id} meta={cases[screen.index]} lang={lang} onSolved={(r) => solved(screen.index, r)} />}

        {screen.kind === 'closed' && (
          <section className="ad-closed">
            <p className="ad-stamp">{say(UI.caseClosed, lang)}</p>
            <h1 className="ad-title">{say(cases[screen.index].title, lang)}</h1>
            <p className="ad-rank">
              <Stars n={screen.stars} /> {say(RANKS[rankFor(screen.stars)], lang)}
            </p>
            <p className="ad-score">
              {fill(say(UI.points, lang), { n: screen.points })}
              {screen.bonus > 0 && <span> · {fill(say(UI.timeBonus, lang), { n: screen.bonus })}</span>}
            </p>
            <h2>{say(UI.learned, lang)}</h2>
            <ul className="ad-takeaways">
              {screen.takeaways.map((k, i) => (
                <li key={i}>{say(k, lang)}</li>
              ))}
            </ul>
            <div className="ad-actions">
              {screen.index < cases.length - 1 ? (
                <button type="button" className="wp-play" onClick={() => setScreen({ kind: 'case', index: screen.index + 1 })} autoFocus>
                  {say(UI.nextCase, lang)}
                </button>
              ) : (
                <button type="button" className="wp-play" onClick={() => setScreen({ kind: 'cert' })} autoFocus>
                  {say(UI.levelDone, lang)}
                </button>
              )}
              <button type="button" className="ad-small-btn" onClick={() => setScreen({ kind: 'book' })}>
                {say(UI.backToCases, lang)}
              </button>
            </div>
          </section>
        )}

        {screen.kind === 'cert' && levelDone(progress, track, ids) && <Certificate progress={progress} track={track} lang={lang} />}
      </main>
    </div>
  );
}

function Casebook({
  progress,
  track,
  lang,
  onOpen,
  onTrack,
  onCert,
}: {
  progress: Progress;
  track: Track;
  lang: Lang;
  onOpen: (index: number) => void;
  onTrack: () => void;
  onCert: () => void;
}) {
  const cases = CASES[track];
  const ids = cases.map((c) => c.id);
  const done = levelDone(progress, track, ids);
  return (
    <section className="ad-book">
      <div className="ad-book-head">
        <div>
          <h1 className="ad-title">{say(UI.casebook, lang)}</h1>
          <p className="ad-lead">
            {say(TRACK_TEXT[track].name, lang)} · {fill(say(UI.points, lang), { n: totalPoints(progress, track) })}
          </p>
        </div>
        <button type="button" className="ad-small-btn" onClick={onTrack}>
          {say(UI.changeLevel, lang)}
        </button>
      </div>
      {lang !== 'en' && <p className="ad-note">{say(UI.reviewNote, lang)}</p>}
      {done && (
        <button type="button" className="wp-play ad-cert-btn" onClick={onCert}>
          {say(UI.certificate, lang)}
        </button>
      )}
      <ol className="ad-files">
        {cases.map((c, i) => {
          const result = progress.solved[track][c.id];
          const open = isOpen(progress, track, ids, i);
          const phaseHead = track === 'students' && c.phase && (i === 0 || cases[i - 1].phase !== c.phase);
          return (
            <li key={c.id}>
              {phaseHead && <h2 className="ad-phase">{say(PHASES[c.phase! - 1], lang)}</h2>}
              <button type="button" className={`ad-file${result ? ' is-solved' : ''}${open ? '' : ' is-locked'}`} disabled={!open} onClick={() => onOpen(i)}>
                <span className="ad-file-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="ad-file-body">
                  <strong>{say(c.title, lang)}</strong>
                  <span>{open ? say(c.teaser, lang) : say(UI.locked, lang)}</span>
                </span>
                {result && (
                  <span className="ad-file-result">
                    <Stars n={result.stars} />
                    <small>{say(RANKS[rankFor(result.stars)], lang)}</small>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
      {track === 'pros' && <Board progress={progress} lang={lang} />}
    </section>
  );
}

function Board({ progress, lang }: { progress: Progress; lang: Lang }) {
  const [rows, setRows] = useState<BoardRow[] | null | 'loading'>(boardEnabled() ? 'loading' : null);
  const [name, setName] = useState(playerName);
  const [sent, setSent] = useState(false);
  const mine = totalPoints(progress, 'pros');
  useEffect(() => {
    if (!boardEnabled()) return;
    let gone = false;
    void fetchBoard().then((r) => !gone && setRows(r));
    return () => {
      gone = true;
    };
  }, [sent]);
  return (
    <section className="ad-board-panel" aria-labelledby="ad-board-title">
      <h2 id="ad-board-title">{say(UI.board, lang)}</h2>
      {rows === 'loading' ? (
        <span className="wp-loader" aria-hidden />
      ) : rows === null ? (
        <p className="ad-note">{say(UI.boardOff, lang)}</p>
      ) : (
        <>
          <ol className="ad-rows">
            {rows.slice(0, 10).map((r, i) => (
              <li key={i}>
                <span>{r.name}</span>
                <strong>{r.score}</strong>
              </li>
            ))}
          </ol>
          {mine > 0 && !sent && (
            <form
              className="ad-join"
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim()) return;
                savePlayerName(name.trim());
                void submitScore(playerId(), name, mine).then(() => setSent(true));
              }}
            >
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} aria-label={say(UI.yourName, lang)} placeholder={say(UI.yourName, lang)} />
              <button type="submit" className="ad-small-btn">
                {say(UI.boardJoin, lang)}
              </button>
            </form>
          )}
        </>
      )}
    </section>
  );
}

function Certificate({ progress, track, lang }: { progress: Progress; track: Track; lang: Lang }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState(playerName);
  const [note, setNote] = useState<string | null>(null);
  const ids = CASES[track].map((c) => c.id);
  const stars = ids.reduce((s, id) => s + (progress.solved[track][id]?.stars ?? 0), 0);
  useEffect(() => {
    let gone = false;
    const draw = () => {
      if (!gone && canvasRef.current) drawCertificate(canvasRef.current, { name, track, lang, stars, maxStars: ids.length * 3, date: new Date() });
    };
    draw();
    // Redraw once Hindi and Telugu letters have arrived.
    void document.fonts?.ready.then(draw);
    return () => {
      gone = true;
    };
  }, [name, track, lang, stars, ids.length]);
  const file = `ai-detective-${track}.png`;
  return (
    <section className="ad-cert">
      <h1 className="ad-title">{say(UI.levelDone, lang)}</h1>
      <label className="ad-name">
        {say(UI.yourName, lang)}
        <input
          value={name}
          maxLength={40}
          onChange={(e) => {
            setName(e.target.value);
            savePlayerName(e.target.value);
          }}
        />
      </label>
      <canvas ref={canvasRef} className="ad-cert-canvas" />
      <div className="ad-actions">
        <button type="button" className="wp-play" onClick={() => canvasRef.current && saveCanvas(canvasRef.current, file)}>
          {say(UI.download, lang)}
        </button>
        <button
          type="button"
          className="ad-small-btn"
          onClick={async () => {
            if (!canvasRef.current) return;
            const shared = await shareCanvas(canvasRef.current, file, `${say(UI.title, lang)} · ${say(TRACK_TEXT[track].name, lang)}`);
            if (!shared) {
              saveCanvas(canvasRef.current, file);
              setNote(say(UI.download, lang));
            }
          }}
        >
          {say(UI.share, lang)}
        </button>
      </div>
      {note && <p className="ad-note">{note}</p>}
    </section>
  );
}
