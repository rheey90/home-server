import { OmitType } from '@nestjs/swagger';
import { UserModel } from '../model/user.model';

export class UserWithoutPassword extends OmitType(UserModel, [
  'password'
] as const) {}
