import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional } from 'class-validator';
import { Count, FindWhere } from '../../../kysely/types/common.classes';
import { BaseResDto } from '../../../common/base.res.dto';

export class AdminFindSongCountReqDto {
  @ApiPropertyOptional({ description: 'Song where', type: String })
  @IsOptional()
  @Type(() => FindWhere)
  findWhere?: FindWhere<'Song'>;
}

export class AdminFindSongCountResDto extends BaseResDto {
  @ApiProperty({ description: 'Song count', type: Count })
  data: Count;
}
