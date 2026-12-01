import { Module } from '@nestjs/common';
import { SongService } from './song.service';
import { SongController } from './song.controller';
import { KyselyModule } from '../../kysely/kysely.module';
import { LoggerModule } from '../../logger/logger.module';
import { FileModule } from '../file/file.module';

@Module({
  imports: [KyselyModule, FileModule, LoggerModule],
  providers: [SongService],
  controllers: [SongController],
  exports: [SongService]
})
export class SongModule {}
