import { Module } from '@nestjs/common';
import { PlaylistController } from './playlist.controller';
import { PlaylistService } from './playlist.service';
import { KyselyModule } from '../../kysely/kysely.module';
import { LoggerModule } from '../../logger/logger.module';
import { PlaylistItemModule } from '../playlist-item/playlist-item.module';

@Module({
  imports: [KyselyModule, LoggerModule, PlaylistItemModule],
  controllers: [PlaylistController],
  providers: [PlaylistService]
})
export class PlaylistModule {}
