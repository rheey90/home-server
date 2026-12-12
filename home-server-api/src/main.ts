import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import AppConfig from './app.config';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { SwaggerBase } from './docs/swagger.base';
import { TrimPipe } from './pipes/trim.pipe';
import { logger } from './logger/winston.config';

const ENV = process.env.NODE_ENV;

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const { port, prefix, enableCors } = app
    .get(ConfigService)
    .get<ReturnType<typeof AppConfig>['app']>('app');

  if (enableCors === 'Yes') {
    app.enableCors();
  }

  app.setGlobalPrefix(prefix);

  app.useGlobalPipes(
    new TrimPipe(),
    new ValidationPipe({
      transform: true
    })
  );

  if (ENV !== 'production') {
    const swaggerConfig = new DocumentBuilder()
      .setTitle(SwaggerBase.SwaggerConfig.title)
      .setDescription(SwaggerBase.SwaggerConfig.description)
      .setVersion(SwaggerBase.SwaggerConfig.version)
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'Bearer',
          bearerFormat: 'JWT',
          name: 'JWT',
          description: 'Enter JWT.',
          in: 'header'
        },
        SwaggerBase.SwaggerConfig.bearerAuthName
      )
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);

    SwaggerModule.setup(SwaggerBase.SwaggerConfig.docsName, app, document, {
      swaggerOptions: { defaultModelsExpandDepth: -1 }
    });
  }

  process.on('unhandledRejection', (reason: any) => {
    logger.error({
      event: 'process.unhandledRejection',
      message: String(reason?.message ?? reason),
      stack: reason?.stack
    });
  });

  process.on('uncaughtException', (error) => {
    logger.error({
      event: 'process.uncaughtException',
      message: error.message,
      stack: error.stack
    });
    setTimeout(() => process.exit(1), 500);
  });

  logger.info({ context: 'app', event: 'app.started', pid: process.pid });

  await app.listen(port);
}
bootstrap();
