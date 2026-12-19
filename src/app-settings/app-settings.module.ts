import { Module } from '@nestjs/common';
import { AppSettingsService } from './app-settings.service.js';
import { AppSettingsController } from './app-settings.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { AppSettingsSchema } from './schemas/app-settings.schema.js';
import { ModelNames } from '../common/data-access/index.js';
import { AppSettingsRepository } from './repositories/app-settings.repository.js';
import { UpsertAppSettingsUseCase } from './usecases/upsert-app-settings.usecase.js';
import { FindAppSettingsUseCase } from './usecases/find-app-settings.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        schema: AppSettingsSchema,
        name: ModelNames.APP_SETTINGS,
      },
    ]),
  ],
  providers: [
    AppSettingsService,
    AppSettingsRepository,
    UpsertAppSettingsUseCase,
    FindAppSettingsUseCase,
  ],
  controllers: [AppSettingsController],
  exports: [AppSettingsService],
})
export class AppSettingsModule {}
