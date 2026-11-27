import type { Client, Mood, Place } from './types';

/**
 * The agency's people and places, drawn as flat shapes. Each character has a
 * few moods; the one speaking steps forward.
 */

function Face({ mood, x, y, skin = '#8a5a3c' }: { mood: Mood; x: number; y: number; skin?: string }) {
  const brow =
    mood === 'surprised' ? -3 : mood === 'serious' ? 1.5 : mood === 'think' ? -1 : 0;
  const mouth =
    mood === 'happy' ? (
      <path d={`M${x - 6} ${y + 9} Q${x} ${y + 15} ${x + 6} ${y + 9}`} stroke="#3a1c10" strokeWidth="2" fill="none" strokeLinecap="round" />
    ) : mood === 'surprised' ? (
      <ellipse cx={x} cy={y + 11} rx="3" ry="4" fill="#3a1c10" />
    ) : mood === 'think' ? (
      <path d={`M${x - 5} ${y + 11} L${x + 5} ${y + 9}`} stroke="#3a1c10" strokeWidth="2" strokeLinecap="round" />
    ) : (
      <path d={`M${x - 5} ${y + 10} L${x + 5} ${y + 10}`} stroke="#3a1c10" strokeWidth="2" strokeLinecap="round" />
    );
  return (
    <g>
      <circle cx={x} cy={y} r="17" fill={skin} />
      <circle cx={x - 6} cy={y - 1} r="2.2" fill="#1b0f0a" />
      <circle cx={x + 6} cy={y - 1} r="2.2" fill="#1b0f0a" />
      <path d={`M${x - 10} ${y - 8 + brow} L${x - 3} ${y - 9}`} stroke="#1b0f0a" strokeWidth="2" strokeLinecap="round" />
      <path d={`M${x + 3} ${y - 9} L${x + 10} ${y - 8 + brow}`} stroke="#1b0f0a" strokeWidth="2" strokeLinecap="round" />
      {mouth}
    </g>
  );
}

/** Detective Meera Rao: mustard coat, red scarf, hair in a bun. */
export function Meera({ mood = 'happy' }: { mood?: Mood }) {
  return (
    <svg className="ad-char" viewBox="0 0 100 170" aria-hidden>
      <polygon points="22,168 30,82 70,82 78,168" fill="#d9a21b" />
      <polygon points="50,82 70,82 78,168 50,168" fill="#b8860b" />
      <polygon points="36,82 64,82 58,100 42,100" fill="#c8312b" />
      <rect x="44" y="64" width="12" height="20" fill="#7a4a2e" />
      <circle cx="50" cy="20" r="12" fill="#1b1410" />
      <path d="M31 46 Q30 22 50 22 Q70 22 69 46 Q60 34 50 35 Q40 34 31 46Z" fill="#1b1410" />
      <Face mood={mood} x={50} y={48} skin="#8a5a3c" />
      {mood === 'think' && <rect x="66" y="80" width="10" height="26" rx="5" fill="#8a5a3c" transform="rotate(-30 71 93)" />}
    </svg>
  );
}

/** Clue: a small round robot whose screen face shows how it feels. */
export function ClueBot({ mood = 'happy' }: { mood?: Mood }) {
  const eyes =
    mood === 'surprised' ? (
      <>
        <circle cx="38" cy="58" r="6" fill="#7ff5e1" />
        <circle cx="62" cy="58" r="6" fill="#7ff5e1" />
      </>
    ) : mood === 'think' ? (
      <>
        <rect x="32" y="56" width="12" height="4" rx="2" fill="#7ff5e1" />
        <circle cx="62" cy="58" r="5" fill="#7ff5e1" />
      </>
    ) : mood === 'serious' ? (
      <>
        <rect x="32" y="56" width="12" height="4" rx="2" fill="#7ff5e1" />
        <rect x="56" y="56" width="12" height="4" rx="2" fill="#7ff5e1" />
      </>
    ) : (
      <>
        <path d="M32 60 Q38 52 44 60" stroke="#7ff5e1" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M56 60 Q62 52 68 60" stroke="#7ff5e1" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </>
    );
  return (
    <svg className="ad-char ad-clue" viewBox="0 0 100 170" aria-hidden>
      <line x1="50" y1="30" x2="50" y2="14" stroke="#9aa6b8" strokeWidth="3" />
      <circle className="ad-clue-light" cx="50" cy="11" r="6" fill="#ffc21a" />
      <rect x="18" y="30" width="64" height="52" rx="18" fill="#e7ecf3" />
      <rect x="25" y="40" width="50" height="34" rx="11" fill="#13233a" />
      {eyes}
      <rect x="28" y="88" width="44" height="46" rx="14" fill="#cfd7e2" />
      <circle cx="50" cy="110" r="8" fill="#8f6bff" />
      <rect x="10" y="94" width="14" height="28" rx="7" fill="#b7c1cf" />
      <rect x="76" y="94" width="14" height="28" rx="7" fill="#b7c1cf" />
      <ellipse cx="50" cy="152" rx="26" ry="10" fill="#9aa6b8" />
    </svg>
  );
}

/** Whoever brought the case. */
export function ClientFigure({ client, mood = 'think' }: { client: Client; mood?: Mood }) {
  const small = client.kind === 'child';
  const hair = client.kind === 'elder' ? '#d7d7d7' : '#22160f';
  return (
    <svg className={`ad-char${small ? ' is-small' : ''}`} viewBox="0 0 100 170" aria-hidden>
      <polygon points="26,168 32,84 68,84 74,168" fill={client.color} />
      <polygon points="50,84 68,84 74,168 50,168" fill="#000" opacity="0.15" />
      <rect x="44" y="66" width="12" height="20" fill="#a86d47" />
      <path d="M32 46 Q31 24 50 24 Q69 24 68 46 Q60 36 50 37 Q40 36 32 46Z" fill={hair} />
      <Face mood={mood} x={50} y={50} skin="#a86d47" />
    </svg>
  );
}

const PLACE_COLORS: Record<Place, [string, string, string]> = {
  office: ['#2a2149', '#3a2d63', '#d9a21b'],
  lab: ['#14324a', '#1c4767', '#7ff5e1'],
  street: ['#3b2a4f', '#523a6b', '#ff8a3d'],
  school: ['#21412e', '#2d5a3f', '#f2e7c9'],
  home: ['#4a2c24', '#633b30', '#ffcf8a'],
  server: ['#0f1a2c', '#18294a', '#57c8ff'],
  market: ['#4a3517', '#664a20', '#ff6a13'],
};

/** A simple backdrop for each place a case happens. */
export function Backdrop({ place }: { place: Place }) {
  const [back, mid, accent] = PLACE_COLORS[place];
  return (
    <svg className="ad-backdrop" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="360" height="200" fill={back} />
      {place === 'office' && (
        <>
          <rect x="30" y="26" width="90" height="70" fill={mid} />
          <line x1="75" y1="26" x2="75" y2="96" stroke={back} strokeWidth="4" />
          <line x1="30" y1="61" x2="120" y2="61" stroke={back} strokeWidth="4" />
          <rect x="230" y="40" width="96" height="60" fill="#f4ead2" />
          <circle cx="252" cy="60" r="4" fill="#c8312b" />
          <circle cx="300" cy="80" r="4" fill="#c8312b" />
          <polyline points="252,60 280,72 300,80" stroke="#c8312b" strokeWidth="1.5" fill="none" />
          <rect x="0" y="150" width="360" height="50" fill={mid} />
          <circle cx="170" cy="30" r="9" fill={accent} />
        </>
      )}
      {place === 'lab' && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={20 + i * 85} y="30" width="60" height="44" rx="4" fill={mid} stroke={accent} strokeOpacity="0.5" />
          ))}
          <polyline points="30,60 45,50 60,56 70,40" stroke={accent} strokeWidth="2" fill="none" />
          <rect x="0" y="150" width="360" height="50" fill={mid} />
        </>
      )}
      {place === 'street' && (
        <>
          <polygon points="0,150 0,40 60,40 60,150" fill={mid} />
          <polygon points="80,150 80,70 150,70 150,150" fill={mid} />
          <polygon points="250,150 250,30 320,30 320,150" fill={mid} />
          {[50, 90, 120].map((y) => (
            <rect key={y} x="262" y={y} width="14" height="12" fill={accent} opacity="0.8" />
          ))}
          <rect x="0" y="150" width="360" height="50" fill="#2a2036" />
          <rect x="0" y="172" width="360" height="4" fill={accent} opacity="0.5" />
        </>
      )}
      {place === 'school' && (
        <>
          <rect x="60" y="24" width="240" height="96" fill={mid} stroke="#7a5230" strokeWidth="6" />
          <text x="80" y="60" fill={accent} fontSize="16" fontFamily="monospace">
            y = mx + c
          </text>
          <text x="200" y="96" fill={accent} fontSize="14" fontFamily="monospace">
            A B C
          </text>
          <rect x="0" y="150" width="360" height="50" fill="#5b3a22" />
        </>
      )}
      {place === 'home' && (
        <>
          <rect x="40" y="30" width="80" height="60" fill={mid} />
          <rect x="48" y="38" width="64" height="44" fill="#9fd3ff" opacity="0.4" />
          <rect x="250" y="70" width="70" height="80" fill={mid} />
          <circle cx="285" cy="60" r="14" fill={accent} opacity="0.7" />
          <rect x="0" y="150" width="360" height="50" fill="#3a2019" />
        </>
      )}
      {place === 'server' && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={14 + i * 70} y="20" width="50" height="130" fill={mid} />
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <circle key={j} className="ad-blink" cx={24 + i * 70} cy={34 + j * 20} r="2.5" fill={accent} style={{ '--i': i + j } as React.CSSProperties} />
              ))}
            </g>
          ))}
          <rect x="0" y="150" width="360" height="50" fill="#0a1220" />
        </>
      )}
      {place === 'market' && (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <polygon points={`${20 + i * 115},70 ${120 + i * 115},70 ${110 + i * 115},40 ${30 + i * 115},40`} fill={i % 2 ? accent : '#f4ead2'} />
              <rect x={28 + i * 115} y="70" width="84" height="70" fill={mid} />
            </g>
          ))}
          <rect x="0" y="150" width="360" height="50" fill="#3a2a12" />
        </>
      )}
    </svg>
  );
}
