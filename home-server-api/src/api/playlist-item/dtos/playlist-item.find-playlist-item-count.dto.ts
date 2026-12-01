import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { Count } from '../../../kysely/types/common.classes';
import { FindManyReqDto } from '../../../common/find-many.dto';

export class PlaylistItemFindPlaylistItemCountReqDto extends FindManyReqDto<'PlaylistItem'> {}

export class PlaylistItemFindPlaylistItemCountResDto extends BaseResDto {
  @ApiProperty({ description: 'Playlist item count.', type: Count })
  data: Count;
}
