import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Request, Response } from 'express';
import { DatabaseError } from 'pg';
import { DatabaseErrorHelper } from '../helpers/database-error.helper';
import { logger } from '../logger/winston.config';
import { FilterHelper } from '../helpers/filter.helper';

@Catch(DatabaseError)
export class DatabaseExceptionFilter implements ExceptionFilter {
  catch(exception: DatabaseError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const error =
      exception instanceof Error ? exception : new Error(String(exception));

    const { statusCode, clientMessage } =
      DatabaseErrorHelper.createMessage(exception);

    const extra = {
      code: exception.code,
      constraint: exception.constraint,
      table: exception.table,
      column: exception.column,
      ...(statusCode >= 500 && { detail: exception.detail })
    };

    const username = FilterHelper.getUsername(host);

    const entry = FilterHelper.createEntry(
      exception,
      'DatabaseExceptionFilter',
      statusCode,
      request,
      username,
      extra
    );

    logger.error({ ...entry, stack: error.stack });

    const responseBody = {
      message: clientMessage,
      statusCode,
      timeStamp: new Date().toISOString(),
      path: entry.path
    };

    response.status(statusCode).json(responseBody);
  }
}
