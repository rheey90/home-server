import type { BackendError } from '../interfaces/error.interface';
import { Fetch } from './fetch';
import notify from './toast-notify';

export interface Me {
  id: string;
  username: string;
  isActive: boolean;
  role: string;
  streamId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthMeResDto {
  message: string;
  data: Me;
}

interface ResolveAuthState {
  token: string | null;
  user: Me | null;
}

async function resolveAuthState(): Promise<ResolveAuthState> {
  const token = localStorage.getItem('home-server-token');

  if (!token) {
    return {
      token: null,
      user: null
    };
  }

  try {
    const data = await Fetch.get<AuthMeResDto>('auth/me', true);

    const user = data.data;

    return {
      token,
      user
    };
  } catch (error) {
    const err = error as BackendError | Error;

    notify(err.message ? err.message : 'Unknown error');

    return { token: null, user: null };
  }
}

export default resolveAuthState;
