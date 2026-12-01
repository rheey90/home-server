import { AuthLoginReqDto } from '../api/auth/dtos/auth.login.dto';
import { RequestType } from '../common/request.type';

export class LoggerHelper {
  static createLogTrace(
    req: RequestType | RequestType<AuthLoginReqDto>,
    username?: string
  ): string {
    return `user: ${req.user ? req.user.username : username}, route: ${req.url}, method: ${req.method}`;
  }
}
