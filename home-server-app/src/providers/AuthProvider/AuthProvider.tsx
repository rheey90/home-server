import { useState } from 'react';
import type { AuthProviderProps } from './AuthProvider.interface';
import type { BackendError } from '../../interfaces/error.interface';
import notify from '../../common/toast-notify';
import type { AuthContextValue } from '../../contexts/AuthContext/AuthContext.value';
import { AuthContext } from '../../contexts/AuthContext/AuthContext';
import type { AuthMeResDto, Me } from '../../common/resolve-auth-state';
import { Fetch } from '../../common/fetch';
import { queryClient } from '../../common/query-client';

export function AuthProvider({
  children,
  initialToken,
  initialUser
}: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(initialToken);
  const [user, setUser] = useState<Me | null>(initialUser);
  const [loggedOut, setLoggedOut] = useState<boolean>(false);

  async function login(token: string): Promise<void> {
    try {
      localStorage.setItem('home-server-token', token);
      setToken(token);

      const me = await Fetch.get<AuthMeResDto>('auth/me', true);
      setUser(me.data);

      setLoggedOut(false);
    } catch (error) {
      const err = error as BackendError | Error;

      notify(err.message ? err.message : 'Unknown error');
    }
  }

  function logout(): void {
    localStorage.removeItem('home-server-token');

    setToken(null);
    setUser(null);
    setLoggedOut(true);

    queryClient.clear();
  }

  const value: AuthContextValue = {
    isAuthenticated: !!token,
    token,
    user,
    loggedOut,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
