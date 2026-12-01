import { Controller, Get } from '@nestjs/common';
import {
  HealthCheckService,
  DiskHealthIndicator,
  HealthCheck
} from '@nestjs/terminus';
import { KyselyHealthIndicator } from './kysely.health';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerBase } from '../../docs/swagger.base';
import { SwaggerHealth } from '../../docs/health/swagger.health';
import { SwaggerException } from '../../docs/swagger.exception';

@ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly kyselyHealth: KyselyHealthIndicator,
    private readonly disk: DiskHealthIndicator
  ) {}

  @ApiOperation(SwaggerHealth.Check.Operation)
  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () => this.kyselyHealth.isHealth('database'),
      () =>
        this.disk.checkStorage('disk', {
          path: '/',
          thresholdPercent: 0.9
        })
    ]);
  }
}
