import { Injectable } from '@nestjs/common';
import { BaseRepository, ModelNames } from '../../common/data-access/index.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SystemAdmin } from '../schemas/system-admin.schema.js';

@Injectable()
export class SystemAdminRepository extends BaseRepository<SystemAdmin> {
  constructor(
    @InjectModel(ModelNames.SYSTEM_ADMINS)
    private readonly systemAdminModel: Model<SystemAdmin>,
  ) {
    super(systemAdminModel);
  }
}