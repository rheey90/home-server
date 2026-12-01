import { Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { UserWithoutPassword } from '../user/types/user.types';
import { PasswordHelper } from '../../helpers/password.helper';
import { JwtService } from '@nestjs/jwt';
import { SelectExpression } from 'kysely';
import { DB } from '../../kysely/types/types';

@Injectable()
export class AuthService {
  private readonly columnsToBeSelected: SelectExpression<DB, 'User'>[] = [
    'id',
    'username',
    'streamId',
    'isActive',
    'role',
    'createdAt',
    'updatedAt'
  ];
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService
  ) {}

  async validateUser(
    username: string,
    password: string
  ): Promise<UserWithoutPassword | null> {
    const user = await this.userService.findUnique(
      {
        criteria: 'username',
        matchCondition: '=',
        criteriaValue: username
      },
      true
    );

    if (user && user.password) {
      const passwordMatch = await PasswordHelper.comparePasswords(
        password,
        user.password
      );

      if (passwordMatch) {
        delete user.password;

        return user;
      }
    }

    return null;
  }

  async login(user: UserWithoutPassword): Promise<string> {
    const payload = {
      username: user.username,
      sub: user.id,
      role: user.role,
      streamId: user.streamId
    };

    return this.jwtService.sign(payload);
  }

  async me(username: string): Promise<UserWithoutPassword> {
    const output = await this.userService.findUnique(
      {
        criteria: 'username',
        matchCondition: '=',
        criteriaValue: username
      },
      false
    );

    delete output.password;

    return output;
  }
}
