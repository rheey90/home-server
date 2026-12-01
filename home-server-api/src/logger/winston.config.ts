import { ClsServiceManager } from 'nestjs-cls';
import * as winston from 'winston';
import 'winston-daily-rotate-file';

const addRequestContext = winston.format((info) => {
  const cls = ClsServiceManager.getClsService();

  if (cls?.isActive()) {
    info.requestId = cls.getId();
    info.userId = cls.get('userId') ?? null;
    info.method = cls.get('method');
    info.path = cls.get('path');
  }

  return info;
});

const baseFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  addRequestContext()
);

const rotate = (name: string, level: string, maxFiles: string) =>
  new winston.transports.DailyRotateFile({
    level,
    filename: `logs/${name}-%DATE%.log`,
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles,
    format: winston.format.json()
  });

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL ?? 'info',
  defaultMeta: { service: 'home-server-api', env: process.env.NODE_ENV },
  format: baseFormat,
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.colorize(),
        winston.format.printf(
          ({ timestamp, level, message, context, requestId, stack }) =>
            `${timestamp} [${context ?? '-'}] ${level}: ${message}` +
            (requestId ? ` (req ${String(requestId).slice(0, 8)})` : '') +
            (stack ? `\n${stack}` : '')
        )
      )
    }),
    rotate('log', 'info', '30d'),
    rotate('error', 'error', '60d')
  ]
});
