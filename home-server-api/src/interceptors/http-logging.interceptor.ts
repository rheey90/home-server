import {
  CallHandler,
  ExecutionContext,
  HttpException,
  Injectable,
  NestInterceptor
} from '@nestjs/common';
import { finalize, Observable, tap } from 'rxjs';
import { Request, Response } from 'express';
import { logger } from '../logger/winston.config';
import { redact } from '../common/redact';

const IGNORED_PATHS = ['/health'];
const SLOW_MS = Number(process.env.SLOW_REQUEST_MS ?? 1000);

@Injectable()
export class HttpLoggingInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>
  ): Observable<any> | Promise<Observable<any>> {
    if (context.getType() !== 'http') return next.handle();

    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const path = request.originalUrl.split('?')[0];

    if (IGNORED_PATHS.some((path) => path.endsWith(path))) return next.handle();

    const start = process.hrtime.bigint();

    let statusCode = 0;

    return next.handle().pipe(
      tap({
        error: (err) => {
          statusCode =
            err instanceof HttpException
              ? err.getStatus()
              : (err?.status ?? 500);
        }
      }),
      finalize(() => {
        if (!statusCode) statusCode = response.statusCode;

        const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
        const slow = durationMs >= SLOW_MS;

        logger.log(slow ? 'warn' : 'info', {
          context: 'HttpLoggingInterceptor',
          event: slow ? 'http.request.slow' : 'http.request.completed',
          message: `${request.method} ${request.route?.path ?? path} ${statusCode}`,
          method: request.method,
          route: request.route?.path,
          path,
          params: request.params,
          query: redact(request.query),
          statusCode,
          durationMs: Math.round(durationMs),
          contentLength: Number(request.headers['content-length']) || 0,
          ip: request.ip
        });
      })
    );
  }
}
