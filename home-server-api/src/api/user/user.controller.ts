import {
  Body,
  Controller,
  Get,
  NotAcceptableException,
  NotFoundException,
  Patch,
  Post,
  Request,
  UseGuards
} from '@nestjs/common';
import { UserService } from './user.service';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotAcceptableResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerUser } from '../../docs/user/swagger.user';
import { UserCreateReqDto, UserCreateResDto } from './dtos/user.create.dto';
import { ConfigService } from '@nestjs/config';
import { PasswordHelper } from '../../helpers/password.helper';
import { InsertObject } from 'kysely';
import { DB } from '../../kysely/types/types';
import { LoggerService } from '../../logger/logger.service';
import { RequestType } from '../../common/request.type';
import { CONTEXTS } from '../../logger/contexts';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { UserChangePasswordReqDto } from './dtos/user.change-password.dto';
import { BaseResDto } from '../../common/base.res.dto';
import { SwaggerBase } from '../../docs/swagger.base';
import { UserFindRolesResDto } from './dtos/user.find-roles.dto';
import { SwaggerException } from '../../docs/swagger.exception';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';

@ApiBadRequestResponse(SwaggerException.BadRequest)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('user')
export class UserController {
  private readonly context: string = CONTEXTS.USER;
  private readonly passwordSalt: number;
  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UserService,
    private readonly loggerService: LoggerService
  ) {
    this.passwordSalt = parseInt(
      this.configService.get<string>('password.salt')
    );
  }

  @UseGuards(ThrottlerGuard)
  @ApiOperation(SwaggerUser.Create.Operation)
  @ApiBody(SwaggerUser.Create.Body)
  @ApiCreatedResponse(SwaggerUser.Create.CreatedResponse)
  @Throttle({ default: { limit: 1, ttl: 60000 } })
  @Post()
  async create(@Body() dto: UserCreateReqDto): Promise<UserCreateResDto> {
    const { username, password } = dto;

    const encryptedPassword = await PasswordHelper.encryptPassword(
      password,
      this.passwordSalt
    );

    const dataToBeInserted = {
      username,
      password: encryptedPassword
    } as InsertObject<DB, 'User'>;

    const data = await this.userService.create(dataToBeInserted);

    const message = SwaggerUser.Create.Success;

    this.loggerService.log(message, this.context, {
      event: 'user.create.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerUser.FindRoles.Operation)
  @ApiOkResponse(SwaggerUser.FindRoles.OkResponse)
  @Get('roles')
  async findRoles(@Request() req: RequestType): Promise<UserFindRolesResDto> {
    const username = req.user.username;

    const data = await this.userService.findRoles();

    const message = SwaggerUser.FindRoles.Success;

    this.loggerService.log(message, this.context, {
      event: 'user.find-roles.success',
      username
    });

    return {
      message,
      data
    };
  }

  @UseGuards(JwtAuthGuard)
  @ApiOperation(SwaggerUser.ChangePassword.Operation)
  @ApiBody(SwaggerUser.ChangePassword.Body)
  @ApiOkResponse(SwaggerUser.ChangePassword.OkResponse)
  @ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
  @ApiUnauthorizedResponse(SwaggerException.Unauthorized)
  @ApiNotAcceptableResponse(SwaggerException.NotAcceptable)
  @Patch('change-password')
  async changePassword(
    @Request() req: RequestType,
    @Body() dto: UserChangePasswordReqDto
  ): Promise<BaseResDto> {
    const username = req.user.username;

    const { currentPassword, newPassword } = dto;

    const user = await this.userService.findUnique(
      { criteria: 'username', matchCondition: '=', criteriaValue: username },
      true
    );

    if (!user) {
      throw new NotFoundException({
        message: 'User to be updated is not found.'
      });
    }

    if (user && user.password) {
      const passwordMatch = await PasswordHelper.comparePasswords(
        currentPassword,
        user.password
      );

      if (!passwordMatch) {
        throw new NotAcceptableException({
          message: 'Current password does not match entered password.'
        });
      }
    }

    const encryptedNewPassword = await PasswordHelper.encryptPassword(
      newPassword,
      this.passwordSalt
    );

    await this.userService.update(
      {
        password: encryptedNewPassword
      },
      { criteria: 'username', matchCondition: '=', criteriaValue: username }
    );

    const message = SwaggerUser.ChangePassword.Success;

    this.loggerService.log(message, this.context, {
      event: 'user.change-password.success',
      username
    });

    return {
      message
    };
  }
}
