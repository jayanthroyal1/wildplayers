import { useEffect, useRef, useState } from 'react';
import { onAwayChange } from '../platform/lifecycle';
import { UI, say } from './i18n';
import { PuzzleView } from './puzzles';
import { Story } from './Story';
import type { Case, CaseMeta, Lang, T } from './types';

export interface CaseResult {
  stars: number[];
  /** Time actually spent in the case; time away from the game doesn't count. */
  seconds: number;
  takeaways: [T, T, T];
}

/** Runs one case from its file: each scene, then each puzzle, in order. */
export function CasePlayer({ meta, lang, onSolved }: { meta: CaseMeta; lang: Lang; onSolved: (result: CaseResult) => void }) {
  const [data, setData] = useState<Case | null>(null);
  const [failed, setFailed] = useState(false);
  const [step, setStep] = useState(0);
  const starsRef = useRef<number[]>([]);
  const clock = useRef({ spent: 0, since: performance.now() as number | null });

  useEffect(() => {
    let gone = false;
    meta.load().then(
      (m) => !gone && setData(m.default),
      () => !gone && setFailed(true),
    );
    return () => {
      gone = true;
    };
  }, [meta]);

  // The clock stops while the player is away.
  useEffect(
    () =>
      onAwayChange((away) => {
        const c = clock.current;
        if (away && c.since !== null) {
          c.spent += performance.now() - c.since;
          c.since = null;
        } else if (!away && c.since === null) c.since = performance.now();
      }),
    [],
  );

  if (failed) throw new Error(`The case file ${meta.id} didn't load`);
  if (!data) {
    return (
      <p className="ad-loading" role="status">
        <span className="wp-loader" aria-hidden /> {say(UI.loading, lang)}
      </p>
    );
  }

  const advance = () => {
    if (step < data.steps.length - 1) {
      setStep(step + 1);
      window.scrollTo?.({ top: 0 });
      return;
    }
    const c = clock.current;
    const spent = c.spent + (c.since === null ? 0 : performance.now() - c.since);
    onSolved({ stars: starsRef.current, seconds: spent / 1000, takeaways: data.takeaways });
  };

  const current = data.steps[step];
  return (
    <div className="ad-case">
      <div className="ad-progress" aria-hidden>
        <i style={{ width: `${(step / data.steps.length) * 100}%` }} />
      </div>
      {current.type === 'scene' ? (
        <Story key={step} scene={current} client={data.client} lang={lang} onDone={advance} />
      ) : (
        <PuzzleView
          key={current.id}
          puzzle={current}
          lang={lang}
          onDone={(stars) => {
            starsRef.current = [...starsRef.current, stars];
            advance();
          }}
        />
      )}
    </div>
  );
}
