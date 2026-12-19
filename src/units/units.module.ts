import { Module } from '@nestjs/common';
import { UnitsService } from './units.service.js';
import { UnitsController } from './units.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/index.js';
import { UnitSchema } from './schemas/unit.schema.js';
import { UnitRepository } from './repositories/unit.repository.js';
import { UnitValidationUseCase } from './usecases/unit-validation.usecase.js';
import { CreateUnitUseCase } from './usecases/create-unit.usecase.js';
import { CitiesModule } from '../cities/cities.module.js';
import { CountriesModule } from '../countries/countries.module.js';
import { UnitCategoriesModule } from '../unit-categories/unit-categories.module.js';
import { AppSettingsModule } from '../app-settings/app-settings.module.js';
import { CheckUnitAuthUseCase } from './usecases/check-unit-auth.usecase.js';
import { UpdateUnitUseCase } from './usecases/update-unit.usecase.js';
import { FindOneUseCase } from './usecases/find-one.usecase.js';
import { FindAllUseCase } from './usecases/find-all.usecase.js';
import { FindByIdUsecase } from './usecases/find-by-id.usecase.js';
import { FindAllByUserUseCase } from './usecases/find-all-by-user.usecase.js';
import { DeleteUnitUsecase } from './usecases/delete-unit.usecase.js';
import { ActivateUnitUsecase } from './usecases/activate-unit.usecase.js';
import { DeactivateUnitUsecase } from './usecases/deactivate-unit.usecase.js';
import { FilesUploadModule } from '../files-upload/files-upload.module.js';
import { DeleteUnitPhotosUseCase } from './usecases/delete-unit-photos.usecase.js';
import { UpdateUnitPhotosUsecase } from './usecases/update-unit-photos.usecase.js';
import { UpdateUnitAvgRateAndCountUsecase } from './usecases/update-unit-avg-rate-and-count.usecase.js';
import { FindUnitReviewsUsecase } from './usecases/find-unit-reviews.usecase.js';
import { UnitReviewsModule } from '../unit-reviews/unit-reviews.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ModelNames.UNITS, schema: UnitSchema }]),
    AppSettingsModule,
    CitiesModule,
    CountriesModule,
    UnitCategoriesModule,
    FilesUploadModule,
    UnitReviewsModule,
  ],
  providers: [
    UnitRepository,
    UnitsService,
    UnitRepository,
    UnitValidationUseCase,
    CreateUnitUseCase,
    CheckUnitAuthUseCase,
    UpdateUnitUseCase,
    FindOneUseCase,
    FindAllUseCase,
    FindByIdUsecase,
    FindAllByUserUseCase,
    DeleteUnitUsecase,
    ActivateUnitUsecase,
    DeactivateUnitUsecase,
    DeleteUnitPhotosUseCase,
    UpdateUnitPhotosUsecase,
    UpdateUnitAvgRateAndCountUsecase,
    FindUnitReviewsUsecase,
  ],
  controllers: [UnitsController],
  exports: [UnitsService],
})
export class UnitsModule {}
