import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional } from 'class-validator';
import { FindWhere } from '../kysely/types/common.classes';
import { DB } from '../kysely/types/types';
import { PaginationMeta } from './pagination.dto';

export class FindManyReqDto<T extends keyof DB> {
  @ApiPropertyOptional({ description: 'Where', type: String })
  @IsOptional()
  @Type(() => FindWhere)
  findWhere?: FindWhere<T>;

  @ApiPropertyOptional({ description: 'Page', type: String })
  @IsOptional()
  @Type(() => Number)
  page?: number;

  @ApiPropertyOptional({ description: 'Limit', type: String })
  @IsOptional()
  @Type(() => Number)
  limit?: number;
}

export class FindManyResDto<T> {
  data: T;
  meta?: PaginationMeta;
}
