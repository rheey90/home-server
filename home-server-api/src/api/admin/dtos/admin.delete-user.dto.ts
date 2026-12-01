import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { UserWithoutPassword } from '../../user/types/user.types';

export class AdminDeleteUserResDto extends BaseResDto {
  @ApiProperty({ description: 'Deleted user.', type: UserWithoutPassword })
  data: UserWithoutPassword;
}
