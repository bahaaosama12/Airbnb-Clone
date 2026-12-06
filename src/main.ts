import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { EnvironmentInterface } from './common/configuration/enviroment.interface.js';
import { ConfigService } from '@nestjs/config';
import { ConsoleLogger, INestApplication, Logger } from '@nestjs/common';
import { I18nValidationPipe } from 'nestjs-i18n';
import { SwaggerConfig } from './common/swagger/swagger-config.js';
async function bootstrap() {
  const app = await NestFactory.create<INestApplication>(AppModule, {
    logger: new ConsoleLogger({
      json: process.env.NODE_ENV === 'production',
    }),
  });

  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  SwaggerConfig.setup(app);


  const configService = app.get(ConfigService<EnvironmentInterface>);
  const PORT = configService.getOrThrow<number>('PORT');

  await app.listen(PORT);
  Logger.log(`Server is running on:${PORT}`);
}
await bootstrap();
