import { ApiProperty, PartialType, PickType } from '@nestjs/swagger';
import { PlaylistModel } from '../model/playlist.model';
import { BaseResDto } from '../../../common/base.res.dto';

export class PlaylistUpdateReqDto extends PartialType(
  PickType(PlaylistModel, ['title', 'description'] as const)
) {}

export class PlaylistUpdateResDto extends BaseResDto {
  @ApiProperty({ description: 'Updated playlist.', type: PlaylistModel })
  data: PlaylistModel;
}
