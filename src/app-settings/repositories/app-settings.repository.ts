import { Injectable } from '@nestjs/common';
import { BaseRepository, ModelNames } from '../../common/data-access/index.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppSettings } from '../schemas/app-settings.schema.js';

@Injectable()
export class AppSettingsRepository extends BaseRepository<AppSettings> {
  constructor(
    @InjectModel(ModelNames.APP_SETTINGS)
    private readonly appSettingsModel: Model<AppSettings>,
  ) {
    super(appSettingsModel);
  }
}
