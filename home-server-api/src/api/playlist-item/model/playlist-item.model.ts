import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNotEmpty, IsNumber, IsUUID } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';

export class PlaylistItemModel {
  @ApiProperty({ description: 'ID', type: String })
  @IsUUID('all', { message: ValidatorHelper.createIsUUIDErrorMessage('ID') })
  @IsNotEmpty({ message: ValidatorHelper.createIsNotEmptyErrorMessage('ID') })
  id: string;

  @ApiProperty({ description: 'Playlist ID', type: String })
  @IsUUID('all', {
    message: ValidatorHelper.createIsUUIDErrorMessage('Playlist ID')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Playlist ID')
  })
  playlistId: string;

  @ApiProperty({ description: 'Song ID', type: String })
  @IsUUID('all', {
    message: ValidatorHelper.createIsUUIDErrorMessage('Song ID')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Song ID')
  })
  songId: string;

  @ApiProperty({ description: 'Position', type: Number })
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: ValidatorHelper.createIsNumberErrorMessage('Position') }
  )
  position: number;

  @ApiProperty({ description: 'Created at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Created at') })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Updated at') })
  updatedAt: Date;
}
