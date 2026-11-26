import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  onLeave: () => void;
}

/**
 * Catches anything that breaks inside a game, including a game file that won't
 * load after an update or on a bad connection, so the player gets a way out
 * instead of a black screen.
 */
/** True when the browser couldn't start 3D graphics, rather than a file failing to load. */
const isGraphicsError = (err: unknown) => /webgl|context/i.test(String((err as Error)?.message ?? err));

export class Recover extends Component<Props, { broken: boolean; graphics: boolean; detail: string }> {
  state = { broken: false, graphics: false, detail: '' };

  static getDerivedStateFromError(err: unknown) {
    return { broken: true, graphics: isGraphicsError(err), detail: String((err as Error)?.message ?? err).slice(0, 160) };
  }

  componentDidCatch(err: unknown) {
    console.error('Game stopped:', err);
  }

  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <div className="wp-loading wp-recover" role="alert">
        {this.state.graphics ? (
          <>
            <h1>3D graphics stopped</h1>
            <p>Your phone&apos;s browser switched off 3D for this page. Close this tab, open the game in a new one, and if it still stops, restart Chrome.</p>
          </>
        ) : (
          <>
            <h1>That didn’t load</h1>
            <p>Check your connection, then try again.</p>
          </>
        )}
        {this.state.detail && <p className="wp-recover-detail">{this.state.detail}</p>}
        <button type="button" className="wp-play" onClick={() => location.reload()}>
          Try again
        </button>
        <button
          type="button"
          className="wp-welcome-later"
          onClick={() => {
            this.setState({ broken: false, graphics: false, detail: '' });
            this.props.onLeave();
          }}
        >
          Back to the games
        </button>
      </div>
    );
  }
}
