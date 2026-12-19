import { Module } from '@nestjs/common';
import { UnitCategoriesController } from './unit-categories.controller.js';
import { UnitCategoriesService } from './unit-categories.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { UnitCategoriesSchema } from './schema/unit-categories.schema.js';
import { CreateUnitCategoryUsecase } from './use-cases/create-unit-category.usecase.js';
import { FindUnitCategoryByIdUsecase } from './use-cases/find-unit-category-by-id.usecase.js';
import { FindAllUnitCategoriesUsecase } from './use-cases/find-all-unit-categories.usecase.js';
import { SoftDeleteUnitCategoryUsecase } from './use-cases/soft-delete-unit-category.usecase.js';
import { UpdateUnitCategoryUsecase } from './use-cases/update-unit-category.usecase.js';
import { ModelNames } from '../common/data-access/index.js';
import { UnitCategoriesRepository } from './repository/unit-categories.repository.js';
import { FindOneUsecase } from './use-cases/find-one.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.UNIT_CATEGORIES, schema: UnitCategoriesSchema },
    ]),
  ],
  controllers: [UnitCategoriesController],
  providers: [
    UnitCategoriesService,
    CreateUnitCategoryUsecase,
    FindUnitCategoryByIdUsecase,
    FindAllUnitCategoriesUsecase,
    SoftDeleteUnitCategoryUsecase,
    UpdateUnitCategoryUsecase,
    FindOneUsecase,
    UnitCategoriesRepository,
  ],
  exports: [UnitCategoriesService],
})
export class UnitCategoriesModule {}
