import { Injectable } from '@nestjs/common';
import { CreateUnitReviewUseCase } from './usecases/create-unit-review.usecase.js';
import { CreateUnitReviewDto } from './dtos/create-unit-review.dto.js';
import { CalculateRatingAvgUseCase } from './usecases/calculate-rating-avg.usecase.js';
import { CalculateRatingAvgAndCountDto } from './dtos/calculate-rating-avg-and-count.dto.js';
import { ClientSession } from 'mongoose';
import { FindUnitReviewsUsecase } from './usecases/find-unit-reviews.usecase.js';
import { FindUnitReviewDto } from './dtos/find-unit-reviews.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { FindUnitReviewResponseDto } from './dtos/find-unit-review-response.dto.js';

@Injectable()
export class UnitReviewsService {
  constructor(
    private readonly createUnitReviewUseCase: CreateUnitReviewUseCase,
    private readonly calculateRatingAvgUseCase: CalculateRatingAvgUseCase,
    private readonly findUnitReviewsUsecase: FindUnitReviewsUsecase,
  ) {}

  async createUnitReview(
    body: CreateUnitReviewDto,
    session?: ClientSession,
  ): Promise<void> {
    await this.createUnitReviewUseCase.execute(body, session);
  }

  async calculateRatingAvg(
    unitId: string,
    session?: ClientSession,
  ): Promise<CalculateRatingAvgAndCountDto> {
    return this.calculateRatingAvgUseCase.execute(unitId, session);
  }

  async findUnitReviews(
    query: FindUnitReviewDto,
  ): Promise<PaginatedResult<FindUnitReviewResponseDto>> {
    return this.findUnitReviewsUsecase.execute(query);
  }
}
