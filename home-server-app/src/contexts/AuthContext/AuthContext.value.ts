import type { Me } from '../../common/authenticate-user';

export interface AuthContextValue {
  isAuthenticated: boolean;
  token: string | null;
  user: Me | null;
  loggedOut: boolean;
  login: (token: string) => void;
  logout: () => void;
}
