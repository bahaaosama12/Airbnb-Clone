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
import { CitiesService } from './cities.service.js';
import { CreateCityDto } from './dtos/create-city.dto.js';
import { CityResponseDto } from './dtos/city-response.dto.js';
import { FindAllCitiesDto } from './dtos/find-all-cities.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { UpdateCityDto } from './dtos/update-city.dto.js';
import { API_TAGS } from '../common/swagger/index.js';
import {
  CreateCitySwagger,
  DeleteCitySwagger,
  FindAllCitiesSwagger,
  FindCityByIdSwagger,
  UpdateCitySwagger,
} from './swagger/index.js';
import { Roles } from '../common/constants/index.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';

@ApiTags(API_TAGS.CITIES)
@ApiBearerAuth()
@Controller('cities')
export class CitiesController {
  constructor(private readonly citiesService: CitiesService) {}

  @CreateCitySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Post()
  async createCity(@Body() body: CreateCityDto): Promise<CityResponseDto> {
    return this.citiesService.createCity(body);
  }

  @FindAllCitiesSwagger()
  @Get()
  async findAllCities(
    @Query() query: FindAllCitiesDto,
  ): Promise<PaginatedResult<CityResponseDto>> {
    return this.citiesService.findAllCities(query);
  }

  @FindCityByIdSwagger()
  @Get('/:id')
  async findCityById(@Param('id') cityId: string): Promise<CityResponseDto> {
    return this.citiesService.findCityById(cityId);
  }

  @UpdateCitySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Patch('/:id')
  async updateCity(
    @Param('id') cityId: string,
    @Body() body: UpdateCityDto,
  ): Promise<CityResponseDto> {
    return this.citiesService.updateCity(cityId, body);
  }

  @DeleteCitySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCity(@Param('id') cityId: string): Promise<void> {
    return this.citiesService.deleteCity(cityId);
  }
}
