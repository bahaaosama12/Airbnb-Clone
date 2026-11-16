import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { config } from 'process';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './common/configuration/env-validation.js';
import configMapping from './common/configuration/config-mapping.js';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
    validationSchema: envSchema,
    load:[configMapping],
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
