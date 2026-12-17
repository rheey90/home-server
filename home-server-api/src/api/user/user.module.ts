import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { KyselyModule } from '../../kysely/kysely.module';
import { LoggerModule } from '../../logger/logger.module';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    KyselyModule,
    LoggerModule,
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 1 }])
  ],
  providers: [UserService],
  controllers: [UserController],
  exports: [UserService]
})
export class UserModule {}
