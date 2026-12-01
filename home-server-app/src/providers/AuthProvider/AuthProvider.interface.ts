import type { ReactNode } from 'react';
import type { Me } from '../../common/resolve-auth-state';

export interface AuthProviderProps {
  children: ReactNode;
  initialToken: string | null;
  initialUser: Me | null;
}
