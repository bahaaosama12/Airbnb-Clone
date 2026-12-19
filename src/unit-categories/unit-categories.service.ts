import { Injectable } from '@nestjs/common';
import { CreateUnitCategoryUsecase } from './use-cases/create-unit-category.usecase.js';
import { CreateUnitCategoryDto } from './dtos/create-unit-category.dto.js';
import { UnitCategoryResponseDto } from './dtos/unit-category-response.dto.js';
import { FindUnitCategoryByIdUsecase } from './use-cases/find-unit-category-by-id.usecase.js';
import { FindAllUnitCategoriesUsecase } from './use-cases/find-all-unit-categories.usecase.js';
import { SoftDeleteUnitCategoryUsecase } from './use-cases/soft-delete-unit-category.usecase.js';
import { UpdateUnitCategoryUsecase } from './use-cases/update-unit-category.usecase.js';
import { UpdateUnitCategoryDto } from './dtos/update-unit-category.dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { QueryFilter } from 'mongoose';
import { UnitCategories } from './schema/unit-categories.schema.js';
import { FindOneUsecase } from './use-cases/find-one.usecase.js';

@Injectable()
export class UnitCategoriesService {
  constructor(
    private readonly createUnitCategoryUsecase: CreateUnitCategoryUsecase,
    private readonly findUnitCategoryByIdUsecase: FindUnitCategoryByIdUsecase,
    private readonly findAllUnitCategoriesUsecase: FindAllUnitCategoriesUsecase,
    private readonly softDeleteUnitCategoryUsecase: SoftDeleteUnitCategoryUsecase,
    private readonly updateUnitCategoryUsecase: UpdateUnitCategoryUsecase,
    private readonly findOneUsecase: FindOneUsecase,
  ) {}

  async create(body: CreateUnitCategoryDto): Promise<UnitCategoryResponseDto> {
    return this.createUnitCategoryUsecase.execute(body);
  }

  async getCurrencyById(id: string): Promise<UnitCategoryResponseDto> {
    return this.findUnitCategoryByIdUsecase.execute(id);
  }

  async findAll(
    query: FindAllDto,
  ): Promise<PaginatedResult<UnitCategoryResponseDto>> {
    return this.findAllUnitCategoriesUsecase.execute(query);
  }

  async deleteById(id: string): Promise<void> {
    return this.softDeleteUnitCategoryUsecase.execute(id);
  }

  async updateById(
    id: string,
    body: UpdateUnitCategoryDto,
  ): Promise<UnitCategoryResponseDto> {
    return this.updateUnitCategoryUsecase.execute(id, body);
  }

  async findOne(
    query: QueryFilter<UnitCategories>,
  ): Promise<UnitCategoryResponseDto> {
    return this.findOneUsecase.execute(query);
  }
}
