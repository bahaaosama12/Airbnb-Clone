import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UnitCategoriesService } from './unit-categories.service.js';
import { UnitCategoryResponseDto } from './dtos/unit-category-response.dto.js';
import { CreateUnitCategoryDto } from './dtos/create-unit-category.dto.js';
import { UnitCategoryIdDto } from './dtos/unit-category-id.dto.js';
import { UpdateUnitCategoryDto } from './dtos/update-unit-category.dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { API_TAGS } from '../common/swagger/index.js';
import {
  CreateUnitCategorySwagger,
  DeleteUnitCategorySwagger,
  FindAllUnitCategoriesSwagger,
  FindUnitCategoryByIdSwagger,
  UpdateUnitCategorySwagger,
} from './swagger/index.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { Roles } from '../common/constants/index.js';

@ApiTags(API_TAGS.UNIT_CATEGORIES)
@ApiBearerAuth()
@Controller('unit-categories')
export class UnitCategoriesController {
  constructor(private readonly unitCategoriesService: UnitCategoriesService) {}

  @CreateUnitCategorySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Post()
  async create(
    @Body() body: CreateUnitCategoryDto,
  ): Promise<UnitCategoryResponseDto> {
    return this.unitCategoriesService.create(body);
  }

  @FindUnitCategoryByIdSwagger()
  @Get('/:id')
  async getUnitCategoryById(
    @Param() param: UnitCategoryIdDto,
  ): Promise<UnitCategoryResponseDto> {
    return this.unitCategoriesService.getCurrencyById(param.id);
  }

  @FindAllUnitCategoriesSwagger()
  @Get()
  async findAll(
    @Query() query: FindAllDto,
  ): Promise<PaginatedResult<UnitCategoryResponseDto>> {
    return this.unitCategoriesService.findAll(query);
  }

  @DeleteUnitCategorySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUnitCategoryById(
    @Param() param: UnitCategoryIdDto,
  ): Promise<void> {
    return this.unitCategoriesService.deleteById(param.id);
  }

  @UpdateUnitCategorySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Patch('/:id')
  async update(
    @Param() param: UnitCategoryIdDto,
    @Body() body: UpdateUnitCategoryDto,
  ): Promise<UnitCategoryResponseDto> {
    return this.unitCategoriesService.updateById(param.id, body);
  }
}
