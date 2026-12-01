import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class IsActiveGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    const isActive = this.reflector.getAllAndOverride<string[]>('isActive', [
      context.getHandler(),
      context.getClass()
    ]);

    if (!isActive) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (isActive.includes('should') && !user.isActive) {
      throw new ForbiddenException({
        message: 'Your account is not activated yet. Contact the admin.'
      });
    }

    return true;
  }
}
