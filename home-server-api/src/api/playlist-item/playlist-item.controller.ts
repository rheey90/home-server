import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  Request,
  UseGuards,
  UsePipes
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerBase } from '../../docs/swagger.base';
import { CONTEXTS } from '../../logger/contexts';
import { InsertObject } from 'kysely';
import { DB } from '../../kysely/types/types';
import { LoggerService } from '../../logger/logger.service';
import { PlaylistItemService } from './playlist-item.service';
import { SwaggerPlaylistItem } from '../../docs/playlist-item/swagger.playlist-item';
import { RequestType } from '../../common/request.type';
import {
  PlaylistItemUpsertReqDto,
  PlaylistItemUpsertResDto
} from './dtos/playlist-item.upsert.dto';
import {
  PlaylistItemUpdateReqDto,
  PlaylistItemUpdateResDto
} from './dtos/playlist-item.update.dto';
import { PlaylistItemFindManyResDto } from './dtos/playlist-item.find-many.dto';
import { PlaylistItemWithSong } from './types/playlist-item.types';
import { FindCountPipe } from '../../pipes/find-count.pipe';
import {
  PlaylistItemFindPlaylistItemCountReqDto,
  PlaylistItemFindPlaylistItemCountResDto
} from './dtos/playlist-item.find-playlist-item-count.dto';
import { FindWhere } from '../../kysely/types/common.classes';
import { SwaggerException } from '../../docs/swagger.exception';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@ApiBadRequestResponse(SwaggerException.BadRequest)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('playlist-item')
export class PlaylistItemController {
  private readonly context: string = CONTEXTS.PLAYLIST_ITEM;

  constructor(
    private readonly playlistItemService: PlaylistItemService,
    private readonly loggerService: LoggerService
  ) {}

  @ApiOperation(SwaggerPlaylistItem.FindPlaylistItemCount.Operation)
  @ApiOkResponse(SwaggerPlaylistItem.FindPlaylistItemCount.OkResponse)
  @UsePipes(new FindCountPipe<PlaylistItemFindPlaylistItemCountResDto>())
  @Get('count')
  async findPlaylistItemCount(
    @Request() req: RequestType,
    @Query() query: PlaylistItemFindPlaylistItemCountReqDto
  ): Promise<PlaylistItemFindPlaylistItemCountResDto> {
    const username = req.user.username;

    const findWhere: FindWhere<'PlaylistItem'> = {
      criteria: query.findWhere.criteria,
      matchCondition: query.findWhere.matchCondition,
      criteriaValue: query.findWhere.criteriaValue
    };

    const data = await this.playlistItemService.findCount(findWhere);

    const message = SwaggerPlaylistItem.FindPlaylistItemCount.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist-item.count.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerPlaylistItem.FindMany.Operation)
  @ApiOkResponse(SwaggerPlaylistItem.FindMany.OkResponse)
  @Get(':id')
  async findMany(
    @Request() req: RequestType,
    @Param('id') id: string
  ): Promise<PlaylistItemFindManyResDto> {
    const username = req.user.username;
    const streamId = req.user.streamId;

    const data =
      await this.playlistItemService.findManyWithJoin<PlaylistItemWithSong>(
        (qb) =>
          qb.select([
            'PlaylistItem.id',
            'PlaylistItem.playlistId',
            'PlaylistItem.songId',
            'PlaylistItem.position',
            'PlaylistItem.createdAt',
            'PlaylistItem.updatedAt',
            'Song.artist as artist',
            'Song.album as album',
            'Song.title as title',
            'Song.duration as duration',
            'Song.directory as directory'
          ]),
        (qb) => qb.innerJoin('Song', 'Song.id', 'songId'),
        streamId,
        {
          criteria: 'PlaylistItem.playlistId',
          matchCondition: '=',
          criteriaValue: id
        },
        null,
        null,
        [{ column: 'PlaylistItem.position', direction: 'asc' }]
      );

    const message = SwaggerPlaylistItem.FindMany.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist-item.find-many.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerPlaylistItem.Upsert.Operation)
  @ApiBody(SwaggerPlaylistItem.Upsert.Body)
  @ApiCreatedResponse(SwaggerPlaylistItem.Upsert.CreatedResponse)
  @Post()
  async create(
    @Request() req: RequestType,
    @Body() dto: PlaylistItemUpsertReqDto
  ): Promise<PlaylistItemUpsertResDto> {
    const username = req.user.username;

    const { dtos } = dto;

    const upsertedData = dtos.map(
      async (dto) =>
        await this.playlistItemService.upsert(
          dto as InsertObject<DB, 'PlaylistItem'>
        )
    );

    const data = await Promise.all(upsertedData);

    const message = SwaggerPlaylistItem.Upsert.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist-item.create.success',
      username
    });

    return {
      message,
      data
    };
  }

  @ApiOperation(SwaggerPlaylistItem.Update.Operation)
  @ApiBody(SwaggerPlaylistItem.Update.Body)
  @ApiOkResponse(SwaggerPlaylistItem.Update.OkResponse)
  @Put()
  async update(
    @Request() req: RequestType,
    @Body() dto: PlaylistItemUpdateReqDto
  ): Promise<PlaylistItemUpdateResDto> {
    const username = req.user.username;

    const { deleteDtos, upsertDtos } = dto;

    const data = await this.playlistItemService.updateTransaction(
      deleteDtos,
      upsertDtos as InsertObject<DB, 'PlaylistItem'>[]
    );

    const message = SwaggerPlaylistItem.Update.Success;

    this.loggerService.log(message, this.context, {
      event: 'playlist-item.update.success',
      username
    });

    return {
      message,
      data
    };
  }
}
