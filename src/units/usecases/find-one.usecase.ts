import { Injectable } from '@nestjs/common';
import { QueryFilter } from 'mongoose';
import { Unit } from '../schemas/unit.schema.js';
import { UnitResponseDto } from '../dtos/unit-response.dto.js';
import { UnitRepository } from '../repositories/unit.repository.js';
import { plainToInstance } from 'class-transformer';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';

@Injectable()
export class FindOneUseCase {
  constructor(private readonly unitRepository: UnitRepository) {}

  async execute(query: QueryFilter<Unit>): Promise<UnitResponseDto> {
    const unit = await this.unitRepository.findOne(query);
    if (!unit) throw new NotFoundException('Unit not found');
    return plainToInstance(UnitResponseDto, unit);
  }
}
