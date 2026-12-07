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
import { CitiesService } from './cities.service.js';
import { CreateCityDto } from './dtos/create-city.dto.js';
import { CityResponseDto } from './dtos/city-response.dto.js';
import { FindAllCitiesDto } from './dtos/find-all-cities.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { UpdateCityDto } from './dtos/update-city.dto.js';

@Controller('cities')
export class CitiesController {
  constructor(private readonly citiesService: CitiesService) {}

  @Post()
  async createCity(@Body() body: CreateCityDto): Promise<CityResponseDto> {
    return this.citiesService.createCity(body);
  }
  @Get()
  async findAllCities(
    @Query() query: FindAllCitiesDto,
  ): Promise<PaginatedResult<CityResponseDto>> {
    return this.citiesService.findAllCities(query);
  }
  @Get('/:id')
  async findCityById(@Param('id') id: string): Promise<CityResponseDto> {
    return this.citiesService.findCityById(id);
  }
  @Patch('/:id')
  async updateCity(
    @Param('id') cityId: string,
    @Body() body: UpdateCityDto,
  ): Promise<CityResponseDto> {
    return this.citiesService.updateCity(cityId, body);
  }
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCity(@Param('id') id: string): Promise<void> {
    return this.citiesService.deleteCity(id);
  }
}
