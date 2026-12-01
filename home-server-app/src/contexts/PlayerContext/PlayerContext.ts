import { createContext } from 'react';
import type { PlayerContextValue } from './PlayerContext.value';

export const PlayerContext = createContext<PlayerContextValue | null>(null);
