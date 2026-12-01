import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../logger/logger.service';
import { constants, copyFile, rmdir, unlink } from 'fs/promises';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';
import { parseFile } from 'music-metadata';
import { mkdir } from 'fs/promises';
import { UploadHelper } from '../../helpers/upload.helper';
import { SuccessFail } from '../../common/success-fail.type';
import { FileUploadError, FileUploadSuccess } from './types/file.type';
import { FileHelper } from '../../helpers/file.helper';

@Injectable()
export class FileService {
  private readonly storageDirectory: string;
  constructor(
    private readonly configService: ConfigService,
    private readonly loggerService: LoggerService
  ) {
    this.storageDirectory = this.configService.get<string>('storage.directory');
  }

  async delete(file: Express.Multer.File): Promise<void> {
    try {
      await unlink(file.path);
    } catch (error) {
      const err = error as Error;
      this.loggerService.warn(
        `Failed to delete file: ${file.path} / ${err.message}`
      );
    }
  }

  async moveToStorage(
    files: Express.Multer.File[]
  ): Promise<SuccessFail<FileUploadSuccess, FileUploadError>> {
    const success = [];
    const fails = [];

    const processedFiles = [];

    let storagePath = null;

    for (const file of files) {
      try {
        const metadata = await parseFile(file.path);

        const artist = metadata.common.artist
          ? metadata.common.artist
          : 'unknown-artist';

        const artistDirectoryName = UploadHelper.handleMetadataName(artist);

        await mkdir(join(this.storageDirectory, artistDirectoryName), {
          recursive: true
        });

        const album = metadata.common.album
          ? metadata.common.album
          : 'unknown-album';

        const albumDirectoryName = UploadHelper.handleMetadataName(album);

        await mkdir(
          join(this.storageDirectory, artistDirectoryName, albumDirectoryName),
          { recursive: true }
        );

        storagePath = join(
          this.storageDirectory,
          artistDirectoryName,
          albumDirectoryName,
          file.originalname
        );

        await copyFile(file.path, storagePath, constants.COPYFILE_EXCL);

        await unlink(file.path);

        processedFiles.push(storagePath);

        success.push({ fileName: file.originalname, storagePath });
      } catch (error) {
        const err = error as NodeJS.ErrnoException;

        await this.delete(file);

        const message =
          err.code === 'EEXIST'
            ? `${file.originalname} alreay exists.`
            : `Failed to upload ${file.originalname}.`;

        fails.push({
          message,
          fileName: file.originalname,
          storagePath
        });
      }
    }

    return { success, fails };
  }

  async deleteFile(fileDirectory: string): Promise<void> {
    unlink(fileDirectory);

    const { artist, album } =
      FileHelper.extractArtistAndAlbumFromDirectory(fileDirectory);

    const albumDirectory = `${this.storageDirectory}/${artist}/${album}`;
    const isAlbumDirectoryEmpty =
      await FileHelper.isDirectoryEmpty(albumDirectory);

    if (isAlbumDirectoryEmpty) {
      await rmdir(albumDirectory);

      const artistDirectory = `${this.storageDirectory}/${artist}`;
      const isArtistDirectoryEmpty =
        await FileHelper.isDirectoryEmpty(artistDirectory);

      if (isArtistDirectoryEmpty) {
        await rmdir(artistDirectory);
      }
    }
  }
}
