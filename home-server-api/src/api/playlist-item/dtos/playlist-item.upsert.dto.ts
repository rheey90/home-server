import { ApiProperty } from '@nestjs/swagger';
import { PlaylistItemModel } from '../model/playlist-item.model';
import { BaseResDto } from '../../../common/base.res.dto';
import { PlaylistItemUpsertDto } from '../types/playlist-item.types';

export class PlaylistItemUpsertReqDto {
  @ApiProperty({
    description: 'Upsert playlist items.',
    type: [PlaylistItemUpsertDto]
  })
  dtos: PlaylistItemUpsertDto[];
}

export class PlaylistItemUpsertResDto extends BaseResDto {
  @ApiProperty({
    description: 'Upserted playlist items.',
    type: [PlaylistItemModel]
  })
  data: PlaylistItemModel[];
}
