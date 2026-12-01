import { ApiProperty, PickType } from '@nestjs/swagger';
import { PlaylistModel } from '../model/playlist.model';
import { BaseResDto } from '../../../common/base.res.dto';

export class PlaylistCreateReqDto extends PickType(PlaylistModel, [
  'title',
  'description'
] as const) {}

export class PlaylistCreateResDto extends BaseResDto {
  @ApiProperty({ description: 'Created playlist.', type: PlaylistModel })
  data: PlaylistModel;
}
