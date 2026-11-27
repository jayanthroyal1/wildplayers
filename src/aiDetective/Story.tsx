import { useState } from 'react';
import { sfx } from '../platform/sfx';
import { Backdrop, ClientFigure, ClueBot, Meera } from './art';
import { UI, WHO_NAMES, say } from './i18n';
import type { Client, Lang, Scene } from './types';

/** A story scene: the place, the people in it, and one line at a time in a speech bubble. */
export function Story({ scene, client, lang, onDone }: { scene: Scene; client: Client; lang: Lang; onDone: () => void }) {
  const [at, setAt] = useState(0);
  const line = scene.lines[at];
  const last = at === scene.lines.length - 1;
  const speaker =
    line.who === 'meera' ? say(WHO_NAMES.meera, lang) : line.who === 'clue' ? say(WHO_NAMES.clue, lang) : line.who === 'client' ? say(client.name, lang) : null;
  const showsClient = scene.lines.some((l) => l.who === 'client');
  const next = () => {
    sfx.tap();
    if (last) onDone();
    else setAt(at + 1);
  };
  return (
    <section className="ad-scene">
      <div className="ad-stage">
        <Backdrop place={scene.place} />
        <div className="ad-cast">
          <div className={`ad-actor${line.who === 'meera' ? ' is-speaking' : ''}`}>
            <Meera mood={line.who === 'meera' ? line.mood : 'happy'} />
          </div>
          {showsClient && (
            <div className={`ad-actor${line.who === 'client' ? ' is-speaking' : ''}`}>
              <ClientFigure client={client} mood={line.who === 'client' ? line.mood : 'think'} />
            </div>
          )}
          <div className={`ad-actor is-clue${line.who === 'clue' ? ' is-speaking' : ''}`}>
            <ClueBot mood={line.who === 'clue' ? line.mood : 'happy'} />
          </div>
        </div>
      </div>
      <button type="button" className={`ad-bubble${line.who === 'note' ? ' is-note' : ''}`} onClick={next}>
        {speaker && <span className="ad-speaker">{speaker}</span>}
        <span key={at} className="ad-line-text">
          {say(line.text, lang)}
        </span>
        <span className="ad-tap">{last ? say(UI.continue, lang) : say(UI.next, lang)} ›</span>
      </button>
    </section>
  );
}
