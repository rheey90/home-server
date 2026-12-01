import { Module } from '@nestjs/common';
import { PlaylistItemService } from './playlist-item.service';
import { PlaylistItemController } from './playlist-item.controller';
import { LoggerModule } from '../../logger/logger.module';
import { KyselyModule } from '../../kysely/kysely.module';

@Module({
  imports: [KyselyModule, LoggerModule],
  providers: [PlaylistItemService],
  controllers: [PlaylistItemController],
  exports: [PlaylistItemService]
})
export class PlaylistItemModule {}
