import { Fetch } from './fetch';

export interface Me {
  id: string;
  username: string;
  isActive: boolean;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

interface AuthMeResDto {
  message: string;
  data: Me;
}

async function authenticateUser(): Promise<Me> {
  const token = localStorage.getItem('home-server-token');

  if (!token) {
    throw new Error('Unauthorized.');
  }

  return await Fetch.get<AuthMeResDto>('auth/me', true);
}

export default authenticateUser;
