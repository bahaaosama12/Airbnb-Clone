import { Injectable } from '@nestjs/common';
import { QueryFilter } from 'mongoose';
import { UnitCategoryResponseDto } from '../dtos/unit-category-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { FindAllDto } from '../dtos/find-all.dto.js';
import { UnitCategoriesRepository } from '../repository/unit-categories.repository.js';
import { PaginatedResult } from '../../common/data-access/index.js';
import { UnitCategories } from '../schema/unit-categories.schema.js';

@Injectable()
export class FindAllUnitCategoriesUsecase {
  constructor(
    private readonly unitCategoriesRepository: UnitCategoriesRepository,
  ) {}

  async execute(
    query: FindAllDto,
  ): Promise<PaginatedResult<UnitCategoryResponseDto>> {
    const matchQuery: QueryFilter<UnitCategories> = {
      isDeleted: { $ne: true },
    };
    if (query?.name) matchQuery.name = { $regex: query.name, $options: 'i' };

    const result = await this.unitCategoriesRepository.findPaginated(
      matchQuery,
      {
        page: query?.page,
        limit: query?.limit,
        ignoreLimit: query?.ignoreLimit,
        lean: true,
      },
    );

    return plainToInstance(PaginatedResult<UnitCategoryResponseDto>, result);
  }
}
