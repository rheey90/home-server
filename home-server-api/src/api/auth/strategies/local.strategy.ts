import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';
import { UserWithoutPassword } from '../../user/types/user.types';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly authService: AuthService,
    private readonly clsService: ClsService
  ) {
    super();
  }

  async validate(
    username: string,
    password: string
  ): Promise<UserWithoutPassword> {
    const user = await this.authService.validateUser(username, password);

    if (!user) {
      throw new UnauthorizedException({
        message: 'Username or password does not match.'
      });
    }

    this.clsService.set('userId', user.id);

    return user;
  }
}
