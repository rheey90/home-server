import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import { Request, Response } from 'express';
import { FilterHelper } from '../helpers/filter.helper';
import { logger } from '../logger/winston.config';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const error =
      exception instanceof Error ? exception : new Error(String(exception));

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof Error ? exception.message : 'Internal server error';

    const username = FilterHelper.getUsername(host);

    const entry = FilterHelper.createEntry(
      exception,
      'AllExceptionFilter',
      statusCode,
      request,
      username
    );

    statusCode !== 400 && logger.error({ ...entry, stack: error.stack });

    const responseBody = {
      message,
      statusCode,
      timeStamp: new Date().toISOString(),
      path: entry.path
    };

    response.status(statusCode).json(responseBody);
  }
}
