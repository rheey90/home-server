import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { TerminusModule } from '@nestjs/terminus';
import { KyselyModule } from '../../kysely/kysely.module';
import { KyselyHealthIndicator } from './kysely.health';

@Module({
  imports: [TerminusModule, KyselyModule],
  controllers: [HealthController],
  providers: [KyselyHealthIndicator]
})
export class HealthModule {}
