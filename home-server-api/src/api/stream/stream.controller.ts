import {
  Controller,
  ForbiddenException,
  Get,
  Headers,
  HttpStatus,
  NotAcceptableException,
  NotFoundException,
  Param,
  Query,
  Response
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerBase } from '../../docs/swagger.base';
import { SongService } from '../song/song.service';
import { SwaggerStream } from '../../docs/stream/swagger.stream';
import { Response as Res } from 'express';
import { createReadStream, existsSync } from 'fs';
import { stat } from 'fs/promises';
import path from 'path';
import { StreamReqDto } from './dto/stream.dto';
import { createHmac } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { SwaggerException } from '../../docs/swagger.exception';

@ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
@ApiBadRequestResponse(SwaggerException.BadRequest)
@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('stream')
export class StreamController {
  private readonly streamSecret: string;
  constructor(
    private readonly songService: SongService,
    private readonly configService: ConfigService
  ) {
    this.streamSecret = this.configService.get<string>('stream.secret');
  }

  @ApiOperation(SwaggerStream.Stream.Operation)
  @ApiOkResponse(SwaggerStream.Stream.OkResponse)
  @ApiNotFoundResponse(SwaggerException.NotFound)
  @Get(':id')
  async stream(
    @Query() query: StreamReqDto,
    @Headers('range') range: string,
    @Param('id') id: string,
    @Response() res: Res
  ) {
    const { streamId, exp, sig } = query;

    if (Date.now() > Number(exp)) {
      throw new NotAcceptableException({
        message: 'Url expired.'
      });
    }

    const expected = createHmac('sha256', this.streamSecret)
      .update(`${id}:${streamId}:${exp}`)
      .digest('hex');

    if (sig !== expected) {
      throw new ForbiddenException({
        message: 'Forbidden.'
      });
    }

    const songData = await this.songService.findUnique({
      criteria: 'id',
      matchCondition: '=',
      criteriaValue: id
    });

    if (!songData) {
      throw new NotFoundException({
        message: 'Song data is not found.'
      });
    }

    const directory = songData.directory;

    if (!existsSync(directory)) {
      throw new NotFoundException({
        message: 'Song file is not found.'
      });
    }

    const fileStat = await stat(directory);
    const fileSize = fileStat.size;
    const ext = path.extname(directory).toLowerCase();

    const mimeTypes = {
      '.mp3': 'audio/mpeg',
      '.m4a': 'audio/mp4',
      '.aac': 'audio/aac'
    };

    const contentType = mimeTypes[ext] ?? 'application/octet-stream';

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunkSize = end - start + 1;

      const fileStream = createReadStream(directory, { start, end });

      res.writeHead(HttpStatus.PARTIAL_CONTENT, {
        'content-range': `bytes ${start}-${end}/${fileSize}`,
        'accept-ranges': 'bytes',
        'content-length': chunkSize,
        'content-type': contentType
      });

      fileStream.pipe(res);
    } else {
      res.writeHead(HttpStatus.OK, {
        'content-length': fileSize,
        'content-type': contentType,
        'accept-ranges': 'bytes'
      });

      createReadStream(directory).pipe(res);
    }
  }
}
