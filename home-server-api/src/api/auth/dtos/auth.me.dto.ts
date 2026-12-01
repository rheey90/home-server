import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { UserWithoutPassword } from '../../user/types/user.types';

export class AuthMeResDto extends BaseResDto {
  @ApiProperty({ description: 'Me', type: UserWithoutPassword })
  data: UserWithoutPassword;
}
