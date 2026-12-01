import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID
} from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';

export class SongModel {
  @ApiProperty({ description: 'ID', type: String })
  @IsUUID('all', { message: ValidatorHelper.createIsUUIDErrorMessage('ID') })
  @IsNotEmpty({ message: ValidatorHelper.createIsNotEmptyErrorMessage('ID') })
  id: string;

  @ApiProperty({ description: 'Title', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Title')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Title')
  })
  title: string;

  @ApiProperty({ description: 'Artist', type: String })
  @IsString({ message: ValidatorHelper.createIsStringErrorMessage('Artist') })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Artist')
  })
  artist: string;

  @ApiProperty({ description: 'Album', type: String })
  @IsString({ message: ValidatorHelper.createIsStringErrorMessage('Album') })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Album')
  })
  album: string;

  @ApiProperty({ description: 'Song duration', type: Number })
  @IsNumber(
    {
      allowInfinity: false,
      allowNaN: false
    },
    { message: ValidatorHelper.createIsNumberErrorMessage('Song duration') }
  )
  duration: number;

  @ApiProperty({ description: 'Directory', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Directory')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Directory')
  })
  directory: string;

  @ApiProperty({ description: 'Uploaded by', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Uploaded by')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsStringErrorMessage('Uploaded by')
  })
  uploadedBy: string;

  @ApiProperty({ description: 'Created at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Created at') })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Updated at') })
  updatedAt: Date;
}
