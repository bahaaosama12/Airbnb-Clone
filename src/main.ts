import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { EnvironmentInterface } from './common/configuration/enviroment.interface.js';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import { I18nValidationPipe } from 'nestjs-i18n';
import { SwaggerConfig } from './common/swagger/swagger-config.js';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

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
