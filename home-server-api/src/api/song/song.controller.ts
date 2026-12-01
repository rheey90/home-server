import {
  Controller,
  Delete,
  Get,
  NotAcceptableException,
  NotFoundException,
  Param,
  Query,
  Request,
  UseGuards
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { SongService } from './song.service';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerSong } from '../../docs/songs/swagger.song';
import { RequestType } from '../../common/request.type';
import { CONTEXTS } from '../../logger/contexts';
import { LoggerService } from '../../logger/logger.service';
import { LoggerHelper } from '../../helpers/logger.helper';
import { SwaggerBase } from '../../docs/swagger.base';
import { ConfigService } from '@nestjs/config';
import { SongSearchReqDto, SongSearchResDto } from './dtos/song.search.dto';
import {
  SongFindManyForProfileReqDto,
  SongFindManyForProfileResDto
} from './dtos/song.find-many-for-profile.dto';
import { FindWhere } from '../../kysely/types/common.classes';
import { SongDeleteResDto } from './dtos/song.delete.dto';
import { FileService } from '../file/file.service';
import { SwaggerException } from '../../docs/swagger.exception';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@ApiBadRequestResponse(SwaggerException.BadRequest)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('song')
export class SongController {
  private readonly context: string = CONTEXTS.SONG;
  private readonly storageDirectory: string;
  private readonly streamSecret: string;
  constructor(
    private readonly songService: SongService,
    private readonly fileService: FileService,
    private readonly loggerService: LoggerService,
    private readonly configService: ConfigService
  ) {
    this.storageDirectory = this.configService.get<string>('storage.directory');
    this.streamSecret = this.configService.get<string>('stream.secret');
  }

  @ApiOperation(SwaggerSong.Search.Operation)
  @ApiOkResponse(SwaggerSong.Search.OkResponse)
  @Get()
  async search(
    @Request() req: RequestType,
    @Query() query: SongSearchReqDto
  ): Promise<SongSearchResDto> {
    const username = req.user.username;
    const streamId = req.user.streamId;

    const { data, meta } = await this.songService.searchAndCount(
      { ...query },
      streamId
    );

    const message = SwaggerSong.Search.Success;

    this.loggerService.log(message, this.context, {
      event: 'song.search.success',
      username
    });

    return {
      message,
      data,
      meta
    };
  }

  @ApiOperation(SwaggerSong.FindManyForProfile.Operation)
  @ApiOkResponse(SwaggerSong.FindManyForProfile.OkResponse)
  @Get('profile')
  async findManyForProfile(
    @Request() req: RequestType,
    @Query() query: SongFindManyForProfileReqDto
  ): Promise<SongFindManyForProfileResDto> {
    const username = req.user.username;

    const { page, limit } = query;

    const findWhere: FindWhere<'Song'> = {
      criteria: 'uploadedBy',
      matchCondition: '=',
      criteriaValue: username
    };

    const { data, meta } = await this.songService.findManyPagination({
      findWhere,
      page,
      limit
    });

    const message = SwaggerSong.Search.Success;

    this.loggerService.log(message, this.context, {
      event: 'song.find-many-for-profile',
      username
    });

    return {
      message,
      data,
      meta
    };
  }

  @ApiOperation(SwaggerSong.Delete.Operation)
  @ApiOkResponse(SwaggerSong.Delete.OkResponse)
  @ApiNotFoundResponse(SwaggerException.NotFound)
  @Delete(':id')
  async delete(
    @Request() req: RequestType,
    @Param('id') id: string
  ): Promise<SongDeleteResDto> {
    const username = req.user.username;

    const songToBeDeleted = await this.songService.findUnique({
      criteria: 'id',
      matchCondition: '=',
      criteriaValue: id
    });

    if (!songToBeDeleted) {
      throw new NotFoundException({
        message: `Song to be deleted is not found. (ID: ${id})`
      });
    }

    if (username !== songToBeDeleted.uploadedBy) {
      throw new NotAcceptableException({
        message: 'You can only delete songs you uploaded.'
      });
    }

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

    const message = SwaggerSong.Delete.Success;

    this.loggerService.log(message, this.context, {
      event: 'song.delete.success',
      username
    });

    return {
      message,
      data
    };
  }
}
