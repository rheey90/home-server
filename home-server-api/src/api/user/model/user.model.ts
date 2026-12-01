import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDate,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
  IsUUID
} from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';
import { Role } from '../../../kysely/types/types';

export class UserModel {
  @ApiProperty({ description: 'ID', type: String })
  @IsUUID('all', { message: ValidatorHelper.createIsUUIDErrorMessage('ID') })
  @IsNotEmpty({ message: ValidatorHelper.createIsNotEmptyErrorMessage('ID') })
  id: string;

  @ApiProperty({ description: 'Username', type: String })
  @IsString({ message: ValidatorHelper.createIsStringErrorMessage('Username') })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Username')
  })
  username: string;

  @ApiProperty({ description: 'Password', type: String })
  @IsString({ message: ValidatorHelper.createIsStringErrorMessage('Password') })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Password')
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
  password: string;

  @ApiProperty({ description: 'Is active', type: Boolean, default: false })
  @IsBoolean({
    message: ValidatorHelper.createIsBooleanErrorMessage('Is active')
  })
  isActive: boolean;

  @ApiProperty({ description: 'Stream id', type: String })
  @IsUUID('all', {
    message: ValidatorHelper.createIsUUIDErrorMessage('Stream id')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Stream id')
  })
  streamId: string;

  @ApiProperty({
    description: 'Role',
    type: String,
    enum: Role,
    default: 'USER'
  })
  @IsString({ message: ValidatorHelper.createIsStringErrorMessage('Role') })
  @IsNotEmpty({ message: ValidatorHelper.createIsStringErrorMessage('Role') })
  role: Role;

  @ApiProperty({ description: 'Created at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Created at') })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Updated at') })
  updatedAt: Date;
}
