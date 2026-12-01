import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { SongModel } from '../../song/model/song.model';
import { PaginationMeta } from '../../../common/pagination.dto';
import { FindManyReqDto } from '../../../common/find-many.dto';

export class AdminFindManySongsReqDto extends FindManyReqDto<'Song'> {}

export class AdminFindManySongsResDto extends BaseResDto {
  @ApiProperty({ description: 'Songs', type: [SongModel] })
  data: SongModel[];

  @ApiProperty({ description: 'Pagination meta', type: PaginationMeta })
  meta: PaginationMeta;
}
