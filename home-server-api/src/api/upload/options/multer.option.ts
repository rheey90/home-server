import { BadRequestException } from '@nestjs/common';
import { diskStorage } from 'multer';
import { extname } from 'node:path';
import { v4 as uuidv4 } from 'uuid';

const ALLOWED_MIME_TYPES = ['audio/mpeg', 'audio/aac', 'audio/x-m4a'];

const ALLOWED_EXTENSIONS = ['.mp3', '.aac', '.m4a'];

export const multerOption = {
  storage: diskStorage({
    destination: process.env.UPLOAD_DIRECTORY,
    filename: (request, file, callback) => {
      const uuid = uuidv4();

      file.originalname = Buffer.from(file.originalname, 'latin1').toString(
        'utf8'
      );

      const fileName = `${uuid}-${file.originalname}`;

      callback(null, fileName);
    }
  }),
  limits: {
    fileSize: 1024 * 1024 * 100,
    files: 20
  },
  fileFilter: (
    request: any,
    file: { originalname: string; mimetype: string },
    callback: (arg0: BadRequestException, arg1: boolean) => void
  ) => {
    const extension = extname(file.originalname).toLowerCase();

    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return callback(
        new BadRequestException({
          message: `You can only upload audio files. Ex.) ${ALLOWED_MIME_TYPES.join(', ')}`
        }),
        false
      );
    }

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      return callback(
        new BadRequestException({
          message: `You can only upload audio files. Ex. ${ALLOWED_EXTENSIONS.join(', ')}`
        }),
        false
      );
    }

    callback(null, true);
  }
};
