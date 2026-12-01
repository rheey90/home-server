import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { SongModel } from '../../song/model/song.model';
import { SuccessFail } from '../../../common/success-fail.type';
import { FileUploadError } from '../../file/types/file.type';
import { UploadedFile } from '../types/upload.types';

export class UploadCreateReqDto {
  @ApiProperty({
    description: 'Music files',
    type: 'array',
    items: { type: 'string', format: 'binary' }
  })
  files: any[];
}

export class UploadCreateResDto extends BaseResDto {
  @ApiProperty({ description: 'Uploaded music files.' })
  data: SuccessFail<UploadedFile, FileUploadError>;
}
