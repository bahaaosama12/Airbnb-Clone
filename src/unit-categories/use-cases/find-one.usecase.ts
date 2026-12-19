import { UnitCategories } from '../schema/unit-categories.schema.js';
import { UnitCategoryResponseDto } from '../dtos/unit-category-response.dto.js';
import { QueryFilter } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { UnitCategoriesRepository } from '../repository/unit-categories.repository.js';

@Injectable()
export class FindOneUsecase {
  constructor(
    private readonly unitCategoriesRepository: UnitCategoriesRepository,
  ) {}

  async execute(
    query: QueryFilter<UnitCategories>,
  ): Promise<UnitCategoryResponseDto> {
    const unitCategory = await this.unitCategoriesRepository.findOne(query);
    return plainToInstance(UnitCategoryResponseDto, unitCategory);
  }
}
