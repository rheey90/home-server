import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException
} from '@nestjs/common';
import { Request, Response } from 'express';
import { FilterHelper } from '../helpers/filter.helper';
import { logger } from '../logger/winston.config';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const error =
      exception instanceof Error ? exception : new Error(String(exception));

    const statusCode = exception.getStatus();

    const username = FilterHelper.getUsername(host);

    const entry = FilterHelper.createEntry(
      exception,
      'HttpExceptionFilter',
      statusCode,
      request,
      username
    );

    statusCode !== 400 && logger.error({ ...entry, stack: error.stack });

    const message =
      statusCode !== 429
        ? entry.message
        : 'You cannot request more than 5 times. Please try again after one minute.';

    const responseBody = {
      message,
      statusCode,
      timeStamp: new Date().toISOString(),
      path: entry.path
    };

    response.status(statusCode).json(responseBody);
  }
}
