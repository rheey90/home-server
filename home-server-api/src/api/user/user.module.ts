import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { KyselyModule } from '../../kysely/kysely.module';
import { LoggerModule } from '../../logger/logger.module';

@Module({
  imports: [KyselyModule, LoggerModule],
  providers: [UserService],
  controllers: [UserController],
  exports: [UserService]
})
export class UserModule {}
