import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { EnvironmentInterface } from './common/configuration/enviroment.interface.js';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import {  I18nValidationPipe } from 'nestjs-i18n';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // To use nestjs-i18n in your DTO validation.json
  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const configService = app.get(ConfigService<EnvironmentInterface>);
  const PORT = configService.getOrThrow<number>('PORT');

  await app.listen(PORT);
  Logger.log(`Server is running on:${PORT}`);
}
await bootstrap();
