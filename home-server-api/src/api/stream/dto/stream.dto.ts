import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';

export class StreamReqDto {
  @ApiProperty({ description: 'Stream Id', type: String })
  @IsUUID('all', {
    message: ValidatorHelper.createIsUUIDErrorMessage('Stream Id')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Stream Id')
  })
  streamId: string;

  @ApiProperty({ description: 'Expiration' })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Expiration')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Expiration')
  })
  exp: string;

  @ApiProperty({ description: 'Signature' })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Signature')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Signature')
  })
  sig: string;
}
