import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';
import { BaseResDto } from '../../../common/base.res.dto';
import { PaginationMeta } from '../../../common/pagination.dto';
import { Type } from 'class-transformer';
import { SongWithSignedUrl } from '../model/song-with-signed-url.model';

export class SongSearchReqDto {
  @ApiProperty({ description: 'Song query', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Song query')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Song query')
  })
  queryString: string;

  @ApiPropertyOptional({ description: 'Page', type: String })
  @IsOptional()
  @Type(() => Number)
  page?: number;

  @ApiPropertyOptional({ description: 'Limit', type: String })
  @IsOptional()
  @Type(() => Number)
  limit?: number;
}

export class SongSearchResDto extends BaseResDto {
  @ApiProperty({ description: 'Songs', type: [SongWithSignedUrl] })
  data: SongWithSignedUrl[];

  @ApiProperty({ description: 'Pagination meta', type: PaginationMeta })
  meta: PaginationMeta;
}
