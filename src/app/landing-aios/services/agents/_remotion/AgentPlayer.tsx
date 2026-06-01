'use client';

/**
 * Wrapper around Remotion's <Player> for the agents hero.
 * Auto-plays muted on loop, no UI chrome, sized to its container.
 * Calls play() explicitly on mount because some browsers block
 * the Player's built-in autoPlay until a user gesture.
 */

import { useEffect, useRef } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { AgentComposition, FPS, DURATION } from './AgentComposition';

export function AgentPlayer() {
  const ref = useRef<PlayerRef>(null);

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const tryPlay = () => {
      try { p.play(); } catch { /* ignore */ }
    };
    tryPlay();
    const id = setTimeout(tryPlay, 200);
    return () => clearTimeout(id);
  }, []);

  return (
    <div style={{ width: '100%', aspectRatio: '1 / 1', borderRadius: 20, overflow: 'hidden', position: 'relative' }}>
      <Player
        ref={ref}
        component={AgentComposition}
        compositionWidth={656}
        compositionHeight={656}
        fps={FPS}
        durationInFrames={DURATION}
        autoPlay
        loop
        controls={false}
        clickToPlay={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
