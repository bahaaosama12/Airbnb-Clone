import { Injectable } from '@nestjs/common';
import { PaginatedResult } from '../../common/data-access/index.js';
import { UnitResponseDto } from '../dtos/unit-response.dto.js';
import { FindAllUnitsDto } from '../dtos/find-all-units.dto.js';
import { QueryFilter } from 'mongoose';
import { plainToInstance } from 'class-transformer';
import { Unit } from '../schemas/unit.schema.js';
import { UnitRepository } from '../repositories/unit.repository.js';

@Injectable()
export class FindAllUseCase {
  constructor(private readonly unitsRepository: UnitRepository) {}

  async execute(
    query: FindAllUnitsDto,
  ): Promise<PaginatedResult<UnitResponseDto>> {
    const matchQuery: QueryFilter<Unit> = {
      isDeleted: { $ne: true },
      isActive: true,
    };

    if (query?.title) matchQuery.name = { $regex: query.title, $options: 'i' };
    if (query?.country) matchQuery.country = query.country;
    if (query?.city) matchQuery.city = query.city;

    const result = await this.unitsRepository.findPaginated(matchQuery, {
      page: query?.page,
      limit: query?.limit,
      ignoreLimit: query?.ignoreLimit,
      sort: { createdAt: -1 },
      lean: true,
    });

    return plainToInstance(PaginatedResult<UnitResponseDto>, result);
  }
}
