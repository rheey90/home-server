import { Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local.guard';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerAuth } from '../../docs/auth/swagger.auth';
import { RequestType } from '../../common/request.type';
import { AuthLoginReqDto } from './dtos/auth.login.dto';
import { JwtAuthGuard } from './guards/jwt.guard';
import { AuthMeResDto } from './dtos/auth.me.dto';
import { SwaggerBase } from '../../docs/swagger.base';
import { IsActiveGuard } from './guards/is-active.guard';
import { IsActive } from './decorators/is-active.decorator';
import { CONTEXTS } from '../../logger/contexts';
import { LoggerService } from '../../logger/logger.service';
import { SwaggerException } from '../../docs/swagger.exception';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';

@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('auth')
export class AuthController {
  private readonly context: string = CONTEXTS.AUTH;
  constructor(
    private readonly authService: AuthService,
    private readonly loggerService: LoggerService
  ) {}

  @UseGuards(LocalAuthGuard, IsActiveGuard, ThrottlerGuard)
  @IsActive('should')
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @ApiOperation(SwaggerAuth.Login.Operation)
  @ApiBody(SwaggerAuth.Login.Body)
  @ApiCreatedResponse(SwaggerAuth.Login.CreatedResponse)
  @ApiBadRequestResponse(SwaggerException.BadRequest)
  @ApiForbiddenResponse(SwaggerException.Forbidden)
  @Post('login')
  async login(@Request() req: RequestType<AuthLoginReqDto>) {
    const access_token = await this.authService.login(req.user);

    const message = SwaggerAuth.Login.Success;

    this.loggerService.log(message, this.context, {
      event: 'auth.login.success',
      username: req.user.username
    });

    return {
      message,
      access_token
    };
  }

  @UseGuards(JwtAuthGuard)
  @ApiOperation(SwaggerAuth.Me.Operation)
  @ApiOkResponse(SwaggerAuth.Me.OkResponse)
  @ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
  @Get('me')
  async me(@Request() req: RequestType): Promise<AuthMeResDto> {
    const username = req.user.username;

    const data = await this.authService.me(username);

    const message = SwaggerAuth.Me.Success;

    this.loggerService.log(message, this.context, {
      event: 'auth.me.success',
      username
    });

    return {
      message,
      data
    };
  }
}
