import { Injectable } from '@nestjs/common';
import { UnitRepository } from '../repositories/unit.repository.js';
import { UpdateUnitAvgRateAndCountDto } from '../dtos/update-unit-avg-rate-and-count.dto.js';
import { ClientSession } from 'mongoose';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class UpdateUnitAvgRateAndCountUsecase {
  constructor(private readonly unitsRepository: UnitRepository) {}

  async execute(
    body: UpdateUnitAvgRateAndCountDto,
    session?: ClientSession,
  ): Promise<void> {
    const unit = await this.unitsRepository.findById(body.unitId, { session });
    if (!unit) throw new BadRequestException('Unit not found');

    await this.unitsRepository.findByIdAndUpdate(
      body.unitId,
      {
        ratingAvg: body.ratingAvg,
        ratingCount: body.ratingCount,
      },
      {
        session,
      },
    );
  }
}
