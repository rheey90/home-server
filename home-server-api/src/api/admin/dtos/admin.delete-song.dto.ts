import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { SongModel } from '../../song/model/song.model';

export class AdminDeleteSongResDto extends BaseResDto {
  @ApiProperty({ description: 'Deleted song.', type: SongModel })
  data: SongModel;
}
