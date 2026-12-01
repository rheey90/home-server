import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { MulterError } from 'multer';
import { Request, Response } from 'express';
import { FilterHelper } from '../helpers/filter.helper';
import { logger } from '../logger/winston.config';

@Catch(MulterError)
export class MulterExceptionFilter implements ExceptionFilter {
  catch(exception: MulterError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const error =
      exception instanceof Error ? exception : new Error(String(exception));

    const statusCode = 400;

    const extra = {
      code: exception.code,
      field: exception.field
    };

    const username = FilterHelper.getUsername(host);

    const entry = FilterHelper.createEntry(
      exception,
      'MulterExceptionFilter',
      statusCode,
      request,
      username,
      extra
    );

    logger.error({ ...entry, statck: error.stack });

    const responseBody = {
      message: entry.message,
      statusCode,
      timeStamp: new Date().toISOString(),
      path: entry.path
    };

    response.status(statusCode).json(responseBody);
  }
}
