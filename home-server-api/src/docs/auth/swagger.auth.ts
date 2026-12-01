import {
  AuthLoginReqDto,
  AuthLoginResDto
} from '../../api/auth/dtos/auth.login.dto';
import { AuthMeResDto } from '../../api/auth/dtos/auth.me.dto';
import { SwaggerSuccess } from '../swagger.success';

export class SwaggerAuth {
  static Login = {
    Operation: {
      description: 'Log in.'
    },
    Body: {
      type: AuthLoginReqDto
    },
    CreatedResponse: {
      description: SwaggerSuccess.CreatedResponse.description,
      type: AuthLoginResDto
    },
    Success: 'Logged in.'
  };

  static Me = {
    Operation: {
      description: 'Validate me.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AuthMeResDto
    },
    Success: 'Validated me.'
  };
}
