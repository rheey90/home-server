import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Query,
  Request,
  UseGuards,
  UsePipes
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { RoleGuard } from '../auth/guards/role.guard';
import { Role } from '../auth/decorators/role.decorator';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerBase } from '../../docs/swagger.base';
import { UserService } from '../user/user.service';
import { SwaggerAdmin } from '../../docs/admin/swagger.admin';
import {
  AdminFindUserCountReqDto,
  AdminFindUserCountResDto
} from './dtos/admin.find-user-count.dto';
import { RequestType } from '../../common/request.type';
import { LoggerService } from '../../logger/logger.service';
import { CONTEXTS } from '../../logger/contexts';
import { FindCountPipe } from '../../pipes/find-count.pipe';
import { FindManyPipe } from '../../pipes/find-many.pipe';
import {
  AdminFindManyUsersReqDto,
  AdminFindManyUsersResDto
} from './dtos/admin.find-many-users.dto';
import { SongService } from '../song/song.service';
import {
  AdminFindManySongsReqDto,
  AdminFindManySongsResDto
} from './dtos/admin.find-many-songs.dto';
import {
  AdminFindSongCountReqDto,
  AdminFindSongCountResDto
} from './dtos/admin.find-song-count.dto';
import {
  AdminUpdateUserReqDto,
  AdminUpdateUserResDto
} from './dtos/admin.update-user.dto';
import { AdminDeleteUserResDto } from './dtos/admin.delete-user.dto';
import { AdminDeleteSongResDto } from './dtos/admin.delete-song.dto';
import { ConfigService } from '@nestjs/config';
import { FileService } from '../file/file.service';
import { SwaggerException } from '../../docs/swagger.exception';

@UseGuards(JwtAuthGuard, RoleGuard)
@Role('ADMIN')
@ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@ApiForbiddenResponse(SwaggerException.Forbidden)
@ApiBadRequestResponse(SwaggerException.BadRequest)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('admin')
export class AdminController {
  private readonly context: string = CONTEXTS.ADMIN;
  private readonly storageDirectory: string;
  constructor(
    private readonly userService: UserService,
    private readonly songService: SongService,
    private readonly fileService: FileService,
    private readonly loggerService: LoggerService,
    private readonly configService: ConfigService
  ) {
    this.storageDirectory = this.configService.get<string>('storage.directory');
  }

  @ApiOperation(SwaggerAdmin.FindManyUsers.Operation)
  @ApiOkResponse(SwaggerAdmin.FindManyUsers.OkResponse)
  @UsePipes(new FindManyPipe<AdminFindManyUsersReqDto>())
  @Get('user')
  async findManyUsers(
    @Request() req: RequestType,
    @Query() query: AdminFindManyUsersReqDto
  ): Promise<AdminFindManyUsersResDto> {
    const username = req.user.username;

    const { data, meta } = await this.userService.findManyWithPagination({
      ...query
    });

    const message = SwaggerAdmin.FindManyUsers.Success;

    this.loggerService.log(message, this.context, {
      event: 'admin.find-user.success',
      username
    });

    return {
      message,
      data,
      meta
    };
  }

  @ApiOperation(SwaggerAdmin.FindManySongs.Operation)
  @ApiOkResponse(SwaggerAdmin.FindManySongs.OkResponse)
  @UsePipes(new FindManyPipe<AdminFindManySongsReqDto>())
  @Get('song')
  async findManySongs(
    @Request() req: RequestType,
    @Query() query: AdminFindManySongsReqDto
  ): Promise<AdminFindManySongsResDto> {
    const username = req.user.username;

    const { data, meta } = await this.songService.findManyPagination({
      ...query
    });

    const message = SwaggerAdmin.FindManySongs.Success;

    this.loggerService.log(message, this.context, {
      event: 'admin.find-song.success',
      username
    });

    return {
      message,
      data,
      meta
    };
  }

  @ApiOperation(SwaggerAdmin.FindUserCount.Operation)
  @ApiOkResponse(SwaggerAdmin.FindUserCount.OkResponse)
  @UsePipes(new FindCountPipe<AdminFindUserCountReqDto>())
  @Get('user-count')
  async findUserCount(
    @Request() req: RequestType,
    @Query() query: AdminFindUserCountReqDto
  ): Promise<AdminFindUserCountResDto> {
    const username = req.user.username;

    const { findWhere } = query;

    const data = await this.userService.findCount(findWhere);

    const message = SwaggerAdmin.FindUserCount.Success;

    this.loggerService.log(message, this.context, {
      event: 'admin.find-user-count.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerAdmin.FindSongCount.Operation)
  @ApiOkResponse(SwaggerAdmin.FindSongCount.OkResponse)
  @UsePipes(new FindCountPipe<AdminFindSongCountReqDto>())
  @Get('song-count')
  async findSongCount(
    @Request() req: RequestType,
    @Query() query: AdminFindSongCountReqDto
  ): Promise<AdminFindSongCountResDto> {
    const username = req.user.username;

    const { findWhere } = query;

    const data = await this.songService.findCount(findWhere);

    const message = SwaggerAdmin.FindSongCount.Success;

    this.loggerService.log(message, this.context, {
      event: 'admin.find-song-count.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerAdmin.UpdateUser.Operation)
  @ApiBody(SwaggerAdmin.UpdateUser.Body)
  @ApiOkResponse(SwaggerAdmin.UpdateUser.OkResponse)
  @ApiNotFoundResponse(SwaggerException.NotFound)
  @Patch('user/:id')
  async updateUser(
    @Request() req: RequestType,
    @Param('id') id: string,
    @Body() dto: AdminUpdateUserReqDto
  ): Promise<AdminUpdateUserResDto> {
    const username = req.user.username;

    const data = await this.userService.update(dto, {
      criteria: 'id',
      matchCondition: '=',
      criteriaValue: id
    });

    if (!data) {
      throw new NotFoundException({
        message: `User to be updated is not found. (ID: ${id})`
      });
    }

    const message = SwaggerAdmin.UpdateUser.Success;

    this.loggerService.log(message, this.context, {
      event: 'admin.user-update.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerAdmin.DeleteUser.Operation)
  @ApiOkResponse(SwaggerAdmin.DeleteUser.OkResponse)
  @ApiNotFoundResponse(SwaggerException.NotFound)
  @Delete('user/:id')
  async deleteUser(
    @Request() req: RequestType,
    @Param('id') id: string
  ): Promise<AdminDeleteUserResDto> {
    const username = req.user.username;

    const data = await this.userService.delete({
      criteria: 'id',
      matchCondition: '=',
      criteriaValue: id
    });

    if (!data) {
      throw new NotFoundException({
        message: `User to be deleted is not found. (ID: ${id})`
      });
    }

    const message = SwaggerAdmin.DeleteUser.Success;

    this.loggerService.log(message, this.context, {
      event: 'admin.user-delete.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerAdmin.DeleteSong.Operation)
  @ApiOkResponse(SwaggerAdmin.DeleteSong.OkResponse)
  @ApiNotFoundResponse(SwaggerException.NotFound)
  @Delete('song/:id')
  async deleteSong(
    @Request() req: RequestType,
    @Param('id') id: string
  ): Promise<AdminDeleteSongResDto> {
    const username = req.user.username;

    const data = await this.songService.delete({
      criteria: 'id',
      matchCondition: '=',
      criteriaValue: id
    });

    if (!data) {
      throw new NotFoundException({
        message: `Song to be deleted is not found. (ID: ${id})`
      });
    }

    await this.fileService.deleteFile(data.directory);

    const message = SwaggerAdmin.DeleteSong.Success;

    this.loggerService.log(message, this.context, {
      event: 'admin.song-delete.success',
      username
    });

    return {
      message,
      data
    };
  }
}
