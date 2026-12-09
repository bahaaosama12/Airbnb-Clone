import { Module } from '@nestjs/common';
import { SystemAdminsService } from './system-admins.service.js';
import { SystemAdminRepository } from './repository/system-admin.repository.js';
import { MongooseModule } from '@nestjs/mongoose';
import { SystemAdminSchema } from './schemas/system-admin.schema.js';
import { ModelNames } from '../common/data-access/index.js';
import { InitializeSystemAdminUsecase } from './usecases/initialize-system-admin.usecase.js';
import { FindOneSystemAdminUsecase } from './usecases/find-one.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        schema: SystemAdminSchema,
        name: ModelNames.SYSTEM_ADMINS,
      },
    ]),
  ],
  providers: [
    SystemAdminsService,
    SystemAdminRepository,
    InitializeSystemAdminUsecase,
    FindOneSystemAdminUsecase,
  ],
  exports: [SystemAdminsService],
})
export class SystemAdminsModule {}
