import { Module } from '@nestjs/common';
import { StreamController } from './stream.controller';
import { SongModule } from '../song/song.module';
import { LoggerModule } from '../../logger/logger.module';

@Module({
  imports: [SongModule, LoggerModule],
  controllers: [StreamController]
})
export class StreamModule {}
