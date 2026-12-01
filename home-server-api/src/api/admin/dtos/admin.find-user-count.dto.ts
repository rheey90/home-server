import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Count, FindWhere } from '../../../kysely/types/common.classes';
import { IsOptional } from 'class-validator';
import { BaseResDto } from '../../../common/base.res.dto';
import { Type } from 'class-transformer';

export class AdminFindUserCountReqDto {
  @ApiPropertyOptional({ description: 'User where', type: String })
  @IsOptional()
  @Type(() => FindWhere)
  findWhere?: FindWhere<'User'>;
}

export class AdminFindUserCountResDto extends BaseResDto {
  @ApiProperty({ description: 'User count', type: Count })
  data: Count;
}
