import { UserChangePasswordReqDto } from '../../api/user/dtos/user.change-password.dto';
import {
  UserCreateReqDto,
  UserCreateResDto
} from '../../api/user/dtos/user.create.dto';
import { UserFindRolesResDto } from '../../api/user/dtos/user.find-roles.dto';
import { BaseResDto } from '../../common/base.res.dto';
import { SwaggerSuccess } from '../swagger.success';

export class SwaggerUser {
  static Create = {
    Operation: {
      description: 'Create user data.'
    },
    Body: {
      type: UserCreateReqDto
    },
    CreatedResponse: {
      description: SwaggerSuccess.CreatedResponse.description,
      type: UserCreateResDto
    },
    Success: 'Created user data.'
  };

  static ChangePassword = {
    Operation: {
      description: 'Change password.'
    },
    Body: {
      type: UserChangePasswordReqDto
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: BaseResDto
    },
    Success: 'Changed password.'
  };

  static FindRoles = {
    Operation: {
      description: 'Find roles.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: UserFindRolesResDto
    },
    Success: 'Found roles.'
  };
}
