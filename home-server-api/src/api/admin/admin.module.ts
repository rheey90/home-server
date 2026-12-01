import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { UserModule } from '../user/user.module';
import { LoggerModule } from '../../logger/logger.module';
import { SongModule } from '../song/song.module';
import { FileModule } from '../file/file.module';

@Module({
  imports: [UserModule, SongModule, FileModule, LoggerModule],
  providers: [AdminService],
  controllers: [AdminController]
})
export class AdminModule {}
