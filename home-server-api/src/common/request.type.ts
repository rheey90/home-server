import { UserWithoutPassword } from '../api/user/types/user.types';

export type RequestType<T = void> = {
  body: T;
  user: UserWithoutPassword;
  url: string;
  method: string;
};
