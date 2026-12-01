import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PlaylistModel } from '../model/playlist.model';
import { BaseResDto } from '../../../common/base.res.dto';
import { IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationMeta } from '../../../common/pagination.dto';

export class PlaylistFindManyReqDto {
  @ApiPropertyOptional({ description: 'Page', type: String })
  @IsOptional()
  @Type(() => Number)
  page?: number;

  @ApiPropertyOptional({ description: 'Limit', type: String })
  @IsOptional()
  @Type(() => Number)
  limit?: number;
}

export class PlaylistFindManyResDto extends BaseResDto {
  @ApiProperty({ description: 'Playlists', type: [PlaylistModel] })
  data: PlaylistModel[];

  @ApiProperty({ description: 'Pagination meta', type: PaginationMeta })
  meta: PaginationMeta;
}
