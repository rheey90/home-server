import { ApiProperty, IntersectionType, PickType } from '@nestjs/swagger';
import { PlaylistItemModel } from '../model/playlist-item.model';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';
import { SongModel } from '../../song/model/song.model';

export class PlaylistItemWithSong extends IntersectionType(
  PlaylistItemModel,
  PickType(SongModel, [
    'artist',
    'album',
    'title',
    'duration',
    'directory'
  ] as const)
) {
  @ApiProperty({ description: 'Signed url', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Signed url')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Signed url')
  })
  signedUrl: string;
}

export class PlaylistItemUpsertDto extends PickType(PlaylistItemModel, [
  'playlistId',
  'songId',
  'position'
] as const) {}

export class PlaylistItemsToBeDeleted {
  @ApiProperty({ description: 'IDs', type: String })
  @IsUUID('all', {
    message: ValidatorHelper.createIsUUIDErrorMessage('IDs'),
    each: true
  })
  id: string;
}
