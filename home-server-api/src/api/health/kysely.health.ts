import { Inject, Injectable } from '@nestjs/common';
import { HealthIndicatorService } from '@nestjs/terminus';
import { Kysely, sql } from 'kysely';
import { DB } from '../../kysely/types/types';

@Injectable()
export class KyselyHealthIndicator {
  constructor(
    @Inject('KYSELY') private readonly db: Kysely<DB>,
    private readonly healthIndicatorService: HealthIndicatorService
  ) {}

  isHealth(key: string) {
    return this.healthIndicatorService
      .check(key)
      .attempt(async () => {
        await sql`SELECT 1`.execute(this.db);
        return {};
      })
      .withTimeout(1000);
  }
}
