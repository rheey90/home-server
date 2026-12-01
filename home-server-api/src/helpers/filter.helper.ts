import { DatabaseError } from 'pg';
import { MulterError } from 'multer';
import {
  ArgumentsHost,
  HttpException,
  UnauthorizedException
} from '@nestjs/common';
import { Request } from 'express';
import { redact } from '../common/redact';

interface NormalizedErrorMessage {
  status: number;
  clientMessage: string;
  logMessage: string;
  validationErrors?: string[];
  extra?: Record<string, unknown>;
}

const MULTER_MESSAGES: Record<string, string> = {
  LIMIT_FILE_SIZE: 'One or more files exceed the size limit',
  LIMIT_FILE_COUNT: 'Too many files uploaded',
  LIMIT_FIELD_KEY: 'Field name is too long',
  LIMIT_FIELD_VALUE: 'Field value is too long',
  LIMIT_FIELD_COUNT: 'Too many fields',
  LIMIT_UNEXPECTED_FILE: 'Unexpected file field name',
  LIMIT_PART_COUNT: 'Too many parts in the request'
};

export class FilterHelper {
  static createEntry(
    exception:
      | DatabaseError
      | MulterError
      | HttpException
      | UnauthorizedException
      | unknown,
    context: string,
    status: number,
    request: Request,
    username: string,
    extra?: unknown
  ) {
    const error =
      exception instanceof Error ? exception : new Error(String(exception));

    let message =
      exception instanceof Error ? exception.message : 'Internal server error';

    if (exception instanceof MulterError) {
      message = MULTER_MESSAGES[exception.code] ?? exception.message;
    }

    if (exception instanceof HttpException) {
      if (typeof exception.getResponse() === 'object') {
        const msg = (exception.getResponse() as any).message;
        if (msg) {
          if (Array.isArray(msg)) {
            message = msg.join(' ');
          } else {
            message = msg;
          }
        }
      }
    }

    return {
      context,
      event: 'http.event.failed',
      message,
      errorName: error.name,
      statusCode: status,
      method: request.method,
      routh: request.route?.path,
      path: request.originalUrl.split('?')[0],
      params: request.params,
      query: redact(request.query),
      username,
      extra
    };
  }

  static getUsername(host: ArgumentsHost): string | undefined {
    let output = undefined;

    if (host.getArgs()[0].user) {
      output = host.getArgs()[0].user.username;
    } else if (host.getArgs()[0].body) {
      output = host.getArgs()[0].body.username;
    }

    return output;
  }
}
