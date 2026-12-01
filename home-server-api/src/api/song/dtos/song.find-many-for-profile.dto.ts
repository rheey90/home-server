import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { SongModel } from '../model/song.model';
import { PaginationMeta } from '../../../common/pagination.dto';
import { FindManyReqDto } from '../../../common/find-many.dto';

export class SongFindManyForProfileReqDto extends FindManyReqDto<'Song'> {}

export class SongFindManyForProfileResDto extends BaseResDto {
  @ApiProperty({ description: 'Songs', type: [SongModel] })
  data: SongModel[];

  @ApiProperty({ description: 'Pagination meta', type: PaginationMeta })
  meta: PaginationMeta;
}
