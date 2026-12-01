import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  UnauthorizedException
} from '@nestjs/common';
import { Response } from 'express';

@Catch(UnauthorizedException)
export class UnauthorizedExceptionFilter implements ExceptionFilter {
  catch(exception: UnauthorizedException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const httpStatus = exception.getStatus();

    const message =
      exception instanceof Error ? exception.message : 'Unauthorized';

    const url = host.getArgs()[0].url;

    const responseBody = {
      message,
      httpStatus,
      timeStamp: new Date().toISOString(),
      path: url
    };

    response.status(httpStatus).json(responseBody);
  }
}
