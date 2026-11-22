import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './common/configuration/env-schema-validation.js';
import configMapping from './common/configuration/config-mapping.js';
import { AcceptLanguageResolver, HeaderResolver, I18nModule, QueryResolver } from 'nestjs-i18n';
import path from 'node:path';
import { EnvironmentInterface } from './common/configuration/enviroment.interface.js';
import { ConfigService } from '@nestjs/config';
import * as mongoose from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
      load: [configMapping],
    }),

    I18nModule.forRootAsync({
      imports: undefined,
      useFactory: (ConfigService: ConfigService<EnvironmentInterface>) => ({
        fallbackLanguage: ConfigService.getOrThrow('fullbackLanguage'),
        loaderOptions: {
          path: path.join(import.meta.dirname, 'i18n'),
          watch: true,
        },
      }),
      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        AcceptLanguageResolver,
        new HeaderResolver(['x-lang']),
      ],
      inject: [ConfigService],
    }),

    MongooseModule.forRootAsync({
      useFactory: (configService: ConfigService<EnvironmentInterface>) => ({
        uri: configService.getOrThrow('mongodbUri'),
      }),
      inject: [ConfigService],
    }),

  ],
})
export class CoreModule {}
