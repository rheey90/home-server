import { ApiProperty } from '@nestjs/swagger';
import { SongModel } from '../../song/model/song.model';

export class UploadedFile extends SongModel {
  @ApiProperty({ description: 'File name', type: String })
  fileName: string;
}
