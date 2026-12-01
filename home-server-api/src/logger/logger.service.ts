import { Injectable } from '@nestjs/common';
import { logger } from './winston.config';

@Injectable()
export class LoggerService {
  log(
    message: string,
    context?: string,
    fields: Record<string, unknown> = {}
  ): void {
    logger.info(message, { context, ...fields });
  }
  warn(
    message: string,
    context?: string,
    fields: Record<string, unknown> = {}
  ): void {
    logger.warn(message, { context, ...fields });
  }
  error(
    message: string,
    stack?: string,
    context?: string,
    fields: Record<string, unknown> = {}
  ): void {
    logger.error(message, { context, stack: stack ?? undefined, ...fields });
  }
  debug(
    message: string,
    context?: string,
    fields: Record<string, unknown> = {}
  ): void {
    logger.debug(message, { context, ...fields });
  }
}
