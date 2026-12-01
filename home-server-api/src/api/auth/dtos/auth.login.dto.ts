import { ApiProperty, PickType } from '@nestjs/swagger';
import { UserModel } from '../../user/model/user.model';
import { IsString } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';
import { BaseResDto } from '../../../common/base.res.dto';

export class AuthLoginReqDto extends PickType(UserModel, [
  'username'
] as const) {
  @ApiProperty({ description: 'Password', type: String })
  @IsString({ message: ValidatorHelper.createIsStringErrorMessage('Password') })
  password: string;
}

export class AuthLoginResDto extends BaseResDto {
  @ApiProperty({ description: 'JWT', type: String })
  access_token: string;
}
