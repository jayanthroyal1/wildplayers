import { useState } from 'react';
import { DIFFICULTY, type Difficulty } from '../game/ai';
import { PEN_MODELS, type PenModelId } from '../game/pens';
import { POWERS, type PowerId } from '../game/powers';
import type { Room } from '../game/rooms';
import { boxLimit, eligiblePens, penLevel, trialPen, type OwnedPen, type Profile } from '../profile/economy';
import { PenBox, PenLabel, PenSwatch } from './PenBox';

interface Props {
  title: string;
  hint?: string;
  profile: Profile;
  /** The bet room, whose level rule limits the pens; none for practice. */
  room: Room | null;
  /** Show the computer's difficulty choice. */
  askDifficulty?: boolean;
  /** Practice and same-phone games: any pen in the store, with any hero power, can be borrowed free. */
  tryAny?: boolean;
  confirmLabel: string;
  onConfirm: (pen: OwnedPen, difficulty: Difficulty) => void;
  onBack: () => void;
}

const DIFFICULTY_KEY = 'penfight:difficulty';

function savedDifficulty(): Difficulty {
  try {
    const v = localStorage.getItem(DIFFICULTY_KEY);
    return v === 'easy' || v === 'hard' ? v : 'medium';
  } catch {
    return 'medium';
  }
}

/** Pick the pen to fight with from your pencil box, and for practice, how hard the computer plays. */
export function PenSelect({ title, hint, profile, room, askDifficulty, tryAny = false, confirmLabel, onConfirm, onBack }: Props) {
  const allowed = room ? eligiblePens(profile, room) : profile.pens;
  const [selected, setSelected] = useState<string | null>(allowed[0]?.uid ?? null);
  const storePens = PEN_MODELS.filter((m) => !room || m.level >= room.minLevel);
  // With none of your own pens allowed here, start on the borrowed ones.
  const [source, setSource] = useState<'box' | 'any'>(tryAny && allowed.length === 0 ? 'any' : 'box');
  const [anyModel, setAnyModel] = useState<PenModelId>(storePens[0]?.id ?? PEN_MODELS[0].id);
  const [anyPower, setAnyPower] = useState<PowerId | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>(savedDifficulty);
  const [error, setError] = useState<string | null>(null);
  const pen = source === 'any' ? trialPen(anyModel, anyPower) : (profile.pens.find((p) => p.uid === selected) ?? null);

  return (
    <main className="cover">
      <header className="name-label">
        <h1 className="label-title">{title}</h1>
        {hint && <p className="label-note">{hint}</p>}
      </header>

      <form
        className="picker-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!pen) {
            setError(room ? `Pick a level ${room.minLevel}+ pen from your pencil box.` : 'Pick a pen from your pencil box.');
            return;
          }
          try {
            localStorage.setItem(DIFFICULTY_KEY, difficulty);
          } catch {
            // Remembering is only a convenience.
          }
          onConfirm(pen, difficulty);
        }}
      >
        {tryAny && (
          <div className="pen-source" role="tablist" aria-label="Where the pen comes from">
            <button
              type="button"
              role="tab"
              aria-selected={source === 'box'}
              className={`chip${source === 'box' ? ' is-selected' : ''}`}
              onClick={() => setSource('box')}
            >
              My pencil box
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={source === 'any'}
              className={`chip${source === 'any' ? ' is-selected' : ''}`}
              onClick={() => {
                setSource('any');
                setError(null);
              }}
            >
              Any pen, free
            </button>
          </div>
        )}

        {source === 'any' ? (
          <>
            <fieldset className="pen-box pen-any">
              <legend>
                Any pen in the store <span className="box-count">free for this match</span>
              </legend>
              {storePens.map((m) => (
                <label key={m.id} className={`pen-slot${anyModel === m.id ? ' is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="any-pen"
                    className="visually-hidden"
                    checked={anyModel === m.id}
                    onChange={() => setAnyModel(m.id)}
                  />
                  <PenSwatch model={m.id} power={anyPower} />
                  <PenLabel pen={{ model: m.id, power: null }} />
                </label>
              ))}
            </fieldset>
            <fieldset className="difficulty hero-pick">
              <legend>Hero power</legend>
              {[null, ...POWERS.map((p) => p.id)].map((id) => (
                <label key={id ?? 'none'} className={`chip${anyPower === id ? ' is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="any-power"
                    className="visually-hidden"
                    checked={anyPower === id}
                    onChange={() => setAnyPower(id)}
                  />
                  {id ? POWERS.find((p) => p.id === id)!.name : 'None'}
                </label>
              ))}
            </fieldset>
            <p className="muted">
              A borrowed pen goes back to the store after the match
              {room ? ': if you lose, you lose only the bet' : ''}.
            </p>
          </>
        ) : (
          <PenBox
            pens={profile.pens}
            selected={selected}
            onSelect={(uid) => {
              setSelected(uid);
              setError(null);
            }}
            label={`${profile.name}'s pencil box`}
            limit={boxLimit(profile)}
            disabled={(p) => (room && penLevel(p) < room.minLevel ? `Needs level ${room.minLevel}+` : null)}
          />
        )}
        {room && source === 'box' && <p className="muted">If you lose, this pen goes to the winner.</p>}

        {askDifficulty && (
          <fieldset className="difficulty">
            <legend>Computer</legend>
            {(Object.keys(DIFFICULTY) as Difficulty[]).map((d) => (
              <label key={d} className={`chip${difficulty === d ? ' is-selected' : ''}`}>
                <input
                  type="radio"
                  name="difficulty"
                  className="visually-hidden"
                  checked={difficulty === d}
                  onChange={() => setDifficulty(d)}
                />
                {DIFFICULTY[d].label}
              </label>
            ))}
          </fieldset>
        )}

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <div className="picker-actions">
          <button type="submit" className="btn btn-primary">
            {confirmLabel}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Go back
          </button>
        </div>
      </form>
    </main>
  );
}
