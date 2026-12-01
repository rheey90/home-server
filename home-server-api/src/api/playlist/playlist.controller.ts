import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards
} from '@nestjs/common';
import { CONTEXTS } from '../../logger/contexts';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerBase } from '../../docs/swagger.base';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { InsertObject, UpdateObject } from 'kysely';
import { DB } from '../../kysely/types/types';
import { PlaylistService } from './playlist.service';
import { LoggerService } from '../../logger/logger.service';
import { SwaggerPlaylist } from '../../docs/playlist/swagger.playlist';
import { RequestType } from '../../common/request.type';
import {
  PlaylistCreateReqDto,
  PlaylistCreateResDto
} from './dtos/playlist.create.dto';
import {
  PlaylistFindManyReqDto,
  PlaylistFindManyResDto
} from './dtos/playlist.find-many.dto';
import {
  PlaylistUpdateReqDto,
  PlaylistUpdateResDto
} from './dtos/playlist.update.dto';
import { BaseResDto } from '../../common/base.res.dto';
import { FindWhere } from '../../kysely/types/common.classes';
import { SwaggerException } from '../../docs/swagger.exception';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@ApiBadRequestResponse(SwaggerException.BadRequest)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('playlist')
export class PlaylistController {
  private readonly context: string = CONTEXTS.PLAYLIST;
  constructor(
    private readonly playlistService: PlaylistService,
    private readonly loggerService: LoggerService
  ) {}

  @ApiOperation(SwaggerPlaylist.FindMany.Operation)
  @ApiOkResponse(SwaggerPlaylist.FindMany.OkResponse)
  @Get()
  async findMany(
    @Request() req: RequestType,
    @Query() query: PlaylistFindManyReqDto
  ): Promise<PlaylistFindManyResDto> {
    const username = req.user.username;

    const { page, limit } = query;
    const findWhere: FindWhere<'Playlist'> = {
      criteria: 'createdBy',
      matchCondition: '=',
      criteriaValue: username
    };

    const { data, meta } = await this.playlistService.findManyWithPagination({
      findWhere,
      page,
      limit
    });

    const message = SwaggerPlaylist.FindMany.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist.find-many.success',
      username
    });

    return {
      message,
      data,
      meta
    };
  }

  @ApiOperation(SwaggerPlaylist.Create.Operation)
  @ApiBody(SwaggerPlaylist.Create.Body)
  @ApiCreatedResponse(SwaggerPlaylist.Create.CreatedResponse)
  @Post()
  async create(
    @Request() req: RequestType,
    @Body() dto: PlaylistCreateReqDto
  ): Promise<PlaylistCreateResDto> {
    const username = req.user.username;

    const dataToBeInserted = {
      ...dto,
      createdBy: username
    } as InsertObject<DB, 'Playlist'>;

    const data = await this.playlistService.create(dataToBeInserted);

    const message = SwaggerPlaylist.Create.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist.create.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerPlaylist.Update.Operation)
  @ApiBody(SwaggerPlaylist.Update.Body)
  @ApiOkResponse(SwaggerPlaylist.Update.OkResponse)
  @ApiNotFoundResponse(SwaggerException.NotFound)
  @Patch(':id')
  async update(
    @Request() req: RequestType,
    @Param('id') id: string,
    @Body() dto: PlaylistUpdateReqDto
  ): Promise<PlaylistUpdateResDto> {
    const username = req.user.username;

    const { title, description } = dto;
    const findWhere: FindWhere<'Playlist'> = {
      criteria: 'id',
      matchCondition: '=',
      criteriaValue: id
    };

    const dataToBeUpdated = {
      title,
      description
    } as UpdateObject<DB, 'Playlist'>;

    const data = await this.playlistService.update(dataToBeUpdated, findWhere);

    if (!data) {
      throw new NotFoundException({
        message: `Playlist to be updated is not found. (ID: ${id})`
      });
    }

    const message = SwaggerPlaylist.Update.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist.update.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerPlaylist.Delete.Operation)
  @ApiOkResponse(SwaggerPlaylist.Delete.OkResponse)
  @ApiNotFoundResponse(SwaggerException.NotFound)
  @Delete(':id')
  async delete(
    @Request() req: RequestType,
    @Param('id') id: string
  ): Promise<BaseResDto> {
    const username = req.user.username;

    const findWherePlaylist: FindWhere<'Playlist'> = {
      criteria: 'id',
      matchCondition: '=',
      criteriaValue: id
    };
    const findWherePlaylistItem: FindWhere<'PlaylistItem'> = {
      criteria: 'playlistId',
      matchCondition: '=',
      criteriaValue: id
    };

    await this.playlistService.deleteTransaction(
      findWherePlaylist,
      findWherePlaylistItem
    );

    const message = SwaggerPlaylist.Delete.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist.delete.success',
      username
    });

    return {
      message
    };
  }
}
