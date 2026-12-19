import { Module } from '@nestjs/common';
import { UnitReviewsService } from './unit-reviews.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/index.js';
import { UnitReviewsSchema } from './schemas/unit-reviews.schema.js';
import { UnitReviewsRepository } from './repositories/unit-reviews.repository.js';
import { CreateUnitReviewUseCase } from './usecases/create-unit-review.usecase.js';
import { CalculateRatingAvgUseCase } from './usecases/calculate-rating-avg.usecase.js';
import { FindUnitReviewsUsecase } from './usecases/find-unit-reviews.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.UNIT_REVIEWS, schema: UnitReviewsSchema },
    ]),
  ],
  providers: [
    UnitReviewsService,
    UnitReviewsRepository,
    CreateUnitReviewUseCase,
    CalculateRatingAvgUseCase,
    FindUnitReviewsUsecase,
  ],
  exports: [UnitReviewsService],
})
export class UnitReviewsModule {}
