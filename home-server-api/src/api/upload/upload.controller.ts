import {
  BadRequestException,
  Controller,
  Post,
  Request,
  UploadedFiles,
  UseFilters,
  UseGuards,
  UseInterceptors
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiProperty,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { SwaggerBase } from '../../docs/swagger.base';
import { CONTEXTS } from '../../logger/contexts';
import { FileService } from '../file/file.service';
import { SongService } from '../song/song.service';
import { LoggerService } from '../../logger/logger.service';
import { SwaggerUpload } from '../../docs/upload/swagger.upload';
import { FilesInterceptor } from '@nestjs/platform-express';
import { multerOption } from './options/multer.option';
import { RequestType } from '../../common/request.type';
import { UploadCreateResDto } from './dtos/upload.create.dto';
import { parseFile } from 'music-metadata';
import { InsertObject, SelectExpression } from 'kysely';
import { DB } from '../../kysely/types/types';
import { LoggerHelper } from '../../helpers/logger.helper';
import { MulterExceptionFilter } from '../../filters/multer-exception.filter';
import { SwaggerException } from '../../docs/swagger.exception';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth(SwaggerBase.SwaggerConfig.bearerAuthName)
@ApiUnauthorizedResponse(SwaggerException.Unauthorized)
@ApiBadRequestResponse(SwaggerException.BadRequest)
@ApiInternalServerErrorResponse(SwaggerException.InternalServerError)
@Controller('upload')
export class UploadController {
  private readonly context: string = CONTEXTS.UPLOAD;
  private readonly columnsToBeReturned: SelectExpression<DB, 'Song'>[] = [
    'id',
    'title',
    'artist',
    'album',
    'duration',
    'directory',
    'uploadedBy',
    'createdAt',
    'updatedAt'
  ];
  constructor(
    private readonly fileService: FileService,
    private readonly songService: SongService,
    private readonly loggerService: LoggerService
  ) {}

  @ApiProperty(SwaggerUpload.Create.Operation)
  @ApiBody(SwaggerUpload.Create.Body)
  @ApiConsumes(SwaggerUpload.Create.Consumes)
  @ApiCreatedResponse(SwaggerUpload.Create.CreatedResponse)
  @UseInterceptors(FilesInterceptor('files', 20, multerOption))
  @UseFilters(MulterExceptionFilter)
  @Post()
  async create(
    @Request() req: RequestType,
    @UploadedFiles() files: Express.Multer.File[]
  ): Promise<UploadCreateResDto> {
    const username = req.user.username;

    if (!files?.length) {
      throw new BadRequestException('No valid files were uploaded.');
    }

    const { success: paths, fails: errors } =
      await this.fileService.moveToStorage(files);

    const success = [];
    const fails = [...errors];

    for (const path of paths) {
      try {
        const metadata = await parseFile(path.storagePath);

        const title = metadata.common.title
          ? metadata.common.title
          : 'unknown-title';
        const artist = metadata.common.artist
          ? metadata.common.artist
          : 'unknown-artist';
        const album = metadata.common.album
          ? metadata.common.album
          : 'unknown-album';
        const duration = metadata.format.duration;

        const dataToBeInserted = {
          title,
          artist,
          album,
          duration,
          directory: path.storagePath,
          uploadedBy: username
        } as InsertObject<DB, 'Song'>;

        const savedSongData = await this.songService.create(
          this.columnsToBeReturned,
          dataToBeInserted
        );

        const uploadedFile = {
          ...savedSongData,
          fileName: path.fileName
        };

        success.push(uploadedFile);
      } catch (error) {
        const err = error as Error;

        const errorIndex = fails.findIndex(
          (error) => path.storagePath === error.storagePath
        );

        if (errorIndex) {
          fails[errorIndex] = {
            message: err.message,
            fileName: fails[errorIndex].fileName,
            storagePath: fails[errorIndex].storagePath
          };
        }
      }
    }

    const data = {
      success,
      fails
    };

    const message = SwaggerUpload.Create.Success;

    this.loggerService.log(message, this.context, {
      event: 'upload.create.success',
      username
    });

    return {
      message,
      data
    };
  }
}
