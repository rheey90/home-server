import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';
import { SongModel } from './song.model';

export class SongWithSignedUrl extends SongModel {
  @ApiProperty({ description: 'Signed url', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Signed url')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Signed url')
  })
  signedUrl: string;
}
