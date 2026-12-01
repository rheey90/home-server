import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from './logger/logger.module';
import { KyselyModule } from './kysely/kysely.module';
import { UserModule } from './api/user/user.module';
import { AuthModule } from './api/auth/auth.module';
import { AdminModule } from './api/admin/admin.module';
import { SongModule } from './api/song/song.module';
import { UploadModule } from './api/upload/upload.module';
import { FileModule } from './api/file/file.module';
import { StreamModule } from './api/stream/stream.module';
import { PlaylistModule } from './api/playlist/playlist.module';
import { PlaylistItemModule } from './api/playlist-item/playlist-item.module';
import { HealthModule } from './api/health/health.module';
import { ClsModule } from 'nestjs-cls';
import AppConfig from './app.config';
import { randomUUID } from 'node:crypto';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AllExceptionFilter } from './filters/all-exception.filter';
import { HttpExceptionFilter } from './filters/http-exception.filter';
import { UnauthorizedExceptionFilter } from './filters/unauthorized-exception.filter';
import { DatabaseExceptionFilter } from './filters/database-exception.fliter';
import { HttpLoggingInterceptor } from './interceptors/http-logging.interceptor';

const ENV = process.env.NODE_ENV;
console.log(`env: ${ENV}`);

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [AppConfig],
      envFilePath: [`.env.${ENV}`]
    }),
    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
        generateId: true,
        idGenerator: (req) => req.headers['x-request-id'] ?? randomUUID(),
        setup: (cls, req) => {
          cls.set('method', req.method);
          // cls.set('path', req.originalUrl.split('?')[0]);
          cls.set('path', req.path);
        }
      }
    }),
    LoggerModule,
    KyselyModule,
    UserModule,
    AuthModule,
    AdminModule,
    SongModule,
    UploadModule,
    FileModule,
    StreamModule,
    PlaylistModule,
    PlaylistItemModule,
    HealthModule
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_FILTER, useClass: AllExceptionFilter },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_FILTER, useClass: UnauthorizedExceptionFilter },
    { provide: APP_FILTER, useClass: DatabaseExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: HttpLoggingInterceptor }
  ]
})
export class AppModule {}
