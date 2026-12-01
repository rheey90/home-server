import { useContext } from 'react';
import type { AuthContextValue } from './AuthContext.value';
import { AuthContext } from './AuthContext';

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);

  if (ctx === null) {
    throw new Error('useAuth must be used within a AuthProvider.');
  }

  return ctx;
}
