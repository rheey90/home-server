import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import { DB } from './types/types';

const kyselyProvider = {
  provide: 'KYSELY',
  useFactory: (configService: ConfigService) => {
    return new Kysely<DB>({
      dialect: new PostgresDialect({
        pool: new Pool({
          connectionString: configService.get<string>('database.url')
        })
      }),
      log: ['query', 'error']
    });
  },
  inject: [ConfigService]
};

@Module({
  providers: [kyselyProvider],
  exports: [kyselyProvider]
})
export class KyselyModule {}
