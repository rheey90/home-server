import { useContext } from 'react';
import { PlayerContext } from './PlayerContext';
import type { PlayerContextValue } from './PlayerContext.value';

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);

  if (ctx === null) {
    throw new Error('usePlayer must be used within a PlayerProvider.');
  }

  return ctx;
}
