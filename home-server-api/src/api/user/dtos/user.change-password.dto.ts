import { IsNotEmpty, IsString, IsStrongPassword } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';
import { ApiProperty } from '@nestjs/swagger';

export class UserChangePasswordReqDto {
  @ApiProperty({ description: 'Current password', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Current password')
  })
  currentPassword: string;

  @ApiProperty({ description: 'New password', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('New password')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('New password')
  })
  @IsStrongPassword(
    {
      minLength: 6,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1
    },
    { message: ValidatorHelper.createIsStrongPasswordErrorMessage() }
  )
  newPassword: string;
}
