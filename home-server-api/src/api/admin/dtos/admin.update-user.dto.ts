import { ApiProperty, PickType } from '@nestjs/swagger';
import { UserModel } from '../../user/model/user.model';
import { BaseResDto } from '../../../common/base.res.dto';
import { UserWithoutPassword } from '../../user/types/user.types';

export class AdminUpdateUserReqDto extends PickType(UserModel, [
  'isActive',
  'role'
] as const) {}

export class AdminUpdateUserResDto extends BaseResDto {
  @ApiProperty({ description: 'Updated user.', type: UserWithoutPassword })
  data: UserWithoutPassword;
}
