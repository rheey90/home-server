import { Module } from '@nestjs/common';
import { UploadController } from './upload.controller';
import { SongModule } from '../song/song.module';
import { FileModule } from '../file/file.module';
import { LoggerModule } from '../../logger/logger.module';

@Module({
  imports: [LoggerModule, SongModule, FileModule],
  controllers: [UploadController]
})
export class UploadModule {}
