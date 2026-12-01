import { createContext } from 'react';
import type { AuthContextValue } from './AuthContext.value';

export const AuthContext = createContext<AuthContextValue | null>(null);
