import { useEffect, useMemo, useRef, useState } from 'react';
import { buzz, sfx } from '../platform/sfx';
import { UI, fill, say } from './i18n';
import {
  accuracy,
  bestLine,
  descend,
  descentResult,
  freshPerceptron,
  lineError,
  nearest,
  predict,
  softmax,
  thresholdCounts,
  trainEpoch,
  type Descent,
  type Perceptron,
} from './labs';
import { puzzleStars } from './progress';
import type {
  ChoosePuzzle,
  CodePuzzle,
  Lang,
  MatchPuzzle,
  NextPuzzle,
  OrderPuzzle,
  Puzzle,
  SortPuzzle,
  TrainPuzzle,
  TunePuzzle,
} from './types';

/** A shuffle that stays the same for a puzzle, so the board doesn't jump on every render. */
export function seededOrder(n: number, seedText: string): number[] {
  let seed = 7;
  for (const ch of seedText) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // Never hand the player the answer already in order.
  if (n > 1 && order.every((v, i) => v === i)) order.reverse();
  return order;
}

interface BodyProps<P> {
  p: P;
  lang: Lang;
  solved: boolean;
  onWrong: () => void;
  onRight: () => void;
}

/** One puzzle: the task, the board, a hint for a star, and the idea behind it once solved. */
export function PuzzleView({ puzzle, lang, onDone }: { puzzle: Puzzle; lang: Lang; onDone: (stars: number) => void }) {
  const [mistakes, setMistakes] = useState(0);
  const [hinted, setHinted] = useState(false);
  const [solved, setSolved] = useState(false);
  const [flash, setFlash] = useState(0);
  const onWrong = () => {
    setMistakes((m) => m + 1);
    setFlash((f) => f + 1);
    sfx.wrong();
    buzz(40);
  };
  const onRight = () => {
    setSolved(true);
    sfx.right();
    buzz(20);
  };
  const props = { lang, solved, onWrong, onRight };
  return (
    <section className={`ad-puzzle${solved ? ' is-solved' : ''}`} aria-live="polite">
      <p className="ad-prompt">{say(puzzle.prompt, lang)}</p>
      <div className="ad-board">
        {puzzle.type === 'sort' && <SortBody p={puzzle} {...props} />}
        {puzzle.type === 'choose' && <ChooseBody p={puzzle} {...props} />}
        {puzzle.type === 'order' && <OrderBody p={puzzle} {...props} />}
        {puzzle.type === 'match' && <MatchBody p={puzzle} {...props} />}
        {puzzle.type === 'code' && <CodeBody p={puzzle} {...props} />}
        {puzzle.type === 'next' && <NextBody p={puzzle} {...props} />}
        {puzzle.type === 'tune' && <TuneBody p={puzzle} {...props} />}
        {puzzle.type === 'train' && <TrainBody p={puzzle} {...props} />}
      </div>
      {!solved && flash > 0 && (
        <p key={flash} className="ad-flash" role="status">
          {say(UI.notYet, lang)}
        </p>
      )}
      {!solved &&
        (hinted ? (
          <p className="ad-hint">{say(puzzle.hint, lang)}</p>
        ) : (
          <button type="button" className="ad-hint-btn" title={say(UI.hintCost, lang)} onClick={() => setHinted(true)}>
            {say(UI.hint, lang)} <span className="ad-cost">−★</span>
          </button>
        ))}
      {solved && (
        <div className="ad-why">
          <p className="ad-why-head">
            {say(UI.solved, lang)} <Stars n={puzzleStars(mistakes, hinted)} />
          </p>
          <h3>{say(UI.why, lang)}</h3>
          <p>{say(puzzle.why, lang)}</p>
          <button type="button" className="wp-play ad-go" onClick={() => onDone(puzzleStars(mistakes, hinted))} autoFocus>
            {say(UI.continue, lang)}
          </button>
        </div>
      )}
    </section>
  );
}

export function Stars({ n, of = 3 }: { n: number; of?: number }) {
  return (
    <span className="ad-stars" aria-label={`${n} / ${of}`}>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={i < n ? 'is-on' : ''}>
          ★
        </span>
      ))}
    </span>
  );
}

function SortBody({ p, lang, solved, onWrong, onRight }: BodyProps<SortPuzzle>) {
  const order = useMemo(() => seededOrder(p.cards.length, p.id), [p]);
  const [placed, setPlaced] = useState<Record<number, number>>({});
  const [picked, setPicked] = useState<number | null>(null);
  const loose = order.filter((i) => placed[i] === undefined);
  const drop = (bin: number) => {
    if (picked === null || solved) return;
    sfx.tap();
    const next = { ...placed, [picked]: bin };
    setPicked(null);
    if (Object.keys(next).length < p.cards.length) {
      setPlaced(next);
      return;
    }
    // All placed: keep the right ones, send the wrong ones back.
    const kept: Record<number, number> = {};
    for (const [i, b] of Object.entries(next)) if (p.cards[+i].bin === b) kept[+i] = b;
    setPlaced(kept);
    if (Object.keys(kept).length === p.cards.length) onRight();
    else onWrong();
  };
  return (
    <>
      <p className="ad-help">{say(UI.sortHelp, lang)}</p>
      <div className="ad-cards">
        {loose.map((i) => (
          <button key={i} type="button" className={`ad-card${picked === i ? ' is-picked' : ''}`} onClick={() => setPicked(i)}>
            {say(p.cards[i].text, lang)}
          </button>
        ))}
      </div>
      <div className="ad-bins">
        {p.bins.map((bin, b) => (
          <button key={b} type="button" className={`ad-bin${picked !== null ? ' is-ready' : ''}`} onClick={() => drop(b)}>
            <strong>{say(bin, lang)}</strong>
            <span className="ad-bin-items">
              {order
                .filter((i) => placed[i] === b)
                .map((i) => (
                  <span key={i} className="ad-chip">
                    {say(p.cards[i].text, lang)}
                  </span>
                ))}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

function ChooseBody({ p, lang, solved, onWrong, onRight }: BodyProps<ChoosePuzzle>) {
  const [tried, setTried] = useState<number[]>([]);
  return (
    <div className="ad-options">
      {p.options.map((o, i) => {
        const wrong = tried.includes(i);
        const right = solved && i === p.answer;
        return (
          <button
            key={i}
            type="button"
            className={`ad-option${wrong ? ' is-wrong' : ''}${right ? ' is-right' : ''}`}
            disabled={wrong || solved}
            onClick={() => {
              if (i === p.answer) onRight();
              else {
                setTried([...tried, i]);
                onWrong();
              }
            }}
          >
            {say(o, lang)}
          </button>
        );
      })}
    </div>
  );
}

function OrderBody({ p, lang, solved, onWrong, onRight }: BodyProps<OrderPuzzle>) {
  const order = useMemo(() => seededOrder(p.steps.length, p.id), [p]);
  const [chosen, setChosen] = useState<number[]>([]);
  const pick = (i: number) => {
    if (solved) return;
    sfx.tap();
    const next = [...chosen, i];
    if (next.length < p.steps.length) {
      setChosen(next);
      return;
    }
    if (next.every((v, k) => v === k)) {
      setChosen(next);
      onRight();
    } else {
      // Keep the part that is right so far.
      let k = 0;
      while (next[k] === k) k++;
      setChosen(next.slice(0, k));
      onWrong();
    }
  };
  return (
    <>
      <p className="ad-help">{say(UI.orderHelp, lang)}</p>
      <ol className="ad-sequence">
        {chosen.map((i) => (
          <li key={i}>{say(p.steps[i], lang)}</li>
        ))}
      </ol>
      <div className="ad-cards">
        {order
          .filter((i) => !chosen.includes(i))
          .map((i) => (
            <button key={i} type="button" className="ad-card" onClick={() => pick(i)}>
              {say(p.steps[i], lang)}
            </button>
          ))}
      </div>
      {chosen.length > 0 && !solved && (
        <button type="button" className="ad-small-btn" onClick={() => setChosen(chosen.slice(0, -1))}>
          {say(UI.orderUndo, lang)}
        </button>
      )}
    </>
  );
}

function MatchBody({ p, lang, solved, onWrong, onRight }: BodyProps<MatchPuzzle>) {
  const rightOrder = useMemo(() => seededOrder(p.pairs.length, p.id), [p]);
  const [done, setDone] = useState<number[]>([]);
  const [left, setLeft] = useState<number | null>(null);
  const tryPair = (r: number) => {
    if (left === null || solved) return;
    if (left === r) {
      sfx.tap();
      const next = [...done, r];
      setDone(next);
      setLeft(null);
      if (next.length === p.pairs.length) onRight();
    } else {
      setLeft(null);
      onWrong();
    }
  };
  return (
    <>
      <p className="ad-help">{say(UI.matchHelp, lang)}</p>
      <div className="ad-match">
        <div>
          {p.pairs.map((pair, i) => (
            <button
              key={i}
              type="button"
              className={`ad-card${left === i ? ' is-picked' : ''}${done.includes(i) ? ' is-done' : ''}`}
              disabled={done.includes(i)}
              onClick={() => setLeft(i)}
            >
              {say(pair[0], lang)}
            </button>
          ))}
        </div>
        <div>
          {rightOrder.map((i) => (
            <button key={i} type="button" className={`ad-card${done.includes(i) ? ' is-done' : ''}`} disabled={done.includes(i)} onClick={() => tryPair(i)}>
              {say(p.pairs[i][1], lang)}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function CodeBody({ p, lang, solved, onWrong, onRight }: BodyProps<CodePuzzle>) {
  const [tried, setTried] = useState<number[]>([]);
  return (
    <>
      <p className="ad-help">{say(UI.codeHelp, lang)}</p>
      <div className="ad-code" dir="ltr">
        {p.code.map((line, i) => (
          <button
            key={i}
            type="button"
            className={`ad-line${tried.includes(i) ? ' is-wrong' : ''}${solved && i === p.answer ? ' is-right' : ''}`}
            disabled={solved || tried.includes(i)}
            onClick={() => {
              if (i === p.answer) onRight();
              else {
                setTried([...tried, i]);
                onWrong();
              }
            }}
          >
            <span className="ad-ln">{i + 1}</span>
            <code>{line || ' '}</code>
          </button>
        ))}
      </div>
    </>
  );
}

function NextBody({ p, lang, solved, onWrong, onRight }: BodyProps<NextPuzzle>) {
  const [tried, setTried] = useState<number[]>([]);
  return (
    <>
      <p className="ad-help">{say(UI.nextHelp, lang)}</p>
      <p className="ad-context">
        {say(p.context, lang)} <span className="ad-caret">▍</span>
      </p>
      <div className="ad-options">
        {p.options.map((o, i) => (
          <button
            key={i}
            type="button"
            className={`ad-option ad-word${tried.includes(i) ? ' is-wrong' : ''}${solved && i === p.answer ? ' is-right' : ''}`}
            disabled={solved || tried.includes(i)}
            onClick={() => {
              if (i === p.answer) onRight();
              else {
                setTried([...tried, i]);
                onWrong();
              }
            }}
          >
            <span>{say(o.word, lang)}</span>
            <span className="ad-prob" style={{ '--p': o.p } as React.CSSProperties}>
              {Math.round(o.p * 100)}% {say(UI.chance, lang)}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

/** Maps data into a 300×180 chart. */
const scaler = (min: number, max: number, from: number, to: number) => (v: number) => from + ((v - min) / (max - min || 1)) * (to - from);

function TuneBody({ p, lang, solved, onWrong, onRight }: BodyProps<TunePuzzle>) {
  const s = p.setup;
  if (s.lab === 'line') return <LineLab points={s.points} maxError={s.maxError} lang={lang} solved={solved} onWrong={onWrong} onRight={onRight} />;
  if (s.lab === 'threshold')
    return <ThresholdLab scores={s.scores} minRecall={s.minRecall} minPrecision={s.minPrecision} lang={lang} solved={solved} onWrong={onWrong} onRight={onRight} />;
  if (s.lab === 'rate') return <RateLab steps={s.steps} lang={lang} solved={solved} onWrong={onWrong} onRight={onRight} />;
  return <TemperatureLab logits={s.logits} good={s.good} lang={lang} solved={solved} onWrong={onWrong} onRight={onRight} />;
}

interface LabProps {
  lang: Lang;
  solved: boolean;
  onWrong: () => void;
  onRight: () => void;
}

function LineLab({ points, maxError, lang, solved, onWrong, onRight }: LabProps & { points: [number, number][]; maxError: number }) {
  const best = useMemo(() => bestLine(points), [points]);
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
  const spanY = Math.max(...ys) - Math.min(...ys) || 1;
  const slopeRange: [number, number] = [best.slope - Math.max(1, Math.abs(best.slope)) * 1.5, best.slope + Math.max(1, Math.abs(best.slope)) * 1.5];
  const cutRange: [number, number] = [best.intercept - spanY, best.intercept + spanY];
  const [slope, setSlope] = useState(slopeRange[0] + (slopeRange[1] - slopeRange[0]) * 0.15);
  const [cut, setCut] = useState(cutRange[0] + (cutRange[1] - cutRange[0]) * 0.8);
  const err = lineError(points, slope, cut);
  const y0 = Math.min(...ys) - spanY * 0.3;
  const y1 = Math.max(...ys) + spanY * 0.3;
  const sx = scaler(x0, x1, 20, 290);
  const sy = scaler(y0, y1, 170, 10);
  return (
    <div className="ad-lab">
      <svg viewBox="0 0 300 180" className="ad-chart">
        {points.map(([x, y], i) => (
          <g key={i}>
            <line x1={sx(x)} y1={sy(y)} x2={sx(x)} y2={sy(slope * x + cut)} stroke="#ff6a6a" strokeOpacity="0.6" />
            <circle cx={sx(x)} cy={sy(y)} r="5" fill="#ffc21a" />
          </g>
        ))}
        <line x1={sx(x0)} y1={sy(slope * x0 + cut)} x2={sx(x1)} y2={sy(slope * x1 + cut)} stroke="#8f6bff" strokeWidth="3" />
      </svg>
      <label className="ad-slider">
        {say(UI.slope, lang)}
        <input type="range" min={slopeRange[0]} max={slopeRange[1]} step={(slopeRange[1] - slopeRange[0]) / 200} value={slope} disabled={solved} onChange={(e) => setSlope(+e.target.value)} />
      </label>
      <label className="ad-slider">
        {say(UI.intercept, lang)}
        <input type="range" min={cutRange[0]} max={cutRange[1]} step={(cutRange[1] - cutRange[0]) / 200} value={cut} disabled={solved} onChange={(e) => setCut(+e.target.value)} />
      </label>
      <p className={`ad-meter${err <= maxError ? ' is-good' : ''}`}>
        {say(UI.error, lang)}: {err.toFixed(err < 10 ? 2 : 0)} · {say(UI.goal, lang).replace('{n}%', `≤ ${maxError}`)}
      </p>
      {!solved && (
        <button type="button" className="wp-play ad-go" onClick={() => (err <= maxError ? onRight() : onWrong())}>
          {say(UI.check, lang)}
        </button>
      )}
    </div>
  );
}

function ThresholdLab({ scores, minRecall, minPrecision, lang, solved, onWrong, onRight }: LabProps & { scores: [number, 0 | 1][]; minRecall: number; minPrecision: number }) {
  const [cut, setCut] = useState(0.5);
  const c = thresholdCounts(scores, cut);
  const ok = c.recall >= minRecall && c.precision >= minPrecision;
  const sx = scaler(0, 1, 15, 285);
  return (
    <div className="ad-lab">
      <svg viewBox="0 0 300 120" className="ad-chart">
        <line x1="15" y1="60" x2="285" y2="60" stroke="#ffffff33" />
        {scores.map(([s, l], i) => (
          <circle key={i} cx={sx(s)} cy={l ? 40 - (i % 3) * 8 : 80 + (i % 3) * 8} r="6" fill={l ? '#ff5a6a' : '#57c8ff'} opacity={s >= cut ? 1 : 0.4} />
        ))}
        <line x1={sx(cut)} y1="8" x2={sx(cut)} y2="112" stroke="#ffc21a" strokeWidth="3" />
      </svg>
      <label className="ad-slider">
        {say(UI.cutoff, lang)}: {cut.toFixed(2)}
        <input type="range" min={0} max={1} step={0.01} value={cut} disabled={solved} onChange={(e) => setCut(+e.target.value)} />
      </label>
      <p className={`ad-meter${c.recall >= minRecall ? ' is-good' : ''}`}>
        {say(UI.recall, lang)}: {Math.round(c.recall * 100)}% · {say(UI.goal, lang).replace('{n}%', `≥ ${Math.round(minRecall * 100)}%`)}
      </p>
      <p className={`ad-meter${c.precision >= minPrecision ? ' is-good' : ''}`}>
        {say(UI.precision, lang)}: {Math.round(c.precision * 100)}% · {say(UI.goal, lang).replace('{n}%', `≥ ${Math.round(minPrecision * 100)}%`)}
      </p>
      {!solved && (
        <button type="button" className="wp-play ad-go" onClick={() => (ok ? onRight() : onWrong())}>
          {say(UI.check, lang)}
        </button>
      )}
    </div>
  );
}

function RateLab({ steps, lang, solved, onWrong, onRight }: LabProps & { steps: number }) {
  const [rate, setRate] = useState(0.02);
  const [path, setPath] = useState<number[] | null>(null);
  const [shown, setShown] = useState(0);
  const [result, setResult] = useState<Descent | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const sx = scaler(-5, 5, 10, 290);
  const sy = (x: number) => 170 - Math.min(160, x * x * 6.4);
  const curve = Array.from({ length: 41 }, (_, i) => -5 + i * 0.25)
    .map((x) => `${sx(x)},${sy(x)}`)
    .join(' ');
  const run = () => {
    const p = descend(rate, steps);
    setPath(p);
    setResult(null);
    setShown(0);
    window.clearInterval(timer.current);
    let k = 0;
    timer.current = window.setInterval(() => {
      k++;
      setShown(k);
      if (k >= p.length - 1) {
        window.clearInterval(timer.current);
        const r = descentResult(p);
        setResult(r);
        if (r === 'bottom') onRight();
        else onWrong();
      }
    }, 160);
  };
  const at = path ? Math.max(-5.5, Math.min(5.5, path[Math.min(shown, path.length - 1)])) : 4;
  return (
    <div className="ad-lab">
      <svg viewBox="0 0 300 180" className="ad-chart">
        <polyline points={curve} fill="none" stroke="#8f6bff" strokeWidth="3" />
        {path &&
          path.slice(0, shown + 1).map((x, i) => {
            const cx = Math.max(-5.5, Math.min(5.5, x));
            return <circle key={i} cx={sx(cx)} cy={Math.max(6, sy(cx))} r="3" fill="#ffffff88" />;
          })}
        <circle cx={sx(at)} cy={Math.max(8, sy(at) - 8)} r="8" fill="#ffc21a" />
      </svg>
      <label className="ad-slider">
        {say(UI.rate, lang)}: {rate.toFixed(2)}
        <input type="range" min={0.01} max={1.2} step={0.01} value={rate} disabled={solved} onChange={(e) => setRate(+e.target.value)} />
      </label>
      {result && <p className={`ad-meter${result === 'bottom' ? ' is-good' : ''}`}>{say(UI.descent[result], lang)}</p>}
      {!solved && (
        <button type="button" className="wp-play ad-go" onClick={run}>
          {say(UI.run, lang)}
        </button>
      )}
    </div>
  );
}

function TemperatureLab({ logits, good, lang, solved, onWrong, onRight }: LabProps & { logits: [import('./types').T, number][]; good: [number, number] }) {
  const [temp, setTemp] = useState(1);
  const probs = softmax(
    logits.map(([, l]) => l),
    temp,
  );
  return (
    <div className="ad-lab">
      <div className="ad-dist">
        {logits.map(([word], i) => (
          <div key={i} className="ad-dist-row">
            <span>{say(word, lang)}</span>
            <span className="ad-prob" style={{ '--p': probs[i] } as React.CSSProperties}>
              {Math.round(probs[i] * 100)}%
            </span>
          </div>
        ))}
      </div>
      <label className="ad-slider">
        {say(UI.temperature, lang)}: {temp.toFixed(1)}
        <input type="range" min={0.1} max={2} step={0.1} value={temp} disabled={solved} onChange={(e) => setTemp(+e.target.value)} />
      </label>
      {!solved && (
        <button type="button" className="wp-play ad-go" onClick={() => (temp >= good[0] - 1e-9 && temp <= good[1] + 1e-9 ? onRight() : onWrong())}>
          {say(UI.setIt, lang)}
        </button>
      )}
    </div>
  );
}

function TrainBody({ p, lang, solved, onWrong, onRight }: BodyProps<TrainPuzzle>) {
  if (p.points) return <DotTrainer p={p} points={p.points} lang={lang} solved={solved} onRight={onRight} />;
  return <PictureTrainer p={p} lang={lang} solved={solved} onWrong={onWrong} onRight={onRight} />;
}

function DotTrainer({ p, points, lang, solved, onRight }: { p: TrainPuzzle; points: [number, number, 0 | 1][]; lang: Lang; solved: boolean; onRight: () => void }) {
  const [model, setModel] = useState<Perceptron>(freshPerceptron);
  const [rounds, setRounds] = useState(0);
  const acc = accuracy(model, points);
  const sx = scaler(0, 1, 10, 290);
  const sy = scaler(0, 1, 170, 10);
  // The boundary w0·x + w1·y + b = 0, drawn across the square.
  const edge = (() => {
    const [a, b] = model.w;
    if (Math.abs(b) > 1e-6) return [0, 1].map((x) => [x, -(a * x + model.b) / b]);
    if (Math.abs(a) > 1e-6) return [0, 1].map((y) => [-(model.b) / a, y]);
    return null;
  })();
  const train = () => {
    sfx.tap();
    const next = trainEpoch(model, points);
    setModel(next);
    setRounds((r) => r + 1);
    if (accuracy(next, points) >= p.goal) onRight();
  };
  return (
    <div className="ad-lab">
      <p className="ad-help">{say(UI.trainHelpDots, lang)}</p>
      <svg viewBox="0 0 300 180" className="ad-chart">
        {points.map(([x, y, l], i) => {
          const ok = predict(model, x, y) === l;
          return <circle key={i} cx={sx(x)} cy={sy(y)} r="6" fill={l ? '#ff5a6a' : '#57c8ff'} stroke={ok ? 'none' : '#fff'} strokeWidth="2" />;
        })}
        {edge && <line x1={sx(edge[0][0])} y1={sy(edge[0][1])} x2={sx(edge[1][0])} y2={sy(edge[1][1])} stroke="#ffc21a" strokeWidth="3" />}
      </svg>
      <p className="ad-legend">
        <span className="ad-dot is-a" /> {say(p.classes[0], lang)} <span className="ad-dot is-b" /> {say(p.classes[1], lang)}
      </p>
      <p className={`ad-meter${acc >= p.goal ? ' is-good' : ''}`}>
        {fill(say(UI.correct, lang), { n: Math.round(acc * 100) })} · {fill(say(UI.goal, lang), { n: Math.round(p.goal * 100) })} · #{rounds}
      </p>
      {!solved && (
        <div className="ad-row">
          <button type="button" className="wp-play ad-go" onClick={train}>
            {say(UI.trainOnce, lang)}
          </button>
          <button
            type="button"
            className="ad-small-btn"
            onClick={() => {
              setModel(freshPerceptron());
              setRounds(0);
            }}
          >
            {say(UI.trainReset, lang)}
          </button>
        </div>
      )}
    </div>
  );
}

function PictureTrainer({ p, lang, solved, onWrong, onRight }: BodyProps<TrainPuzzle>) {
  const items = p.items ?? [];
  const tests = p.tests ?? [];
  const [labels, setLabels] = useState<(0 | 1 | null)[]>(() => items.map(() => null));
  const [results, setResults] = useState<(0 | 1 | null)[] | null>(null);
  const cycle = (i: number) => {
    if (solved) return;
    sfx.tap();
    setResults(null);
    setLabels(labels.map((l, k) => (k === i ? (l === 0 ? 1 : 0) : l)));
  };
  const test = () => {
    const taught = items.flatMap((it, i) => (labels[i] === null ? [] : [{ f: it.f, label: labels[i] as 0 | 1 }]));
    const said = tests.map((it) => nearest(taught, it.f));
    setResults(said);
    const right = said.filter((s, i) => s === tests[i].label).length / (tests.length || 1);
    if (right >= p.goal) onRight();
    else onWrong();
  };
  const name = (l: 0 | 1 | null) => (l === null ? '?' : say(p.classes[l], lang));
  return (
    <div className="ad-lab">
      <p className="ad-help">{say(UI.trainHelpItems, lang)}</p>
      <div className="ad-pics">
        {items.map((it, i) => (
          <button key={i} type="button" className={`ad-pic${labels[i] === null ? '' : labels[i] ? ' is-b' : ' is-a'}`} onClick={() => cycle(i)}>
            <span className="ad-emoji">{it.emoji}</span>
            <span>{name(labels[i])}</span>
          </button>
        ))}
      </div>
      {results && (
        <div className="ad-pics is-tests">
          {tests.map((it, i) => (
            <span key={i} className={`ad-pic${results[i] === it.label ? ' is-right' : ' is-wrong'}`}>
              <span className="ad-emoji">{it.emoji}</span>
              <span>{name(results[i])}</span>
            </span>
          ))}
        </div>
      )}
      {results && !solved && <p className="ad-meter">{say(UI.teachMore, lang)}</p>}
      {!solved && (
        <button type="button" className="wp-play ad-go" disabled={labels.every((l) => l === null)} onClick={test}>
          {say(UI.testClue, lang)}
        </button>
      )}
    </div>
  );
}
