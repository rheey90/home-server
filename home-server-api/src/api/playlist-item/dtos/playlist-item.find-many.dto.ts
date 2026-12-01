import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { PlaylistItemWithSong } from '../types/playlist-item.types';

export class PlaylistItemFindManyResDto extends BaseResDto {
  @ApiProperty({ description: 'Playlist items.', type: [PlaylistItemWithSong] })
  data: PlaylistItemWithSong[];
}
