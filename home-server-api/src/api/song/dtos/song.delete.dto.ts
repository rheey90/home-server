import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { SongModel } from '../model/song.model';

export class SongDeleteResDto extends BaseResDto {
  @ApiProperty({ description: 'Deleted song.', type: SongModel })
  data: SongModel;
}
