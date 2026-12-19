import { Injectable } from '@nestjs/common';
import { UnitReviewsRepository } from '../repositories/unit-reviews.repository.js';
import { CalculateRatingAvgAndCountDto } from '../dtos/calculate-rating-avg-and-count.dto.js';
import { ClientSession, Types } from 'mongoose';

@Injectable()
export class CalculateRatingAvgUseCase {
  constructor(private readonly unitReviewsRepository: UnitReviewsRepository) {}
  async execute(
    unitId: string,
    session?: ClientSession,
  ): Promise<CalculateRatingAvgAndCountDto> {
    // const unitReviews = await this.unitReviewsRepository.find({ unit: unitId });
    // if (unitReviews.length === 0) {
    //   return 0;
    // }
    // const ratingAvg =
    //   unitReviews.reduce((acc, review) => acc + review.rating, 0) /
    //   unitReviews.length;
    // return ratingAvg;

    const result = await this.unitReviewsRepository.aggregate<{
      ratingAvg: number;
      ratingCount: number;
    }>(
      [
        {
          $match: { unit: unitId },
        }, // 100
        {
          $group: {
            _id: '$unit',
            ratingAvg: { $avg: '$rating' },
            ratingCount: { $sum: 1 },
          },
        },
        {
          $project: {
            _id: 0,
            ratingAvg: 1,
            ratingCount: 1,
          },
        },
      ],
      { session },
    );

    console.log('result', result);

    if (result.length === 0) {
      return { ratingAvg: 0, ratingCount: 0 };
    }

    const { ratingAvg, ratingCount } = result[0];

    return { ratingAvg, ratingCount };
  }
}
