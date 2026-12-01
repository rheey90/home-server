import { ApiProperty, PickType } from '@nestjs/swagger';
import { UserModel } from '../model/user.model';
import { BaseResDto } from '../../../common/base.res.dto';
import { UserWithoutPassword } from '../types/user.types';

export class UserCreateReqDto extends PickType(UserModel, [
  'username',
  'password'
] as const) {}

export class UserCreateResDto extends BaseResDto {
  @ApiProperty({ description: 'Created user data.', type: UserWithoutPassword })
  data: UserWithoutPassword;
}
